# PT 14-Month Net & IRS

A local, offline-first Portuguese salary and tax simulator for iPhone, iPad, Android, and desktop browsers. Calculates Mainland Portugal (Continente) 14-month net take-home pay, 11% Segurança Social, 2025–2026 progressive CIRS brackets (Art. 68.º), Subsídio de Alimentação tax-free limits (€6.00/day cash · €10.20/day meal card over 11 working months), Duodécimos (50% / 100%), and 2025 IRS Jovem (≤ 35 years, Art. 12.º-B CIRS, 55× IAS cap).

> **Region scope:** Mainland Portugal (Continente), 2025–2026 tax rules (`data-region="PT"`). Simulation reference only — not formal tax, payroll, or legal advice.

## Features

- **14-Month & Duodécimos:** Compare standard 14 payments (12 months + Subsídio de Férias + Subsídio de Natal) against 50% or 100% Duodécimos with exact euro-cent conservation.
- **Subsídio de Alimentação:** Handles 11 working months/year and automatically taxes excess above €10.20/day (meal card) or €6.00/day (cash) for both 11% SS and IRS.
- **2025 IRS Jovem (Art. 12.º-B CIRS):** Toggle benefit years 1–10 (100% / 75% / 50% / 25% up to 55× IAS = €28,737.50) with mandatory *englobamento* rate calculation and instant annual savings comparison, while reminding that 11% Segurança Social still applies.
- **100% Local & Printable:** Zero tracking of salary inputs, shareable anonymous `#fragment` link, UTF-8 CSV export, and clean A4 print/PDF output.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/pt-irs-netto/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it. Both modes work offline using their last complete cached copy.

With the page focused, use Ctrl+S, ⌘S or **? → Download offline HTML** to save a standalone single-file copy. Language selection is inside **?** (`pt` and `en` during Beta; unsupported primary languages fall back to `en`).

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
