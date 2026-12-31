$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

Get-ChildItem "assets\img\whatsapp\*.png" | ForEach-Object {
  $im = [System.Drawing.Image]::FromFile($_.FullName)
  Write-Output ("$($_.Name): $($im.Width)x$($im.Height)")
  $im.Dispose()
}
