---
title: 'Screwdriver Project'
blurb: 'A drop-forged screwdriver with a knurled handle, and an injection-molded screwdriver.'
date: 2026-12-01
tags: ['Forging', 'Lathe', 'Knurling', 'Grinding', 'Injection molding']
role: 'MECH 200'
timeframe: 'Fall 2026'
---

## Drop-forged screwdriver

![The completed drop-forged flathead screwdriver with its knurled handle, held over a desk](./screwdriver-forged-complete.jpg)

A screwdriver forged from steel bar stock. The tip was forged to shape, then
ground to its final profile on the belt grinder. The handle was finished on the
lathe, where we knurled it for grip.

![The forging station in the shop, with a hydraulic press beside an anvil](./screwdriver-forge-press.jpg)

![A knurling tool rolling a pattern into the steel screwdriver handle on the lathe](./screwdriver-knurling.jpg)

![Jack grinding the forged screwdriver tip on a belt grinder, with sparks coming off the belt](./screwdriver-grinding.jpg)

![The forged screwdriver held up in the shop, with its knurled handle wrapped in a shop rag](./screwdriver-forged-finished.jpg)

## Injection-molded screwdriver

A screwdriver with an injection-molded plastic handle, molded directly around
the steel shaft. Straight out of the mold the handle still carries its flash and
runner, which were trimmed off to leave the finished part.

![The screwdriver straight out of the mold, with plastic flash and the runner still attached to the handle](./molded-as-shot.jpg)

![The finished injection-molded screwdriver with the flash trimmed off the white handle](./molded-finished.jpg)

## Cost estimate for one screwdriver

| | Forged | Injection molded |
|---|--:|--:|
| Materials | $6.00 | $1.00 |
| Estimated hours | 6.0 | 0.5 |
| Labor at $27.74 per hour | $166.44 | $13.87 |
| **Total** | **$172.44** | **$14.87** |

Materials and hours are estimates. Forged: steel rod $2 and aluminum handle bar
$4; forging 1.5 hours, grinding 1.5, lathe and knurling 2, assembly 1. Molded:
shaft $0.75 and plastic $0.25; loading, molding and trimming. The wage is the
[BLS median machinist wage, 2024](https://www.bls.gov/ooh/production/machinists-and-tool-and-die-makers.htm), without shop overhead.

## Efficiency improvement proposal

- **Forged:** use induction heating and a closed-die forging press, so the tip comes out near its final shape and needs little grinding. Turn and knurl handles on a CNC lathe with a bar feeder.
- **Molded:** use an 8-cavity mold with robot-loaded shafts, and gates designed to leave little to trim.

## Mass production: 10,000 screwdrivers

### Forged

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $40,000 | $60,000 |
| Dies | $8,000 | not counted |
| Machine and energy | $15,000 | not counted |
| Labor | excluded | $1,664,400 |
| **Total** | **$63,000** | **$1,724,400** |
| **Time** | **333 hours** | **60,000 hours** |

### Injection molded

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $9,000 | $10,000 |
| Mold | $20,000 | not counted |
| Machine and energy | $833 | not counted |
| Labor | excluded | $138,700 |
| **Total** | **$29,833** | **$148,700** |
| **Time** | **14 hours** | **5,000 hours** |

Die, mold and machine costs are estimates. The automated times assume a
2-minute slowest step for forging and 8 molded parts every 40 seconds. The EMEC
times equal about 29 years (forged) and 2.4 years (molded) for one person. The
mold is the largest automated cost, and it pays off because it is spread over
thousands of parts.

## Lessons learned

### Get into the lab early

As with the clock, starting early paid off. I finished with time to spare, which
let me check my measurements and put together a process and metrology sheet I was
proud of.

**Tip:** leave time at the end for measuring and documentation.

### Forging and grinding take labor

Drop forging and grinding were new processes to me, and the way we did them in
the shop both take a lot of hands-on work.

**Tip:** when designing a part, only call for forging or hand grinding if the
part needs it. Leaving them out can save a lot of cost.
