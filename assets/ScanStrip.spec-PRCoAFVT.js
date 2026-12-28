import{n}from"./rolldown-runtime-Dxh6kD9_.js";var t;function e(){return(e=n((()=>{t=`# ScanStrip

A row of scans in equal cells under a thin header, such as the ten fingerprints of a file.

## When to Use

- For a fixed set of small scans of the same kind that people compare.
- For photos of a person, use \`PhotoFrame\`.

## Parts

| Part | Look |
| --- | --- |
| Header cell | \`height1-5\` (24px), an optional \`glyph\` at the left |
| Scan cell | \`height8\` (128px on a page, 96 to 144px in a screen), \`surface-sunken\` |
| Scan | printed by \`Bitmap\` in the \`scan\` color, so it follows the tone. Each sits a little differently in its cell |

## States

- Hover: \`secondary\` ground.
- Selected (\`selected\`): \`secondary\` ground and a 2px \`line-accent\` outline.
- Focus: 2px \`line-accent\` outline inside the cell.

\`onSelect\` makes the cells buttons. Without it they are images.

## Narrow Screens

One row from 768px of its container's width. Below that the strip wraps to five cells per row; no scan is hidden.

## Rules

- Scan files are shapes on a transparent background, without a color and without dots.
- Every scan has a \`label\` in Title Case: "Left Thumb". It is the tooltip and the accessible name.
`})))()}export{e as n,t};