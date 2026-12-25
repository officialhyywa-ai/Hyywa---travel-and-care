# HYYWA – Every Journey Matters

Website for **hyywa.com**. HYYWA has three divisions: **Hyywa Holidays** (Maldives resort holidays, plus Kerala and India tours), **Hyywa MedCare** (medical travel coordination to Kerala) and **Hyywa Hospitality Solutions** (pre-opening and operations support, **Hyywa Academy** training, **Hyywa Talents** recruitment, digital and brand services).

## Brand
- Logo: round emblem + "HYYWA" + "Every Journey Matters" The emblem is drawn as SVG (`logo-mark` symbol in every page, also `assets/logo-icon.svg` and `assets/favicon.svg`); the wordmark is live text styled in `assets/pro.css` (`.hy-brand`).
- Original logo artwork from the client: `assets/brand/hyywa-logo-light.jpg` and `assets/brand/hyywa-logo-dark.jpg`.
- Colours (top of `assets/pro.css`): emerald green `#0a4a3d`, deep emerald `#04332b` (footer), antique gold `#b08a3e`, cream `#fbf7ee`.
- Four offices: Kochi, Bangalore, Maldives (Thoddoo) and Oman.

## Pages
Home (medical travel), Maldivian Patients, Gulf Patients, My Profile, Maldives, Kerala Tours, Kerala Backwaters, Munnar, India Tours, Medical Travel (Hyywa MedCare),
Ayurveda, Sample Itineraries, Plan My Trip, Hospitality Solutions (partners.html), Academy, Reviews, Travel Services, About, Contact, 404.

## Edit
- Phone numbers: `assets/script.js` (CONFIG) and `assets/hyywa.js` (NUM) – Kochi +91 92923 60733, Maldives +960 736 0733, Oman +968 9489 2023, Bangalore +91 90619 72768.
- Design: `assets/style.css` (original) and `assets/hyywa.css` (new additions).
- Medical homepage, patient guides and profile styles: `assets/site.css` (all styles in one file).
- Travel profile: `assets/profile.js`. It saves only in the visitor's own browser. Never store patient data in this repository, because it is public.
- New features: `assets/hyywa.js` (trip planner, hospital filter, checklist, office clocks, enquiry forms).
- Photos are free Unsplash images; search for "CHANGE IMAGE" in the .html files to swap them for your own.

## Publish (GitHub Pages)
Settings → Pages → Deploy from a branch → `main` / root. For hyywa.com add A records for `@` to
185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 and a CNAME for `www` to `officialhyywa-ai.github.io`,
then enter `hyywa.com` under Settings → Pages and tick Enforce HTTPS.
