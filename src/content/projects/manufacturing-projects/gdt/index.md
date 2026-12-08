---
title: 'GD&T Drawing'
blurb: 'Geometric dimensioning and tolerancing of a micrometer stand block, to ASME Y14.5-2018.'
date: 2026-12-01
tags: ['GD&T', 'ASME Y14.5']
role: 'MECH 200'
timeframe: 'Fall 2026'
---

## Drawing

[![GD&T drawing of the micrometer stand block, with top, front and side views and feature control frames](./micrometer-stand-gdt.png)](/drawings/micrometer-stand-block-gdt.pdf)

[Open the drawing as a PDF](/drawings/micrometer-stand-block-gdt.pdf)

## Functional requirements and controls

The block has to sit steady on the bench and hold a micrometer at 45° with its
jaw. Each requirement drives a control.

1. **Sit without rocking.** Bottom face: flatness 0.001 (datum A).
2. **Seat the jaw squarely.** Jaw slot side face: perpendicularity 0.0005 to A
   (datum B). Out of square, the jaw binds or rocks.
3. **Let the jaw fit without binding.** Opposite side of the jaw slot:
   parallelism 0.0005 to B.
4. **Support the jaw evenly.** Jaw slot floor: parallelism 0.001 to A.
5. **Hold the micrometer at 45°.** Both angled slot faces: angularity 0.0025 to
   A and B. Off angle, the micrometer binds or sits loose.
6. **Line up the lead screw with the jaw.** 3/8-16 tapped hole: position ⌀0.005
   to A, B and C.
7. **Give a reliable face to measure from.** Back face: perpendicularity 0.001
   to A and B (datum C).

The top face, front face and both 45° chamfers locate nothing, so they keep
ordinary plus and minus size tolerances.

## Datum selection

- **A, bottom face (primary).** The stand rests on it, so everything is located
  from the surface it actually sits on. Machined first, it seats the block on
  parallels for later operations and sits directly on a surface plate for
  inspection.
- **B, jaw slot side face (secondary).** It sets how the jaw and micrometer meet
  the block. It gives a face to indicate from when aligning the part, in
  machining and in measurement.
- **C, back face (tertiary).** Critical dimensions are measured from it. It fixes
  the last direction and works as a stop when fixturing.

## Surface finish

The title block calls for an as-machined finish.

## References

1. Make It From Metal, "Micrometer Stand," engineering drawing package, Dwg.
   Nos. 001–005, 2018.
   [Online](https://makeitfrommetal.com/wp-content/uploads/2018/10/MICROMETER-STAND.pdf)
2. *Dimensioning and Tolerancing*, ASME Y14.5-2018. New York: American Society
   of Mechanical Engineers, 2019.
