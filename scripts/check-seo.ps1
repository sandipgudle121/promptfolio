# Promptfolio consistency and SEO check.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File scripts/check-seo.ps1   (or: pwsh scripts/check-seo.ps1)
$ErrorActionPreference = "Stop"

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$siteBase = "https://sandipgudle121.github.io/promptfolio/"
$failures = New-Object System.Collections.Generic.List[string]
function Fail([string]$message) { $script:failures.Add($message) }
function ReadText([string]$relativePath) { Get-Content -Raw -Encoding UTF8 (Join-Path $repositoryRoot $relativePath) }

# 1. Generated files must match prompts-data.js and categories.json
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
    & node (Join-Path $PSScriptRoot "build.cjs") --check
    if ($LASTEXITCODE -ne 0) { Fail "Generated pages are out of date. Run: node scripts/build.cjs" }
} else {
    Write-Warning "Node.js not found; skipped the generated-files check."
}

# 2. Categories, sitemap and robots
$categories = @(ReadText "scripts/categories.json" | ConvertFrom-Json)
$expectedUrls = @($siteBase) + @($categories | ForEach-Object { "$siteBase$($_.slug)/" })

[xml]$sitemap = ReadText "sitemap.xml"
$sitemapUrls = @($sitemap.SelectNodes("//*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() })
if (@($sitemapUrls | Select-Object -Unique).Count -ne $sitemapUrls.Count) { Fail "Duplicate URLs found in sitemap.xml." }
foreach ($url in $expectedUrls) { if ($sitemapUrls -notcontains $url) { Fail "sitemap.xml is missing $url" } }
foreach ($url in $sitemapUrls) { if ($expectedUrls -notcontains $url) { Fail "sitemap.xml lists an unexpected URL: $url" } }

$robots = ReadText "robots.txt"
if ($robots -notmatch [regex]::Escape("${siteBase}sitemap.xml")) { Fail "robots.txt does not point to the sitemap." }

# 3. Every indexable page: title, description, canonical, social tags, one h1
$pages = @(@{ Path = "index.html"; Canonical = $siteBase }) + @($categories | ForEach-Object { @{ Path = "$($_.slug)/index.html"; Canonical = "$siteBase$($_.slug)/" } })
foreach ($page in $pages) {
    $filePath = Join-Path $repositoryRoot $page.Path
    if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) { Fail "$($page.Path) does not exist."; continue }
    $html = ReadText $page.Path
    if ($html -notmatch [regex]::Escape("<link rel=`"canonical`" href=`"$($page.Canonical)`">")) { Fail "$($page.Path): canonical URL is not $($page.Canonical)" }
    if ($html -notmatch [regex]::Escape("property=`"og:url`" content=`"$($page.Canonical)`"")) { Fail "$($page.Path): og:url does not match the canonical URL." }
    $title = [regex]::Match($html, '<title>([^<]+)</title>')
    if (-not $title.Success) { Fail "$($page.Path): missing <title>." } elseif ($title.Groups[1].Value.Length -gt 65) { Fail "$($page.Path): title is longer than 65 characters ($($title.Groups[1].Value.Length))." }
    $description = [regex]::Match($html, '<meta name="description" content="([^"]+)"')
    if (-not $description.Success) { Fail "$($page.Path): missing meta description." } elseif ($description.Groups[1].Value.Length -gt 165) { Fail "$($page.Path): meta description is longer than 165 characters ($($description.Groups[1].Value.Length))." }
    foreach ($property in @("og:title", "og:description", "og:image", "og:image:alt")) {
        if ($html -notmatch [regex]::Escape("property=`"$property`"")) { Fail "$($page.Path): missing $property." }
    }
    foreach ($name in @("twitter:card", "twitter:title", "twitter:description", "twitter:image")) {
        if ($html -notmatch [regex]::Escape("name=`"$name`"")) { Fail "$($page.Path): missing $name." }
    }
    if ([regex]::Matches($html, '<h1[ >]').Count -ne 1) { Fail "$($page.Path): expected exactly one <h1>." }
    if ($html -notmatch 'application/ld\+json') { Fail "$($page.Path): missing JSON-LD structured data." }
}

# 4. Social image
$homeHtml = ReadText "index.html"
$social = [regex]::Match($homeHtml, '<meta property="og:image" content="([^"]+)"')
if (-not $social.Success) {
    Fail "index.html is missing its Open Graph image."
} else {
    $socialUrl = $social.Groups[1].Value
    if (-not $socialUrl.StartsWith($siteBase, [StringComparison]::OrdinalIgnoreCase)) { Fail "The social image URL must be absolute and hosted on the site." }
    $twitter = [regex]::Match($homeHtml, '<meta name="twitter:image" content="([^"]+)"')
    if (-not $twitter.Success -or $twitter.Groups[1].Value -ne $socialUrl) { Fail "The Open Graph and Twitter images must match." }
    $socialPath = Join-Path $repositoryRoot ($socialUrl.Substring($siteBase.Length) -replace '/', [IO.Path]::DirectorySeparatorChar)
    if (-not (Test-Path -LiteralPath $socialPath -PathType Leaf)) { Fail "The social image file does not exist: $socialPath" }
    elseif ([IO.Path]::GetExtension($socialPath) -notin @(".jpg", ".jpeg")) { Fail "The social image must be a JPEG." }
}

# 5. Prompt data: categories, images (case-sensitive: GitHub Pages is case-sensitive), full text in the HTML
$data = ReadText "js/prompts-data.js"
$titles = @([regex]::Matches($data, '(?m)^\s*title:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value })
if (@($titles | Select-Object -Unique).Count -ne $titles.Count) { Fail "Duplicate prompt titles in prompts-data.js." }
$categoryNames = @($categories | ForEach-Object { $_.name })
foreach ($match in [regex]::Matches($data, '(?m)^\s*category:\s*"([^"]+)"')) {
    if ($categoryNames -cnotcontains $match.Groups[1].Value) { Fail "Unknown category in prompts-data.js: $($match.Groups[1].Value)" }
}
$sampleDir = Join-Path $repositoryRoot "assets/samples"
$sampleFiles = if (Test-Path -LiteralPath $sampleDir) { @(Get-ChildItem -LiteralPath $sampleDir -File -Name) } else { @() }
foreach ($match in [regex]::Matches($data, '(?m)^\s*image:\s*"assets/samples/([^"]+)"')) {
    $name = $match.Groups[1].Value
    if ($sampleFiles -cnotcontains $name) { Fail "Sample image not found (names are case-sensitive on GitHub Pages): assets/samples/$name" }
}
foreach ($file in $sampleFiles) {
    if ($file -cne $file.ToLowerInvariant()) { Fail "Sample image names must be lowercase: assets/samples/$file" }
}
foreach ($title in $titles) {
    $encoded = [System.Net.WebUtility]::HtmlEncode($title)
    if ($homeHtml -notmatch [regex]::Escape($encoded)) { Fail "The homepage HTML does not contain the prompt '$title'. Run: node scripts/build.cjs" }
}

# 6. The page script must not depend on the prompt data file
$pageJs = ReadText "js/script.js"
if ($pageJs -match 'PROMPT_DATA') { Fail "js/script.js should not reference PROMPT_DATA; the catalog is pre-rendered." }

if ($failures.Count -gt 0) {
    $failures | ForEach-Object { Write-Error $_ -ErrorAction Continue }
    throw "$($failures.Count) check(s) failed."
}
Write-Output "Check passed: $($titles.Count) prompts, $($categories.Count) category pages, sitemap, metadata and images are consistent."
