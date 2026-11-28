# One-time fix: make sample image names lowercase and use .jpg, to match js/prompts-data.js.
# GitHub Pages is case-sensitive; Windows is not, so mismatched names can work locally and 404 online.
# Usage (from the repository root):  powershell -ExecutionPolicy Bypass -File scripts/rename-images.ps1
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $root "assets/samples"
$useGit = (Test-Path -LiteralPath (Join-Path $root ".git")) -and [bool](Get-Command git -ErrorAction SilentlyContinue)

foreach ($file in Get-ChildItem -LiteralPath $dir -File) {
    $extension = $file.Extension.ToLowerInvariant()
    if ($extension -eq ".jpeg") { $extension = ".jpg" }
    $newName = $file.BaseName.ToLowerInvariant() + $extension
    if ($newName -ceq $file.Name) { continue }

    $final = Join-Path $dir $newName
    if ((Test-Path -LiteralPath $final) -and ($final -ine $file.FullName)) { throw "Cannot rename $($file.Name): $newName already exists." }

    # Two steps so case-only renames work on case-insensitive file systems.
    $temp = Join-Path $dir ("tmp-rename-" + $newName)
    if ($useGit) {
        git -C $root mv -- $file.FullName $temp
        git -C $root mv -- $temp $final
    } else {
        Move-Item -LiteralPath $file.FullName -Destination $temp
        Move-Item -LiteralPath $temp -Destination $final
    }
    Write-Output "$($file.Name) -> $newName"
}
Write-Output "Done. Now run: node scripts/build.cjs ; then scripts/check-seo.ps1"
