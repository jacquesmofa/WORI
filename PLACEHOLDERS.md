# PLACEHOLDERS: WORI (wadikajaorganization.org)

Nothing below is shown as a placeholder on the site. Unconfirmed items are left out. Ask the client; do not invent.

## To confirm
- **Founding year**: the old site said "Since 2008"; the 2020–2022 report says WORI was "founded in 2020" and also mentions a "4th anniversary". No year is shown until confirmed.
- **Current board**: the site shows the board and team from the 2020–2022 report. The old site also listed Stephen Watt, Shams Erfan, Adam Ahmed and Hamdan Mohamat Youssouif (photos exist): add them if they are current members.
- **Office hours**: removed (the old ones were not confirmed). Add real hours to `data.json` and the Contact page if wanted.
- **Newer figures**: only 2020–2022 numbers are shown. Send the 2023–2025 report to add them.
- **Social links**: Facebook, X, YouTube, TikTok kept from the old site; Instagram (`ordera1643`) and the Executive Director's personal LinkedIn were dropped.
- **Events**: no dated upcoming events are shown (the old ones were invented). Send real dates to add an events list.

## Translations
- Amharic, Tigrinya, Afaan Oromoo and Hausa were already incomplete: some program texts still show in English on those pages. A native speaker should complete `src/content/i18n/am|ti|om|ha.json` (key `pages.services`).
- The new texts (section `w`) were written for all 12 languages by the studio; a native-speaker check is recommended, especially Tigrinya, Oromo and Hausa.

## Publishing
- FTP to Network Solutions fails (connection refused on 184.107.91.1:21). The new site is on GitHub (`main`) but not live until this is fixed.
