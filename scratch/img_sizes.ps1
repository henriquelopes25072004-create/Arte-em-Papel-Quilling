Add-Type -AssemblyName System.Drawing
Get-ChildItem 'assets/img' -File | ForEach-Object {
  try {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    Write-Output ($_.Name + ': ' + $img.Width + 'x' + $img.Height)
    $img.Dispose()
  } catch {
    Write-Output ($_.Name + ': (non-System.Drawing format)')
  }
}
