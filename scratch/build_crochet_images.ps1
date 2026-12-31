$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$brain = "C:\Users\henri\.gemini\antigravity\brain\14b7db63-6de0-47eb-9d15-03521a8e1d85"
$out = "c:\Users\henri\OneDrive\Desktop\Bordado Russo\assets\img"
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }

$srcHero = Join-Path $brain "hero_crochet_artesa_1797015107500.jpg"
$srcAtelie = Join-Path $brain "atelie_crochet_artesa_1797015144292.jpg"
$srcTote = Join-Path $brain "gal_tote_1797015110981.jpg"
$srcCar1 = Join-Path $brain "carrossel_1_1797015113612.jpg"
$srcMat = Join-Path $brain "etapa_materiais_1797015148729.jpg"
$srcPontos = Join-Path $brain "etapa_pontos_1797015184928.jpg"
$srcBook1 = Join-Path $brain "bonus_livro_1_1797015107844.jpg"
$srcBook2 = Join-Path $brain "bonus_livro_2_1797015128410.jpg"

function Save-JpegPair {
  param(
    [string]$SourcePath,
    [string]$BaseName,
    [int]$CropX = 0, [int]$CropY = 0, [int]$CropW = 0, [int]$CropH = 0,
    [int]$FullW, [int]$FullH,
    [int]$SmW, [int]$SmH
  )
  $im = [System.Drawing.Image]::FromFile($SourcePath)
  if ($CropW -le 0) { $CropW = $im.Width - $CropX }
  if ($CropH -le 0) { $CropH = $im.Height - $CropY }

  foreach ($spec in @(
    @{ suffix = ""; w = $FullW; h = $FullH; q = 86 },
    @{ suffix = "-sm"; w = $SmW; h = $SmH; q = 80 }
  )) {
    $bmp = New-Object System.Drawing.Bitmap $spec.w, $spec.h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $srcRect = New-Object System.Drawing.Rectangle $CropX, $CropY, $CropW, $CropH
    $dstRect = New-Object System.Drawing.Rectangle 0, 0, $spec.w, $spec.h
    $g.DrawImage($im, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    $enc = New-Object System.Drawing.Imaging.EncoderParameters 1
    $enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$spec.q)
    $dest = Join-Path $out ($BaseName + $spec.suffix + ".jpg")
    $bmp.Save($dest, $jpegCodec, $enc)
    $g.Dispose(); $bmp.Dispose()
  }
  $im.Dispose()
  Write-Output ("Saved " + $BaseName + ".jpg & -sm.jpg")
}

function Save-TransparentBookPng {
  param(
    [string]$SourcePath,
    [string]$BaseName
  )
  $orig = New-Object System.Drawing.Bitmap $SourcePath
  $w = $orig.Width; $h = $orig.Height
  $bmp = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

  # Lock bits for fast BFS flood fill from all 4 borders
  $rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $origData = $orig.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $bmpData = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

  $bytes = $w * $h * 4
  $buf = New-Object byte[] $bytes
  [System.Runtime.InteropServices.Marshal]::Copy($origData.Scan0, $buf, 0, $bytes)
  $orig.UnlockBits($origData)

  $visited = New-Object bool[] ($w * $h)
  $bg = New-Object bool[] ($w * $h)
  $queue = New-Object System.Collections.Generic.Queue[int]

  function IsWhite([int]$idx) {
    $o = $idx * 4
    $b = $buf[$o]; $g = $buf[$o+1]; $r = $buf[$o+2]
    return ($r -ge 240 -and $g -ge 240 -and $b -ge 240)
  }

  for ($x = 0; $x -lt $w; $x++) {
    $t = $x; if (-not $visited[$t] -and (IsWhite $t)) { $visited[$t] = $true; $queue.Enqueue($t) }
    $bt = ($h - 1) * $w + $x; if (-not $visited[$bt] -and (IsWhite $bt)) { $visited[$bt] = $true; $queue.Enqueue($bt) }
  }
  for ($y = 0; $y -lt $h; $y++) {
    $l = $y * $w; if (-not $visited[$l] -and (IsWhite $l)) { $visited[$l] = $true; $queue.Enqueue($l) }
    $ri = $y * $w + ($w - 1); if (-not $visited[$ri] -and (IsWhite $ri)) { $visited[$ri] = $true; $queue.Enqueue($ri) }
  }

  while ($queue.Count -gt 0) {
    $cur = $queue.Dequeue()
    $bg[$cur] = $true
    $cx = $cur % $w
    $cy = [int]($cur / $w)
    if ($cx -gt 0) { $n = $cur - 1; if (-not $visited[$n] -and (IsWhite $n)) { $visited[$n] = $true; $queue.Enqueue($n) } }
    if ($cx -lt ($w - 1)) { $n = $cur + 1; if (-not $visited[$n] -and (IsWhite $n)) { $visited[$n] = $true; $queue.Enqueue($n) } }
    if ($cy -gt 0) { $n = $cur - $w; if (-not $visited[$n] -and (IsWhite $n)) { $visited[$n] = $true; $queue.Enqueue($n) } }
    if ($cy -lt ($h - 1)) { $n = $cur + $w; if (-not $visited[$n] -and (IsWhite $n)) { $visited[$n] = $true; $queue.Enqueue($n) } }
  }

  # Trim bounding box of non-bg pixels and make bg transparent + gentle feather on 1px border
  $minX = $w; $minY = $h; $maxX = 0; $maxY = 0
  for ($i = 0; $i -lt ($w * $h); $i++) {
    if ($bg[$i]) {
      $buf[$i * 4 + 3] = 0
    } else {
      $px = $i % $w; $py = [int]($i / $w)
      if ($px -lt $minX) { $minX = $px }
      if ($px -gt $maxX) { $maxX = $px }
      if ($py -lt $minY) { $minY = $py }
      if ($py -gt $maxY) { $maxY = $py }
    }
  }

  [System.Runtime.InteropServices.Marshal]::Copy($buf, 0, $bmpData.Scan0, $bytes)
  $bmp.UnlockBits($bmpData)
  $orig.Dispose()

  # Fit cropped book cleanly into 500x620 and 250x310 transparent canvas with bottom alignment
  $cropW = [math]::Max(1, $maxX - $minX + 1)
  $cropH = [math]::Max(1, $maxY - $minY + 1)

  foreach ($spec in @(@{ suffix = ""; tw = 500; th = 620 }, @{ suffix = "-sm"; tw = 250; th = 310 })) {
    $canvas = New-Object System.Drawing.Bitmap $spec.tw, $spec.th, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($canvas)
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $padX = [int]($spec.tw * 0.06)
    $padY = [int]($spec.th * 0.04)
    $availW = $spec.tw - 2 * $padX
    $availH = $spec.th - 2 * $padY
    $scale = [math]::Min($availW / $cropW, $availH / $cropH)
    $dw = [int][math]::Round($cropW * $scale)
    $dh = [int][math]::Round($cropH * $scale)
    $dx = [int](($spec.tw - $dw) / 2)
    $dy = $spec.th - $padY - $dh

    $srcR = New-Object System.Drawing.Rectangle $minX, $minY, $cropW, $cropH
    $dstR = New-Object System.Drawing.Rectangle $dx, $dy, $dw, $dh
    $g.DrawImage($bmp, $dstR, $srcR, [System.Drawing.GraphicsUnit]::Pixel)
    $dest = Join-Path $out ($BaseName + $spec.suffix + ".png")
    $canvas.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $canvas.Dispose()
  }
  $bmp.Dispose()
  Write-Output ("Saved transparent PNG " + $BaseName + ".png & -sm.png")
}

# 1. Hero, Atelie, CTA Final, Renda, Aux
Save-JpegPair -SourcePath $srcHero -BaseName "hero-artesa" -CropX 0 -CropY 0 -CropW 1248 -CropH 832 -FullW 1440 -FullH 960 -SmW 720 -SmH 480
Save-JpegPair -SourcePath $srcAtelie -BaseName "atelie-artesa" -CropX 0 -CropY 0 -CropW 1024 -CropH 1024 -FullW 1024 -FullH 1024 -SmW 720 -SmH 720
Save-JpegPair -SourcePath $srcTote -BaseName "cta-final" -CropX 0 -CropY 144 -CropW 864 -CropH 864 -FullW 1024 -FullH 1024 -SmW 720 -SmH 720
Save-JpegPair -SourcePath $srcHero -BaseName "renda-colecao" -CropX 420 -CropY 280 -CropW 828 -CropH 552 -FullW 1264 -FullH 848 -SmW 720 -SmH 483
Save-JpegPair -SourcePath $srcHero -BaseName "hero-detail" -CropX 450 -CropY 190 -CropW 560 -CropH 560 -FullW 1024 -FullH 1024 -SmW 720 -SmH 720
Save-JpegPair -SourcePath $srcTote -BaseName "hero-main" -CropX 0 -CropY 0 -CropW 864 -CropH 1152 -FullW 896 -FullH 1200 -SmW 720 -SmH 964

# 2. Etapas (4:3 landscape, 1200x896 & 720x538)
Save-JpegPair -SourcePath $srcMat -BaseName "etapa-materiais" -CropX 0 -CropY 0 -CropW 1152 -CropH 864 -FullW 1200 -FullH 896 -SmW 720 -SmH 538
Save-JpegPair -SourcePath $srcPontos -BaseName "etapa-pontos" -CropX 0 -CropY 0 -CropW 1152 -CropH 864 -FullW 1200 -FullH 896 -SmW 720 -SmH 538
Save-JpegPair -SourcePath $srcAtelie -BaseName "etapa-texturas" -CropX 240 -CropY 480 -CropW 720 -CropH 540 -FullW 1200 -FullH 896 -SmW 720 -SmH 538
Save-JpegPair -SourcePath $srcTote -BaseName "etapa-finalizada" -CropX 0 -CropY 240 -CropW 864 -CropH 648 -FullW 1200 -FullH 896 -SmW 720 -SmH 538

# 3. Antes e Depois (1:1 square)
Save-JpegPair -SourcePath $srcMat -BaseName "antes-depois-1-materiais" -CropX 80 -CropY 0 -CropW 864 -CropH 864 -FullW 896 -FullH 896 -SmW 720 -SmH 720
Save-JpegPair -SourcePath $srcPontos -BaseName "antes-depois-2-processo" -CropX 144 -CropY 0 -CropW 864 -CropH 864 -FullW 896 -FullH 896 -SmW 720 -SmH 720
Save-JpegPair -SourcePath $srcHero -BaseName "antes-depois-3-final" -CropX 430 -CropY 190 -CropW 620 -CropH 620 -FullW 1024 -FullH 1024 -SmW 720 -SmH 720

# 4. Galeria (4:5 portrait, 800x1000 & 600x750)
Save-JpegPair -SourcePath $srcTote -BaseName "gal-quadro-flores" -CropX 0 -CropY 72 -CropW 864 -CropH 1080 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcHero -BaseName "gal-botanico" -CropX 480 -CropY 200 -CropW 460 -CropH 575 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcHero -BaseName "gal-almofada" -CropX 700 -CropY 320 -CropW 408 -CropH 510 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcAtelie -BaseName "gal-flores-folhagens" -CropX 580 -CropY 320 -CropW 444 -CropH 555 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcCar1 -BaseName "gal-personalizada" -CropX 180 -CropY 480 -CropW 536 -CropH 670 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcMat -BaseName "gal-bastidores" -CropX 40 -CropY 40 -CropW 624 -CropH 780 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcAtelie -BaseName "gal-presente" -CropX 340 -CropY 460 -CropW 448 -CropH 560 -FullW 800 -FullH 1000 -SmW 600 -SmH 750
Save-JpegPair -SourcePath $srcPontos -BaseName "gal-ambiente" -CropX 200 -CropY 0 -CropW 690 -CropH 864 -FullW 800 -FullH 1000 -SmW 600 -SmH 750

# 5. Carrossel Atelie (3:4 portrait, 800x1067 & 420x560)
Save-JpegPair -SourcePath $srcCar1 -BaseName "carrossel-atelie-1" -CropX 0 -CropY 0 -CropW 864 -CropH 1152 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcHero -BaseName "carrossel-atelie-2" -CropX 220 -CropY 0 -CropW 624 -CropH 832 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcAtelie -BaseName "carrossel-atelie-3" -CropX 128 -CropY 0 -CropW 768 -CropH 1024 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcTote -BaseName "carrossel-atelie-4" -CropX 0 -CropY 0 -CropW 864 -CropH 1152 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcHero -BaseName "carrossel-atelie-5" -CropX 620 -CropY 120 -CropW 534 -CropH 712 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcAtelie -BaseName "carrossel-atelie-6" -CropX 300 -CropY 40 -CropW 720 -CropH 960 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcPontos -BaseName "carrossel-atelie-7" -CropX 160 -CropY 0 -CropW 648 -CropH 864 -FullW 800 -FullH 1067 -SmW 420 -SmH 560
Save-JpegPair -SourcePath $srcMat -BaseName "carrossel-atelie-8" -CropX 420 -CropY 0 -CropW 648 -CropH 864 -FullW 800 -FullH 1067 -SmW 420 -SmH 560

# 6. Bonus Book 1 & 2 (transparent PNG)
Save-TransparentBookPng -SourcePath $srcBook1 -BaseName "bonus-livro-1"
Save-TransparentBookPng -SourcePath $srcBook2 -BaseName "bonus-livro-2"
