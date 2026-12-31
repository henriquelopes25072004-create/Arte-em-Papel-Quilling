$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

function Update-WhatsAppText {
  param(
    [string]$FilePath,
    [int]$BoxX, [int]$BoxY, [int]$BoxW, [int]$BoxH,
    [string]$NewText,
    [string]$TimeText
  )
  $src = [System.Drawing.Bitmap]::FromFile($FilePath)
  $bmp = New-Object System.Drawing.Bitmap $src.Width, $src.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($src, 0, 0, $src.Width, $src.Height)
  $src.Dispose()

  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

  # Clear text region inside white bubble
  $bgBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
  $g.FillRectangle($bgBrush, $BoxX, $BoxY, $BoxW, $BoxH)

  $font = New-Object System.Drawing.Font("Segoe UI", 10.5, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Point)
  $textBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 17, 27, 33))
  $rect = New-Object System.Drawing.RectangleF ($BoxX), ($BoxY), ($BoxW), ($BoxH)
  $sf = New-Object System.Drawing.StringFormat
  $g.DrawString($NewText, $font, $textBrush, $rect, $sf)

  $timeFont = New-Object System.Drawing.Font("Segoe UI", 7.8, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Point)
  $timeBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 102, 119, 129))
  $timeSize = $g.MeasureString($TimeText, $timeFont)
  $g.DrawString($TimeText, $timeFont, $timeBrush, ($BoxX + $BoxW - $timeSize.Width + 2), ($BoxY + $BoxH - $timeSize.Height + 3))

  $bgBrush.Dispose(); $font.Dispose(); $textBrush.Dispose(); $timeFont.Dispose(); $timeBrush.Dispose(); $sf.Dispose(); $g.Dispose()
  $bmp.Save($FilePath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Output ("Updated " + $FilePath)
}

# Coordinates measured on 310x599 and 306x603 images:
# whats-depoimento-1.png: 3rd bubble ("Demais! Agora toda tarde tiro um tempinho...") starts around y=191..268, x=14..252
Update-WhatsAppText -FilePath "assets\img\whats-depoimento-1.png" -BoxX 14 -BoxY 192 -BoxW 238 -BoxH 73 -NewText "Demais! Agora toda tarde tiro um tempinho pro crochê. Está sendo uma terapia pra mim" -TimeText "15:50"

# whats-depoimento-4.png: 3rd bubble ("Simmm, as explicações são bem fáceis de entender. Já estou...") starts around y=184..262, x=14..242
Update-WhatsAppText -FilePath "assets\img\whats-depoimento-4.png" -BoxX 14 -BoxY 186 -BoxW 230 -BoxH 72 -NewText "Simmm, as explicações são bem fáceis de entender. Já estou fazendo minha segunda bolsa." -TimeText "14:12"
