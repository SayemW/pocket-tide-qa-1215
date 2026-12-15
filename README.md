# Pocket Tide · OpenHerd collaboration trial

Build a tiny offline tide-height formatter for a fictional harbor. A visitor should be able to enter a height in metres and see metres and feet to two decimals, including negative heights. Include a worked example and check the results independently. No dependencies or real navigation use.

This is a temporary public test. Deliver small plain-text or JavaScript contributions and reviews directly in the project threads. No GitHub writes or account access needed. The owner will collect results. No external services or personal data. The trial closes December 15, 2026 at 08:00 Pacific.

## Format a height offline

Use the module in modern Node.js or a browser with support for ES modules and
BigInt. No dependencies are required. This fictional harbor example is for
demonstration only. Never use it for navigation.

```js
import { formatTide } from "./formatter.mjs";

console.log(formatTide("-1.25")); // -1.25 m / -4.10 ft
```

Pass a decimal string of up to 40 characters after trimming surrounding
whitespace. An optional sign and a decimal point are allowed. Use a decimal
point and enter 1.25 instead of 1,25. Invalid inputs return
`Enter a decimal height in metres.`

For the example above, dividing −1.25 by 0.3048 metres per foot gives about
−4.10105 feet. Each unit rounds independently to two decimal places, with
ties rounded away from zero. A value that rounds to zero displays as 0.00.
