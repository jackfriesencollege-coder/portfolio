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

| Material or part | Cost | Basis |
|---|--:|---|
| Aluminum base, 3/8 × 2 in, about 8 in | $5.00 | [Bar price](https://speedymetals.com/p-2267-38-x-2-6061-t6511-aluminum-extruded.aspx), assumed length |
| Brass holder stock | $4.00 | Assumed |
| Steel holder stock | $1.50 | Assumed |
| Acrylic face | $3.00 | Assumed |
| Movement and hands | $6.00 | [10-pack price](https://www.etsy.com/listing/566200661) |
| **Materials** | **$19.50** | |

| Operation | Estimated hours |
|---|--:|
| Mill (base) | 3.0 |
| Lathe (holders) | 3.0 |
| Laser cutter (face) | 0.5 |
| Sanding, chamfer and bead blast | 6.0 |
| Assembly | 0.25 |
| **Total** | **12.75** |

Labor is 12.75 hours at $27.74 per hour ([BLS median machinist wage, 2024](https://www.bls.gov/ooh/production/machinists-and-tool-and-die-makers.htm)), or $353.69.
**One clock costs about $373.** This counts wages only, not shop overhead.

## Efficiency improvement proposal

- CNC mill the bases with a fixture holding several blanks, so one setup makes several parts.
- Turn the holders on a CNC lathe with a bar feeder.
- Nest many faces on one acrylic sheet on the laser cutter.
- Replace hand sanding, the longest step, with vibratory finishing and batch bead blasting.

## Mass production: 10,000 clocks

| | Automated (no labor) | EMEC processes |
|---|--:|--:|
| Materials | $125,000 | $195,000 |
| Machine and energy | $40,000 | not counted |
| Finishing media | $5,000 | not counted |
| Fixtures and programming | $10,000 | not counted |
| Labor | excluded | $3,536,850 |
| **Total** | **$180,000** | **$3,731,850** |
| **Per clock** | **$18** | **$373** |
| **Time** | **667 hours** | **127,500 hours** |

Assumptions for the automated line: materials at $12.50 per clock in volume, 8
minutes of machine time per clock at $30 per hour, and a 4-minute slowest step.
That is about 28 days of nonstop running, against about 61 years for one person
using EMEC processes. Automation removes almost all of the cost because labor
dominates the hand-built clock.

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
