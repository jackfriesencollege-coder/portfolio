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

A screwdriver forged from steel bar stock. The tip was forged to shape, ground
to its final profile on the belt grinder and heat treated. The handle was faced
and CNC machined, then knurled for grip.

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

| Material | Cost | Source |
|---|--:|---|
| Forged: A2 tool steel rod, 5/16 in dia, 6 in | $3.67 | [McMaster 8888K411](https://www.mcmaster.com/8888K411/), $7.34/ft |
| Forged: 6061 aluminum rod, 1 in dia, 5 in | $4.97 | [McMaster 8974K13](https://www.mcmaster.com/8974K13/), $11.93/ft |
| Molded: Black steel driver shaft, 1/4 in | $2.44 | [McMaster 6972A24](https://www.mcmaster.com/6972A24/) (closest match, hex tip) |
| Molded: HDPE pellets, 0.15 lb | $2.91 | [McMaster 7202N14](https://www.mcmaster.com/7202N14/), $96.85 per 5 lb |

Cost is the share of each bar or pail that one part uses. Sizes, grades and
plastic weight are approximate.

| Forged driver operation | Hours |
|---|--:|
| Facing and CNC work | 1.0 |
| Knurling | 0.5 |
| Forging | 0.5 |
| Grinding | 1.0 |
| Heat treatment | 0.5 |
| **Total** | **3.5** |

The molded driver needs only the 10 minutes the injection molder takes to heat
between parts.

| | Forged | Injection molded |
|---|--:|--:|
| Materials | $8.64 | $5.35 |
| Hours | 3.5 | 0.17 |
| Labor at $27.74 per hour | $97.09 | $4.62 |
| **Total** | **$105.73** | **$9.97** |

The wage is the [BLS median machinist wage, 2024](https://www.bls.gov/ooh/production/machinists-and-tool-and-die-makers.htm), without shop overhead.

## Efficiency improvement proposal

- **Forged:** use induction heating and a closed-die forging press, so the tip comes out near its final shape and needs little grinding. Turn and knurl handles on a CNC lathe with a bar feeder.
- **Molded:** use an 8-cavity mold with robot-loaded shafts, and gates designed to leave little to trim.

## Mass production: 10,000 screwdrivers

### Forged

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $52,700 | $86,400 |
| Dies | $8,000 | not counted |
| Machine and energy | $15,000 | not counted |
| Labor | excluded | $970,900 |
| **Total** | **$75,700** | **$1,057,300** |
| **Time** | **333 hours** | **35,000 hours** |

### Injection molded

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $31,700 | $53,500 |
| Mold | $20,000 | not counted |
| Machine and energy | $833 | not counted |
| Labor | excluded | $46,233 |
| **Total** | **$52,533** | **$99,733** |
| **Time** | **14 hours** | **1,667 hours** |

Automated materials use McMaster's bulk prices where it offers them. Die, mold
and machine costs are assumptions, with a 2-minute slowest step for forging and
8 molded parts every 40 seconds. The EMEC times equal about 17 years (forged) and
0.8 years (molded) for one person. For the molded driver, the bought-in steel
shaft is the largest material cost, so buying shafts in volume is the next saving
to chase.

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
