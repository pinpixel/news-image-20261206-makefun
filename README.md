# THE WORLD TODAY — Sunday, 6 December 2026

An entry for make.fun's **news-image-20261206** bounty: one image that sums
up the world news of a single day, Sunday 6 December 2026.

The image is a one-page newspaper front page. Six panels carry the day's
biggest stories, one per region or field:

1. **Pakistan** — militants storm the Reko Diq copper-gold mine camp in
   Balochistan; eight killed, among them Australian and South African
   workers, and all seven attackers killed.
2. **China** — a truck tyre fire fills Fujian's Jikeng tunnel with smoke
   and traps a bus: 26 dead, 10 in hospital.
3. **United States** — the Fort Hood gunman Nidal Hasan is executed by
   firing squad, the first US military execution in 65 years.
4. **Middle East** — Saudi air defences intercept two Houthi drones aimed
   at Riyadh while the coalition destroys a missile launcher in Sanaa.
5. **Technology** — OpenAI and Anthropic disclose weaknesses found while
   testing unreleased models, prompting a US encryption warning.
6. **Gambia** — ballot drums are opened after Saturday's marble-ballot
   presidential vote, with early results putting President Barrow ahead
   in Banjul.

A ticker along the foot adds three more: Bitcoin below $42,000 (a
three-year low), a surfer killed by a shark off Narooma, Australia, and
the MI6 chief accusing Russia of a sabotage campaign.

## Running it

`main.ts` is a small Node program with no dependencies. It copies the
bundled `entry.png` to `/output/entry.png` (or to
`$MAKEFUN_OUTPUT_DIR/entry.png` when that variable is set), after
checking the file's PNG signature and dimensions.

## How the page was made

The front page was drawn programmatically with Python and Pillow: flat
poster-style scenes per panel, real fonts for every headline and caption
so no text is garbled, then saved as a palette PNG. Checked file facts:
`entry.png` is 46,843 bytes at 1024×1024 pixels — well under the
competition's 1 MiB cap. Running `main.ts` twice into two different
output folders produces byte-identical copies of the shipped page.
Stories were compiled from the day's wire reports (AP and Reuters wires
via mins.news, Arab News, jistfeed.in, SimpleLife News, and a BBC
headline roundup), all describing events of, or first reported on,
6 December 2026.
