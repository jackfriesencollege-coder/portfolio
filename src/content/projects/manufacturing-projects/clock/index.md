---
title: 'Clock Project'
blurb: 'A desk clock made on the mill, lathe and laser cutter.'
date: 2026-12-01
tags: ['Mill', 'Lathe', 'Laser cutter']
role: 'MECH 200'
timeframe: 'Fall 2026'
---

![The finished clock: a clear laser-cut acrylic face with the clock movement, standing in a slot in the aluminum base between a brass and a steel holder](./clock-assembled.jpg)

## The build

A three-part desk clock, with each part made on a different machine. The
aluminum base was machined on the mill, the pen and pencil holders were turned
on the lathe, and the clear acrylic face was cut on the laser cutter.

The holders sit in bores at either end of the base, and the face stands in a
slot milled between them.

![The milled aluminum base with the turned brass and steel pen and pencil holders in place](./clock-base-holders.jpg)

![The underside of the base, showing the ends of both holders and the slot that holds the face](./clock-base-underside.jpg)

## Cost estimate for one clock

| Material or part | Cost | Source |
|---|--:|---|
| Aluminum base, 3/8 × 2 in bar, 8 in | $9.00 | [McMaster 8975K59](https://www.mcmaster.com/8975K59/), $13.50/ft |
| 360 brass rod, 3/4 in dia, 3 in | $10.99 | [McMaster 8953K95](https://www.mcmaster.com/8953K95/), $43.94/ft |
| 12L14 steel rod, 3/4 in dia, 3 in | $3.37 | [McMaster 90075K192](https://www.mcmaster.com/90075K192/), $13.47/ft |
| Cast acrylic, 1/8 in, 6 × 6 in | $4.27 | [McMaster 8560K275](https://www.mcmaster.com/8560K275/), $8.54 per 6 × 12 in |
| Movement and hands | $6.00 | [Etsy 10-pack](https://www.etsy.com/listing/566200661) (McMaster does not sell these) |
| **Materials** | **$33.63** | |

Cost is the share of each bar or sheet that one clock uses. Cut sizes are approximate.

| Operation (trained machinist) | Hours |
|---|--:|
| Mill the base | 1.0 |
| Turn the brass holder | 1.0 |
| Turn the steel holder | 1.0 |
| Finish both holders | 1.0 |
| Finish the base | 2.0 |
| Acrylic face | 1.5 |
| **Total** | **7.5** |

Labor is 7.5 hours at $27.74 per hour ([BLS median machinist wage, 2024](https://www.bls.gov/ooh/production/machinists-and-tool-and-die-makers.htm)), or $208.05.
**One clock costs about $242.** This counts wages only, not shop overhead.

## Efficiency improvement proposal

- CNC mill the bases with a fixture holding several blanks, so one setup makes several parts.
- Turn the holders on a CNC lathe with a bar feeder.
- Nest many faces on one acrylic sheet on the laser cutter.
- Replace hand sanding, the longest step, with vibratory finishing and batch bead blasting.

## Mass production: 10,000 clocks

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $215,800 | $336,300 |
| Machine and energy | $40,000 | not counted |
| Finishing media | $5,000 | not counted |
| Fixtures and programming | $10,000 | not counted |
| Labor | excluded | $2,080,500 |
| **Total** | **$270,800** | **$2,416,800** |
| **Per clock** | **$27** | **$242** |
| **Time** | **667 hours** | **75,000 hours** |

Automated materials use McMaster's long-bar and full-sheet prices. Machine,
media and fixture costs are assumptions, based on 8 minutes of machine time per
clock at $30 per hour and a 4-minute slowest step. That is about 28 days of
nonstop running, against about 36 years for one person using EMEC processes.
Automation removes most of the cost because labor dominates the hand-built clock.

## Lessons learned

### Finish early, and leave time to check

I set aside 2–5 hours a week, had my machined parts done before week 7 and the
clock finished by week 9. That left time to measure it in the metrology lab,
where I found one drilled hole was too shallow. I put the part back in the lathe,
drilled 0.003 in deeper and brought it into spec.

**Tip:** set your own deadline weeks ahead of the real one, so there is time to
inspect and fix.

### Design for the machine that will make it

Before this class I had only manufactured with a 3D printer, which puts very few
limits on a design. The mill and lathe showed me what is actually possible.

**Tip:** in SOLIDWORKS, model machined parts the way they are made. Start with a
block of stock and remove material.

### Surface finish costs time

Finishing took longer than anything else. I spent hours sanding out grooves,
scratches and pits and working the chamfer before bead blasting.

**Tip:** only call for a fine finish when the part needs it to work, such as for
sealing. On this clock the finishes were cosmetic.
