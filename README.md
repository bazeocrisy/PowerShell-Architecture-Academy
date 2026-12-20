# PowerShell & Windows Architecture Academy

An original independent personal study course for endpoint administrators. Five progressive phases cover PowerShell fundamentals, Windows internals, application packaging, reliable scripting and Intune. Each module teaches concepts before simulated practice and knowledge checks. Microsoft Learn references open in a separate tab.

**Start:** open the learning hub at `index.html` in a browser, then choose a path. The original 50-module PowerShell course is at `course.html`; existing lesson and certificate hash bookmarks redirect to the same course. No sign-in, backend, or credentials are needed.

- Every section requires completing its simulated lab tasks and answering all section questions correctly.
- Module assessments require at least 80% plus completed sections; retry and learn from explanations.
- All 50 completed modules unlock a printable personal learning certificate. This is not a Microsoft credential or proof of real-world proficiency.
- All progress lives in the browser's local storage. It does not sync between browsers/devices.
- The simulated terminal matches exact curated lesson commands and returns fictional evidence; it does not interpret or execute PowerShell. Optional practice is intended only for your own authorized disposable Windows VM. No employer data or production tenant is included.

## Content maintenance and tests

Edit the numbered `content/*.json` files, then run `node tests/validate.cjs` to validate and build the five phase bundles referenced by the site. Run `node tests/logic.cjs` to exercise the production application handlers using an offline DOM adapter. The `tests/student.cjs` browser regression requires Playwright and its Chromium browser (or set CHROMIUM_PATH). See the audit for executed and unexecuted tests.

The course paraphrases and explains public Microsoft documentation in original language. References are linked in each section. Microsoft product names are used descriptively; this site is not affiliated with Microsoft.

## Practical Engineering Labs

Open [the practical workspace](practical/index.html) after or during the textbook course. It contains separate personal VM/tool guides, coding exercises, application packaging projects, troubleshooting cases and independently scored assessment case files. The original 50 module JSON files, generated phase bundles and original progress engine are unchanged.

Optional [starter library](practical/scripts/README.md) contains a deliberately fictional, temp-folder-only application marker exercise and Pester examples. It does not install real applications, change registry/services or contact Intune. Review the safety instructions before any local execution on a disposable personal Windows VM.

Rebuild practical data: `node practical/tests/validate.cjs`. Run functional checks: `node practical/tests/logic.cjs`. Review the [practical release audit](practical/AUDIT.md) for scope and limitations.
