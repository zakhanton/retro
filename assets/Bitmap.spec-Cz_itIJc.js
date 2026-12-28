import{n}from"./rolldown-runtime-Dxh6kD9_.js";var t;function e(){return(e=n((()=>{t=`# Bitmap

A picture made of dots: a photo in a few shades, or a print in one ink.

## When to Use

- For every photo and scan on a screen. A smooth picture next to bitmap text looks like a mistake.
- For the two photos of a subject, use \`PhotoFrame\`. For a row of small scans, use \`ScanStrip\`. Both draw with \`Bitmap\`.
- For small symbols, use \`Icon\`.

## Variants

| \`variant\` | Source | Look |
| --- | --- | --- |
| \`photo\` (default) | A gray picture | 2 to 4 shades, \`photo-1\` (dark) to \`photo-4\` (light). Fills its box from the top, the sides and the bottom are cropped |
| \`print\` | A picture with a transparent background | One ink, the \`scan\` color. Fits into its box |

## Dots

- A dot is 2px, the same as the lines, icons and labels around it. \`dot\` of 4 or 6 is only for pictures that set a mood.
- Between two shades, dots follow a fixed 4 by 4 pattern (ordered dithering), so areas look woven and stay still when the size changes.
- The picture is drawn again for every size, so dots are never stretched or blurred.

## Rules

- Never put dots into the picture file: they would be scaled and blur. Files are plain gray with good contrast.
- Never tint a photo. Its colors come from the tokens and follow the tone.
- Prints need lines at least 3 dots apart, otherwise the ridges run together.
- \`alt\` says what the picture shows. Leave it empty only when the element around it already has the name.
`})))()}export{e as n,t};