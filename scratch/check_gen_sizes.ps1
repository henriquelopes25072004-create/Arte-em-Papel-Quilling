Add-Type -AssemblyName System.Drawing
$files = @(
  "hero_crochet_artesa_1797015107500.jpg",
  "atelie_crochet_artesa_1797015144292.jpg",
  "gal_tote_1797015110981.jpg",
  "carrossel_1_1797015113612.jpg",
  "etapa_materiais_1797015148729.jpg",
  "etapa_pontos_1797015184928.jpg",
  "bonus_livro_1_1797015107844.jpg",
  "bonus_livro_2_1797015128410.jpg"
)
foreach ($f in $files) {
  $p = Join-Path "C:\Users\henri\.gemini\antigravity\brain\14b7db63-6de0-47eb-9d15-03521a8e1d85" $f
  $im = [System.Drawing.Image]::FromFile($p)
  Write-Output ("$f => $($im.Width)x$($im.Height)")
  $im.Dispose()
}
