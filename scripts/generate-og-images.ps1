# Generates branded Open Graph images (1200x630) for Kopi.Lab.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/generate-og-images.ps1
Add-Type -AssemblyName System.Drawing

$Width = 1200
$Height = 630
$OutDir = Join-Path $PSScriptRoot '..\public\images\og'
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$Cream = [System.Drawing.Color]::FromArgb(247, 244, 237)
$CreamDim = [System.Drawing.Color]::FromArgb(203, 184, 158)
$Accent = [System.Drawing.Color]::FromArgb(217, 160, 102)
$BgTop = [System.Drawing.Color]::FromArgb(46, 32, 24)
$BgBottom = [System.Drawing.Color]::FromArgb(78, 52, 34)

function Draw-CoffeeCup($g, [int]$cx, [int]$cy, [int]$scale) {
  $cupColor = [System.Drawing.Color]::FromArgb(220, 247, 244, 237)
  $brush = New-Object System.Drawing.SolidBrush $cupColor

  # Saucer
  $g.FillEllipse($brush, ($cx - 75 * $scale), ($cy + 38 * $scale), (150 * $scale), (20 * $scale))

  # Cup body (trapezoid)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddPolygon([System.Drawing.PointF[]]@(
    (New-Object System.Drawing.PointF(($cx - 52 * $scale), ($cy - 8 * $scale))),
    (New-Object System.Drawing.PointF(($cx + 52 * $scale), ($cy - 8 * $scale))),
    (New-Object System.Drawing.PointF(($cx + 42 * $scale), ($cy + 38 * $scale))),
    (New-Object System.Drawing.PointF(($cx - 42 * $scale), ($cy + 38 * $scale)))
  ))
  $g.FillPath($brush, $path)
  $path.Dispose()

  # Handle
  $pen = New-Object System.Drawing.Pen $cupColor, (9 * $scale)
  $pen.StartCap = 'Round'; $pen.EndCap = 'Round'
  $g.DrawArc($pen, ($cx + 46 * $scale), ($cy + 2 * $scale), (34 * $scale), (30 * $scale), -90, 180)
  $pen.Dispose()

  # Coffee surface
  $coffeeBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(122, 58, 32, 20))
  $g.FillEllipse($coffeeBrush, ($cx - 48 * $scale), ($cy - 12 * $scale), (96 * $scale), (10 * $scale))
  $coffeeBrush.Dispose()

  # Steam
  $steamPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(140, 217, 160, 102)), (5 * $scale)
  $steamPen.StartCap = 'Round'; $steamPen.EndCap = 'Round'
  $g.DrawBezier($steamPen,
    ($cx - 22 * $scale), ($cy - 34 * $scale), ($cx - 30 * $scale), ($cy - 48 * $scale),
    ($cx - 14 * $scale), ($cy - 58 * $scale), ($cx - 20 * $scale), ($cy - 70 * $scale))
  $g.DrawBezier($steamPen,
    ($cx + 8 * $scale), ($cy - 34 * $scale), ($cx + 16 * $scale), ($cy - 46 * $scale),
    ($cx + 2 * $scale), ($cy - 56 * $scale), ($cx + 10 * $scale), ($cy - 68 * $scale))
  $steamPen.Dispose()

  $brush.Dispose()
}

function Draw-SpacedText($g, [string]$text, [System.Drawing.Font]$font, [System.Drawing.Brush]$brush, [int]$cx, [int]$y, [int]$spacing) {
  $totalWidth = 0
  foreach ($ch in $text.ToCharArray()) {
    $totalWidth += $g.MeasureString([string]$ch, $font).Width + $spacing
  }
  $totalWidth -= $spacing
  $x = $cx - ($totalWidth / 2)
  foreach ($ch in $text.ToCharArray()) {
    $g.DrawString([string]$ch, $font, $brush, $x, $y)
    $x += $g.MeasureString([string]$ch, $font).Width + $spacing
  }
}

function New-OgImage([string]$outPath, [string]$title, [string]$subtitle, [string]$eyebrow) {
  $bmp = New-Object System.Drawing.Bitmap $Width, $Height
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  # Background gradient
  $rect = New-Object System.Drawing.Rectangle 0, 0, $Width, $Height
  $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect, $BgTop, $BgBottom, 65)
  $g.FillRectangle($bgBrush, $rect)
  $bgBrush.Dispose()

  # Decorative rings
  $ringPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(46, 217, 160, 102)), 2
  $g.DrawEllipse($ringPen, 900, -200, 620, 620)
  $g.DrawEllipse($ringPen, 980, -120, 480, 480)
  $ringPen.Dispose()

  # Coffee cup icon
  Draw-CoffeeCup $g 600 150 1.6

  # Eyebrow (letter-spaced)
  $eyebrowFont = New-Object System.Drawing.Font('Arial', 24, [System.Drawing.FontStyle]::Bold)
  $eyebrowBrush = New-Object System.Drawing.SolidBrush $Accent
  Draw-SpacedText $g $eyebrow $eyebrowFont $eyebrowBrush 600 268 8
  $eyebrowFont.Dispose(); $eyebrowBrush.Dispose()

  # Title (auto-shrink to fit)
  $titleFont = New-Object System.Drawing.Font('Georgia', 76, [System.Drawing.FontStyle]::Bold)
  $titleBrush = New-Object System.Drawing.SolidBrush $Cream
  $titleFormat = New-Object System.Drawing.StringFormat
  $titleFormat.Alignment = 'Center'
  $size = 76
  while ($size -gt 40 -and $g.MeasureString($title, $titleFont).Width -gt 1000) {
    $size -= 4
    $titleFont.Dispose()
    $titleFont = New-Object System.Drawing.Font('Georgia', $size, [System.Drawing.FontStyle]::Bold)
  }
  $g.DrawString($title, $titleFont, $titleBrush, (New-Object System.Drawing.RectangleF(60, 310, 1080, 130)), $titleFormat)
  $titleFont.Dispose(); $titleBrush.Dispose(); $titleFormat.Dispose()

  # Subtitle
  if ($subtitle) {
    $subFont = New-Object System.Drawing.Font('Arial', 30, [System.Drawing.FontStyle]::Regular)
    $subBrush = New-Object System.Drawing.SolidBrush $CreamDim
    $subFormat = New-Object System.Drawing.StringFormat
    $subFormat.Alignment = 'Center'
    $g.DrawString($subtitle, $subFont, $subBrush, (New-Object System.Drawing.RectangleF(60, 450, 1080, 60)), $subFormat)
    $subFont.Dispose(); $subBrush.Dispose(); $subFormat.Dispose()
  }

  # Bottom brand line
  $brandFont = New-Object System.Drawing.Font('Arial', 20, [System.Drawing.FontStyle]::Regular)
  $brandBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(140, 203, 184, 158))
  $brandFormat = New-Object System.Drawing.StringFormat
  $brandFormat.Alignment = 'Center'
  $g.DrawString('kopi.labs • coffee brewing lab', $brandFont, $brandBrush, (New-Object System.Drawing.RectangleF(60, 560, 1080, 40)), $brandFormat)
  $brandFont.Dispose(); $brandBrush.Dispose(); $brandFormat.Dispose()

  $g.Dispose()
  $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Output "Generated $outPath"
}

# Default OG image
New-OgImage (Join-Path $OutDir 'default.png') 'KOPI.LAB' 'Kalkulator Resep, Timeline & Timer Seduh Kopi' 'COFFEE BREWING LAB'

# Per-recipe OG images
$recipesDir = Join-Path $PSScriptRoot '..\src\data\recipes'
Get-ChildItem $recipesDir -Filter '*.json' | ForEach-Object {
  $recipe = Get-Content $_.FullName -Raw | ConvertFrom-Json
  $categoryLabel = switch ($recipe.category) {
    'pour-over' { 'Pour Over' }
    'immersion' { 'Immersion' }
    'pressure' { 'Pressure' }
    'traditional' { 'Traditional' }
    default { $recipe.category }
  }
  $subtitle = "$($recipe.method) • $categoryLabel • 1:$($recipe.ratio)"
  New-OgImage (Join-Path $OutDir "$($recipe.slug).png") $recipe.name $subtitle 'RECIPE'
}

Write-Output 'Done.'
