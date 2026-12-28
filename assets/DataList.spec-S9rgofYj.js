import{n}from"./rolldown-runtime-Dxh6kD9_.js";var t;function e(){return(e=n((()=>{t=`# DataList

The record itself: a name on the left, its value on the right, and a line under every row.

## When to Use

- For facts about one subject that people read from top to bottom.
- For checks that people fill in, use \`FormGrid\`. For running text, use a \`sunken\` \`Panel\`.

## Parts

| Part | Text style | Color |
| --- | --- | --- |
| Title | Header 3 | \`on-surface\` |
| Label | Label, semibold | \`on-surface\` |
| Value | Value, thin and widely spaced | \`on-surface-muted\` |
| Line | one dot | \`line-strong\` |

A row is at least \`height2-5\` tall: 36px on a page, 28 to 46px in a screen.

## Rows

- \`{ label, value }\`: a normal row.
- \`{ value }\`: continues the value of the row above on its own line.
- \`null\`: a blank ruled line between two groups.

## Rules

- Labels are in Title Case without a colon: "Physical State".
- The contrast between a heavy label and a thin value does the work of a table header. Never set both in the same weight. In a narrow screen the value is Body size and semibold too: there size and shade make the contrast.
- When a label and value don't fit on one line, the value moves under the label, still at the right.
- On hover the row gets a light veil, to follow the line across.
`})))()}export{e as n,t};