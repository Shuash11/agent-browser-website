param([string]$OutPath = "C:\projects\workflow\video-agent-local-opencode-v2\video-agent-local\tools\agent-browser\website\assets\shot-app.png")
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class WCap {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr h, int a, out RECT r, int s);
  public struct RECT { public int L; public int T; public int R; public int B; }
}
'@
[WCap]::SetProcessDPIAware() | Out-Null
$proc = Get-Process -Name "agent-browser" -ErrorAction Stop | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $proc) { Write-Error "Agent Browser window not found"; exit 1 }
$h = $proc.MainWindowHandle
$r = New-Object WCap+RECT
if ([WCap]::DwmGetWindowAttribute($h, 9, [ref]$r, 16) -ne 0) { [WCap]::GetWindowRect($h, [ref]$r) | Out-Null }
$w = $r.R - $r.L; $ht = $r.B - $r.T
Write-Host "RECT $($r.L),$($r.T) ${w}x$ht"
$bmp = New-Object System.Drawing.Bitmap($w, $ht)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($r.L, $r.T, 0, 0, (New-Object System.Drawing.Size($w, $ht)))
$g.Dispose()
$bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Host "SAVED $OutPath"
