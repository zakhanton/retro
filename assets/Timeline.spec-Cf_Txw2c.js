import{n}from"./rolldown-runtime-Dxh6kD9_.js";var t;function e(){return(e=n((()=>{t=`# Timeline

What happened when, and what overlapped: one row per item, one cell per year.

## When to Use

- Jobs, projects or versions that run over years.
- Not for amounts per day (\`DotChart\`) or for a list where time doesn't matter (\`DataList\`).

## Parts

| Part | Look |
| --- | --- |
| Scale | Years in Caption: four digits from 960px container width, two digits under it, every other year under 768px |
| Row | The label, then a cell per year. Filled years are \`primary\` |
| Ongoing | The last year blinks between full and every second dot. It stands still under reduced motion |

## States

A row with an \`href\` is a link. Hover and focus turn its years to \`primary-hover\`, hover gives the row an \`accent-muted\` ground.

## Narrow Containers

Under 768px the label stands over its years, so the years keep the whole width.

## Rules

- One color for all rows: the label names them.
- At most 24 years and about 10 rows. Newest first.
- Whole years only. Give months in the text.
`})))()}export{e as n,t};