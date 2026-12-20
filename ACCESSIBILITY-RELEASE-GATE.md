# Accessibility release gate — WCAG 2.2 AA target

## Purpose
Treat accessibility as a release requirement across the learning hub, both textbook courses, the practical lab and Patch Intelligence; apply it to the Baze Learning Lab entry directory as well. The standard is [WCAG 2.2](https://www.w3.org/TR/WCAG22/). The evaluation approach follows [W3C conformance evaluation guidance](https://www.w3.org/WAI/test-evaluate/conformance/). This gate is not an assertion that a scanner guarantees WCAG conformance.

## For future changes
1. Identify affected pages, routes, interaction states and complete user processes. Include empty, error, denied, saved, completed and reset states when applicable.
2. Review heading structure, landmarks, labels, accessible names, alt/long descriptions, data table headers, form grouping, inline code and links. Preserve teaching and keyboard operation.
3. Test WCAG A/AA automated rules on real rendered pages with axe-core, including responsive widths, all distinct interaction states and representative content within each reusable template. Investigate incomplete/manual-review results.
4. Perform human checks: keyboard-only navigation and focus (no traps, no obscured focus), screen-reader reading and live feedback, contrast including gradients and control boundaries, 200% text enlargement, 320 CSS pixel reflow, text spacing, target-size exceptions and forced colors. Test pointer alternatives and reduced motion if relevant. Use the platform's accessible name/role/value inspection as a supplement, not a substitute for screen-reader use.
5. Test a complete lesson, quiz, practical task, assessment, progress save, certificate, and patch search/filter flow end to end. Review print/download output separately, including PDF/UA where appropriate.
6. Regression test course content, assessment scoring, saved progress, and patch-refresh functionality. Never replace live Microsoft source data with test fixtures or change daily automation as part of an accessibility fix.
7. Document results, exceptions, known limitations and untested combinations; resolve confirmed blocking defects before deploying. Only claim conformance if the evidence supports all applicable A and AA success criteria across the full claimed scope.
8. Publish only after independent review and candidate regression, then verify public assets and primary routes. Update the accessibility statement to match actual evidence.
