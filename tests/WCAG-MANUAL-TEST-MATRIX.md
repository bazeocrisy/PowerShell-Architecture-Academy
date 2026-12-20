# WCAG 2.2 Level AA manual release matrix

Target: W3C WCAG 2.2 Level AA, not a certification. Normative reference: https://www.w3.org/TR/WCAG22/; methodology: https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/. Automated tests are only one part of evaluation.

## Representative states to test on every release

| Scope | Required states | Human journey |
|---|---|---|
| Main hub | desktop/mobile, skip links, path cards, study plan, accessibility statement | Keyboard from first link through each academy, find accessibility help, navigate back; repeat with assistive technology. |
| Microsoft Update Academy | module list, every lesson template, visuals/code, inline knowledge checks, assessment/capstone, certificate and reset/export | Select a module, learn, answer correctly and incorrectly, review feedback, resume, pass assessment, access certificate. |
| PowerShell Academy | module/lesson/exam list, instructional code, dynamic answer/task feedback, completion/certificate, progress | Learn from commands, perform practice, receive results, revisit a module, complete exam and find printable certificate. |
| Practical Engineering Lab | track navigation, scenario, code editor/input, diagnostics, quiz/exam feedback, library, starter ZIP links | Use keyboard to read/fill/run simulated exercises, recover from errors, find a script/lab, complete case review and exam. |
| Patch Intelligence | briefing, dashboard/chart/table, products, filters/search/empty state, sources, archive, learning panel/notebook, export | Review chronology and product updates, narrow results, inspect source details, compare builds, record/reopen learning notes; verify update-status announcements. |
| Baze Learning Lab directory | homepage, mobile menu, filters/search/empty state, parent information | Find the Academy by name and category, use keyboard search and clear, open the card, return, read parent information. |

## Cross-workspace checks (record page, state, device, result, criterion, evidence)

| WCAG 2.2 A/AA criterion group | Manual procedure and expected outcome |
|---|---|
| 1.1.1 Non-text content; 1.2.1–1.2.5 media | Meaning-bearing diagrams, icons, charts and visuals have equivalent descriptions; decorative content excluded; any prerecorded or live media has required accessible alternatives/captions. If no media, record N/A after inventory. |
| 1.3.1–1.3.5 information relationships, meaningful sequence, sensory characteristics, orientation, input purpose | Inspect accessibility tree, headings, land­marks, table header associations, list and input relationships; content in logical reading order without relying on color/position; no orientation lock; identify supported personal-data input purpose when relevant. |
| 1.4.1–1.4.5, 1.4.10–1.4.13 | Check non-color cues, 4.5:1 normal/3:1 large text, 3:1 required control boundaries/state indicators; no uncontrolled sound; 200% text resize and 320 CSS-pixel width reflow except genuine two-dimensional content; 1.5 line height/.12em letter spacing/.16em word spacing/2em after paragraphs; dismissible, hoverable, persistent hover/focus overlays; no essential images of text. Inspect gradient, transparency, interactive and forced-color states manually. |
| 2.1.1, 2.1.2, 2.1.4 | Use Tab, Shift+Tab, Enter, Space, arrow keys as appropriate for native controls; all functions operate without pointer; no keyboard trap; character shortcuts resettable/disableable or active only on relevant focus. |
| 2.2.1, 2.2.2, 2.3.1 | No unjustified time limits, motion or flashing; timed assessments adjustable where required; pause/stop/hide motion and auto-updating content as applicable. |
| 2.4.1–2.4.7, 2.4.11 | First Tab reveals skip link; activation moves focus; page title and headings clear; focus progression logical; link names convey purpose; content locatable via consistent navigation/alternate method where applicable; every interactive focus indicator visible and not fully hidden by sticky elements. |
| 2.5.1–2.5.4, 2.5.7, 2.5.8 | Single-pointer alternatives to path/multipoint gestures and dragging; pointer cancellation; visible label contained in accessible name; alternative to device motion; min 24x24 CSS px or valid spacing/inline exception. |
| 3.1.1, 3.1.2, 3.2.1–3.2.4, 3.2.6 | Document and applicable passages declare correct language; focus/input does not unexpectedly navigate or submit; controls and help remain predictable and consistent. |
| 3.3.1–3.3.4, 3.3.7, 3.3.8 | Explain required input, identify errors and provide repair suggestions; for destructive progress reset or important submissions provide review/confirmation and/or recovery; no unnecessary re-entry; accessible authentication if present. |
| 4.1.2, 4.1.3 | Controls expose name, role, value/state; screen reader announces correct/incorrect answer, scoring, loading, filtering and save/validation messages without unexpected focus shifts; custom dialogs use focus management. |

## Required real-device/manual verification before any conformance claim

- Full journeys with NVDA+Firefox/Chrome (Windows), Narrator+Edge (Windows), VoiceOver+Safari (macOS/iOS), and TalkBack+Chrome (Android); also keyboard-only and switch/voice navigation as available.
- 200% browser text settings (not solely CSS simulation), actual 400% zoom at 1280 width, physical phone/tablet landscape and portrait, touch target spacing and focus under sticky chrome.
- Human review of teaching visuals, diagram equivalence and all content templates (not merely axe findings). Validate live names, announcements, keyboard error recovery, reset and score behavior. Recheck user-generated/exported documents, certificate print/PDF accessibility, and downloaded resources where within scope.
- Confirm real users with disabilities can complete end-to-end educational journeys. Run production smoke tests after deployment with the published assets. Continue to track reported issues and fix regressions.
- If not performed, record explicitly as unverified, not passed. External Microsoft documentation/sites are outside author control and should be identified as such; linked external assets are not certified by this audit. Automated checks, local Chromium, static source inspection, emulated forced colors, simulated text resize, and representative browser interactions are evidence of improvement, not proof of every A/AA criterion or complete-process conformance.
