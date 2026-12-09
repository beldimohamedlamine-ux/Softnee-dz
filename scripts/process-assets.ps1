$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = (Get-Location).Path
$brandDir = Join-Path $root "public\assets\brand"
$imagesDir = Join-Path $root "public\assets\images"
$optimizedDir = Join-Path $imagesDir "optimized"
$videosDir = Join-Path $root "public\assets\videos"

New-Item -ItemType Directory -Force -Path $optimizedDir | Out-Null

function Clamp-Byte([double]$val) {
  if ([double]::IsNaN($val) -or [double]::IsInfinity($val) -or $val -le 0) { return 0 }
  if ($val -ge 255) { return 255 }
  return [int][Math]::Round($val)
}

function Resize-Bitmap([System.Drawing.Bitmap]$src, [int]$width, [int]$height) {
  $dest = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($dest)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.DrawImage($src, 0, 0, $width, $height)
  $g.Dispose()
  return $dest
}

# 1. Process brand logo.jpeg -> transparent logo-mark.png, favicon.png, logo-wordmark-dark.png, logo-wordmark-light.png
$logoPath = Join-Path $brandDir "logo.jpeg"
$logoBmp = [System.Drawing.Bitmap]::FromFile($logoPath)

# Extract Emblem (x=501, y=611, w=750, h=750)
$emblemSrc = New-Object System.Drawing.Bitmap(750, 750, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 0; $y -lt 750; $y++) {
  for ($x = 0; $x -lt 750; $x++) {
    $p = $logoBmp.GetPixel(501 + $x, 611 + $y)
    $minC = [Math]::Min($p.R, [Math]::Min($p.G, $p.B))
    if ($minC -ge 245) {
      $emblemSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
    } else {
      $a = Clamp-Byte ((246.0 - $minC) * 2.2)
      if ($a -le 2) {
        $emblemSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      } else {
        $af = $a / 255.0
        $r = Clamp-Byte (($p.R - 255.0 * (1.0 - $af)) / $af)
        $g = Clamp-Byte (($p.G - 255.0 * (1.0 - $af)) / $af)
        $b = Clamp-Byte (($p.B - 255.0 * (1.0 - $af)) / $af)
        $emblemSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($a, $r, $g, $b))
      }
    }
  }
}

$logoMark = Resize-Bitmap $emblemSrc 512 512
$logoMark.Save((Join-Path $brandDir "logo-mark.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$favicon = Resize-Bitmap $emblemSrc 64 64
$favicon.Save((Join-Path $brandDir "favicon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$emblemSrc.Dispose()
$logoMark.Dispose()
$favicon.Dispose()

# Extract Wordmark SOFTNEER (x=280, y=1480, w=1192, h=160)
$wmW = 1192
$wmH = 160
$wmDarkSrc = New-Object System.Drawing.Bitmap($wmW, $wmH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$wmLightSrc = New-Object System.Drawing.Bitmap($wmW, $wmH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 0; $y -lt $wmH; $y++) {
  for ($x = 0; $x -lt $wmW; $x++) {
    $p = $logoBmp.GetPixel(280 + $x, 1480 + $y)
    $minC = [Math]::Min($p.R, [Math]::Min($p.G, $p.B))
    if ($minC -ge 240) {
      $wmDarkSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      $wmLightSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
    } else {
      $a = Clamp-Byte ((242.0 - $minC) * 1.45)
      if ($a -le 2) {
        $wmDarkSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        $wmLightSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      } else {
        $wmDarkSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($a, 1, 27, 60))
        $wmLightSrc.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($a, 255, 255, 255))
      }
    }
  }
}

$wmDark = Resize-Bitmap $wmDarkSrc 596 80
$wmDark.Save((Join-Path $brandDir "logo-wordmark-dark.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$wmLight = Resize-Bitmap $wmLightSrc 596 80
$wmLight.Save((Join-Path $brandDir "logo-wordmark-light.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$wmDarkSrc.Dispose()
$wmLightSrc.Dispose()
$wmDark.Dispose()
$wmLight.Dispose()
$logoBmp.Dispose()
Write-Output "Brand transparent PNG derivatives created."

# 2. Extract transparent Nexere emblem from Screenshot 2026-12-09 201327.png (#ECEFF3 background: 236, 239, 243)
$nexereSrcPath = Join-Path $imagesDir "images de la web app Nexére\Screenshot 2026-12-09 201327.png"
$nexSrc = [System.Drawing.Bitmap]::FromFile($nexereSrcPath)
$nexOut = New-Object System.Drawing.Bitmap($nexSrc.Width, $nexSrc.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bgR = 236.0; $bgG = 239.0; $bgB = 243.0
for ($y = 0; $y -lt $nexSrc.Height; $y++) {
  for ($x = 0; $x -lt $nexSrc.Width; $x++) {
    $p = $nexSrc.GetPixel($x, $y)
    $dist = [Math]::Sqrt([Math]::Pow($p.R - $bgR, 2) + [Math]::Pow($p.G - $bgG, 2) + [Math]::Pow($p.B - $bgB, 2))
    if ($dist -lt 18.0) {
      $nexOut.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
    } elseif ($dist -lt 70.0) {
      $a = Clamp-Byte ((($dist - 18.0) / 52.0) * 255.0)
      if ($a -le 2) {
        $nexOut.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      } else {
        $af = $a / 255.0
        $r = Clamp-Byte (($p.R - $bgR * (1.0 - $af)) / $af)
        $g = Clamp-Byte (($p.G - $bgG * (1.0 - $af)) / $af)
        $b = Clamp-Byte (($p.B - $bgB * (1.0 - $af)) / $af)
        $nexOut.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($a, $r, $g, $b))
      }
    } else {
      $nexOut.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $p.R, $p.G, $p.B))
    }
  }
}
$nexOut.Save((Join-Path $optimizedDir "nexere-logo.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$nexSrc.Dispose()
$nexOut.Dispose()
Write-Output "Nexere transparent logo created."

# 3. Convert 9 screenshots to optimized WebP
$conversions = @(
  @{ Src = "images de la web app HRM+\Screenshot 2026-12-09 194256.png"; Dst = "hrm-analytics-dashboard.webp" },
  @{ Src = "images de la web app HRM+\Screenshot 2026-12-09 194230.png"; Dst = "hrm-modular-portal.webp" },
  @{ Src = "images de la web app Nexére\Screenshot 2026-12-09 201318.png"; Dst = "nexere-erp-dashboard.webp" },
  @{ Src = "images du site web PMQ\Screenshot 2026-12-09 194018.png"; Dst = "pmq-corporate-hero.webp" },
  @{ Src = "images du site web PMQ\Screenshot 2026-12-09 194038.png"; Dst = "pmq-thermal-simulator.webp" },
  @{ Src = "image du site web CABEX\Screenshot 2026-12-09 194509.png"; Dst = "cabex-iso-portal.webp" },
  @{ Src = "images du site web AHF\Screenshot 2026-12-09 193751.png"; Dst = "ahf-qhse-hero.webp" },
  @{ Src = "images du site web AHF\Screenshot 2026-12-09 193817.png"; Dst = "ahf-iso-catalog.webp" },
  @{ Src = "images du site web AHF\Screenshot 2026-12-09 193856.png"; Dst = "ahf-qhse-domains.webp" }
)

foreach ($item in $conversions) {
  $srcFile = Join-Path $imagesDir $item.Src
  $dstFile = Join-Path $optimizedDir $item.Dst
  & ffmpeg -y -loglevel error -i $srcFile -c:v libwebp -quality 88 -compression_level 5 $dstFile
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg webp failed for $($item.Src)" }
}
Write-Output "9 WebP screenshots generated."

# 4. Extract HRM+ video clips and posters from brag.mp4
$bragPath = Join-Path $videosDir "brag.mp4"
$loopPath = Join-Path $videosDir "hrm-ui-loop.mp4"
$shaPath = Join-Path $videosDir "hrm-compliance-sha256.mp4"
$fullPath = Join-Path $videosDir "hrm-full-demo.mp4"
$posterWf = Join-Path $optimizedDir "hrm-poster-workflow.webp"
$posterSha = Join-Path $optimizedDir "hrm-poster-sha256.webp"

& ffmpeg -y -loglevel error -ss 00:00:06.80 -to 00:00:19.00 -i $bragPath -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p -movflags +faststart -an $loopPath
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for hrm-ui-loop.mp4" }

& ffmpeg -y -loglevel error -ss 00:00:11.60 -to 00:00:18.80 -i $bragPath -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p -movflags +faststart -an $shaPath
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for hrm-compliance-sha256.mp4" }

& ffmpeg -y -loglevel error -i $bragPath -c copy -movflags +faststart $fullPath
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for hrm-full-demo.mp4" }

& ffmpeg -y -loglevel error -ss 00:00:09.20 -i $bragPath -frames:v 1 -c:v libwebp -quality 88 $posterWf
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for hrm-poster-workflow.webp" }

& ffmpeg -y -loglevel error -ss 00:00:14.80 -i $bragPath -frames:v 1 -c:v libwebp -quality 88 $posterSha
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for hrm-poster-sha256.webp" }

Write-Output "HRM+ video clips and posters extracted successfully."
