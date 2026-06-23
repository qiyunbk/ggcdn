
$port = 8000
$root = $PSScriptRoot

Add-Type -AssemblyName System.Web

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Local Preview Server Started" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  URL:  http://localhost:$port" -ForegroundColor Yellow
Write-Host "  Root: $root" -ForegroundColor Gray
Write-Host "  Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Start-Process "http://localhost:$port"

$mimeMap = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".woff2" = "font/woff2"
    ".woff"  = "font/woff"
    ".ttf"   = "font/ttf"
    ".otf"   = "font/otf"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".webp" = "image/webp"
    ".ico"  = "image/x-icon"
    ".md"   = "text/markdown; charset=utf-8"
    ".txt"  = "text/plain; charset=utf-8"
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
    } catch {
        break
    }

    $request = $context.Request
    $response = $context.Response

    $urlPath = $request.Url.AbsolutePath
    if ($urlPath -eq "/" -or $urlPath -eq "") { $urlPath = "/index.html" }

    $fileName = [System.Web.HttpUtility]::UrlDecode($urlPath)
    $filePath = Join-Path $root $fileName.TrimStart("/").Replace("/", "\")
    $filePath = [System.IO.Path]::GetFullPath($filePath)

    if (-not $filePath.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $response.Close()
        continue
    }

    if (Test-Path $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $contentType = if ($mimeMap.ContainsKey($ext)) { $mimeMap[$ext] } else { "application/octet-stream" }

        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentType = $contentType
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
        $response.OutputStream.Close()

        Write-Host "  [$([DateTime]::Now.ToString('HH:mm:ss'))] 200  $urlPath" -ForegroundColor Gray
    } elseif (Test-Path ($filePath + ".html") -PathType Leaf) {
        # URL 无后缀时自动尝试补 .html（模拟 EdgeOne URL 重写，方便本地预览）
        $filePath = $filePath + ".html"
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentType = "text/html; charset=utf-8"
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
        $response.OutputStream.Close()

        Write-Host "  [$([DateTime]::Now.ToString('HH:mm:ss'))] 200  $urlPath (-> .html)" -ForegroundColor DarkGray
    } else {
        $response.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
        $response.ContentType = "text/plain; charset=utf-8"
        $response.ContentLength64 = $notFound.Length
        $response.OutputStream.Write($notFound, 0, $notFound.Length)
        $response.OutputStream.Close()

        Write-Host "  [$([DateTime]::Now.ToString('HH:mm:ss'))] 404  $urlPath" -ForegroundColor Red
    }
}

$listener.Stop()
Write-Host "Server stopped." -ForegroundColor Yellow
