$ErrorActionPreference = "Stop"

$root = (Get-Location).Path
$videosDir = Join-Path $root "public\assets\videos"
$optimizedDir = Join-Path $root "public\assets\images\optimized"

$bragPath = Join-Path $videosDir "brag.mp4"
$loop720 = Join-Path $videosDir "hrm-ui-loop-720p.mp4"
$sha720 = Join-Path $videosDir "hrm-compliance-sha256-720p.mp4"

# 1. Generate lightweight 720p loops for inline page players (< 1.5 MB)
& ffmpeg -y -loglevel error -ss 00:00:06.80 -to 00:00:19.00 -i $bragPath -vf "scale=1280:720" -c:v libx264 -preset fast -crf 25 -pix_fmt yuv420p -movflags +faststart -an $loop720
if ($LASTEXITCODE -ne 0) { throw "Failed generating hrm-ui-loop-720p.mp4" }

& ffmpeg -y -loglevel error -ss 00:00:11.60 -to 00:00:18.80 -i $bragPath -vf "scale=1280:720" -c:v libx264 -preset fast -crf 25 -pix_fmt yuv420p -movflags +faststart -an $sha720
if ($LASTEXITCODE -ne 0) { throw "Failed generating hrm-compliance-sha256-720p.mp4" }

Write-Output "720p inline video loops generated."

# 2. Generate AVIF versions from all existing WebP screenshots & posters
$webps = Get-ChildItem -Path $optimizedDir -Filter "*.webp"
foreach ($w in $webps) {
  $avifPath = [System.IO.Path]::ChangeExtension($w.FullName, ".avif")
  & ffmpeg -y -loglevel error -i $w.FullName -c:v libaom-av1 -still-picture 1 -crf 30 -cpu-used 6 -pix_fmt yuv420p $avifPath
  if ($LASTEXITCODE -ne 0) { throw "Failed generating AVIF for $($w.Name)" }
}

Write-Output "Generated $($webps.Count) AVIF images."
Get-ChildItem $videosDir -Filter "*-720p.mp4" | Select-Object Name, Length | Format-Table -AutoSize
Get-ChildItem $optimizedDir -Filter "*.avif" | Select-Object Name, Length | Format-Table -AutoSize
