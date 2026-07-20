param(
  [string]$HtmlPath = (Join-Path $PSScriptRoot '..\email\outlook-summer-greeting.html'),
  [string]$OutputPath = (Join-Path $PSScriptRoot '..\email\outlook-summer-greeting.oft')
)

$resolvedHtml = (Resolve-Path -LiteralPath $HtmlPath).Path
$resolvedOutput = [System.IO.Path]::GetFullPath($OutputPath)
$html = Get-Content -LiteralPath $resolvedHtml -Raw -Encoding UTF8

$outlook = New-Object -ComObject Outlook.Application
$mail = $outlook.CreateItem(0)
$mail.Subject = '暑中お見舞い・夏季休業のご案内'
$mail.To = ''
$mail.CC = ''
$mail.BCC = ''
$mail.HTMLBody = $html
$mail.SaveAs($resolvedOutput, 2)

[void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($mail)
[void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($outlook)

Write-Output $resolvedOutput
