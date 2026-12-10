# Alfirdaus asset optimiser
# Run from the project root (C:\dev\alfirdaus-technologies-ltd):
#   powershell -ExecutionPolicy Bypass -File .\optimize-assets.ps1
#
# - Re-encodes the work preview videos and the gallery video.
# - Keeps the SAME file names, so no code changes are needed.
# - Replaces a file only if the new one is at least 10% smaller.
# - Copies every original it replaces into .\asset-backup first.

$ErrorActionPreference = "Stop"
$minSaving  = 0.10
$backupRoot = "asset-backup"
$script:savedBytes = 0

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Host "ffmpeg was not found. Install it first (winget install Gyan.FFmpeg), then reopen PowerShell."
  exit 1
}

function Optimize-File {
  param($File, [string[]]$EncodeArgs)

  $tmp = Join-Path $env:TEMP ("opt_" + $File.Name)
  if (Test-Path $tmp) { Remove-Item $tmp -Force }

  & ffmpeg -y -v error -i $File.FullName @EncodeArgs $tmp
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path $tmp)) {
    Write-Host ("FAILED   {0}" -f $File.Name)
    return
  }

  $old = $File.Length
  $new = (Get-Item $tmp).Length

  if ($new -lt ($old * (1 - $minSaving))) {
    $dest = Join-Path $backupRoot $File.Directory.Name
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Copy-Item $File.FullName (Join-Path $dest $File.Name) -Force
    Move-Item $tmp $File.FullName -Force
    $script:savedBytes += ($old - $new)
    Write-Host ("optimised {0,-32} {1,6:N0} KB -> {2,6:N0} KB" -f $File.Name, ($old / 1KB), ($new / 1KB))
  }
  else {
    Remove-Item $tmp -Force
    Write-Host ("kept      {0,-32} already lean" -f $File.Name)
  }
}

# Videos: H.264, max 1280px wide, 24 fps, web-friendly (faststart), audio kept at 96k if present
$videoArgs = @(
  "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p",
  "-vf", "scale='min(1280,iw)':-2", "-r", "24",
  "-c:a", "aac", "-b:a", "96k",
  "-movflags", "+faststart"
)

foreach ($dir in "public\work", "public\gallery") {
  if (Test-Path $dir) {
    Get-ChildItem $dir -Filter *.mp4 | ForEach-Object { Optimize-File $_ $videoArgs }
  }
}

Write-Host ""
Write-Host ("Done. Saved {0:N0} KB in total. Originals of changed files are in .\{1}" -f ($script:savedBytes / 1KB), $backupRoot)
