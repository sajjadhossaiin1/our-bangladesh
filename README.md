# Our Bangladesh — আমাদের বাংলাদেশ

A free information website about Bangladesh for **ourbangladesh.cv**, built for Sajjad.
Static site (HTML/CSS/JS, no build step), ready for GitHub Pages.

## What's inside

- **Bangla + English** language toggle for the whole UI and content.
- **Interactive map** (Leaflet + OpenStreetMap): বিভাগ / জেলা / উপজেলা tabs, zoom,
  search any division, district or upazila and fly to it.
  - Embedded offline data: 8 divisions, all 64 districts, and a fallback set of upazilas.
  - When online, the full open Bangladesh geo dataset (about 495 upazilas, with
    coordinates and Bangla names) loads from
    `https://imtiazcyou.github.io/bangladesh-geo-api/api/v1/`.
- **Sections:** History timeline, Geography & national symbols, 64 Districts,
  Culture, Tourism, Famous People (short factual biographies, Bangla + English), Q&A.
- **Q&A:** instant local search over site data, plus AI answers via the free
  Pollinations text API (`text.pollinations.ai`, model `openai-fast`, fallback
  `openai`), instructed to answer only about Bangladesh in the selected language.
  Friendly error + retry if the API is unavailable; no fake answers.
- No login, no premium, no payment.
- Mobile responsive with hamburger navigation.

## Images — real photos only, from trusted sources

No AI-generated images are used anywhere in this site. Every photo is a real
photograph collected from a trusted source: **Wikimedia Commons** (the media
library behind Wikipedia), loaded via
`commons.wikimedia.org/wiki/Special:FilePath/<file>?width=...`, each verified
to return HTTP 200 with an image content type, with a graceful CSS/onerror
fallback if a photo fails to load. No random blogs, no unverified URLs.

Photo credits (all Wikimedia Commons; file page:
`https://commons.wikimedia.org/wiki/File:<file name>`):

- Hero / Ratargul: `Ratargul Swamp Forest Boat River Bangladesh.jpg` — TausifAlHossain, CC BY-SA 4.0
- Famous People card + Khaleda Zia portrait (Sajjad's choice):
  `Khaleda Zia former Prime Minister of Bangladesh cropped.jpg` — Foreign and Commonwealth Office, OGL v1.0
- History card / Victory Day: `National Martyrs’ Memorial 08.jpg` — Azim Khan Ronnie, CC BY-SA 4.0
- Geography card / Sreemangal: `Sreemangal_tea_garden_2017-08-20.jpg` — Mar11, CC BY-SA 4.0
- Districts card / Capital fact: `Drone_view_from_Kamal_Atatürk_Avenue.jpg` — Sifat777, CC BY-SA 4.0
- Culture card / Pohela Boishakh: `Mangal_Shobhajatra_in_Dhaka.jpg` — Abidhasan00, CC BY-SA 4.0
- Tourism card / Cox's Bazar: `A_dusk_at_Cox's_Bazar_sea_beach.jpg` — Syedhasibulhasan, CC BY-SA 4.0
- Q&A card: `Curzon Hall, Dhaka University 06.jpg` — Tarunsamanta, CC BY-SA 4.0
- Sundarbans: `Save_the_sundarbans_20.jpg` — Shihabur Rahman, CC BY-SA 4.0
- Saint Martin's Island: `Saint_Martins_Island_with_boats_in_foreground.jpg` — Crysis Rubel, CC BY 2.0
- Sajek Valley: `Sajek_Valley_2_(cropped).jpg` — Biplobkgc, CC BY-SA 3.0
- Bandarban (Buddha Dhatu Jadi): `Buddha_Dhatu_Jadi_06.jpg` — Azimronnie, CC BY-SA 4.0
- Sixty Dome Mosque: `Sixty_Dome_Mosque,Bagerhat.jpg` — মোয়ায মাহমুদ, CC BY-SA 4.0
- Paharpur: `Paharpur_Buddhist_Bihar.jpg` — Abdulmominbd, CC BY-SA 4.0
- Ahsan Manzil: `Ahsan_Manzil-Front_View.jpg` — Mahbub Hossain Shaheed, CC BY-SA 4.0
- Kuakata: `Sunset!_Their_best_moment_together.jpg` — S.H. Tanim, CC BY 2.0
- Tanguar Haor: `Tanguar_Haor_1.jpg` — Abdul Momin, CC BY-SA 4.0
- Eid & Puja: `Durga_Puja_2013_at_Ramakrishna_Mission_in_Dhaka_005.jpg` — Pratyya Ghosh, CC BY-SA 3.0
- Food (pitha): `Pitha_for_Wedding-_Pakan,_Patishapta,_Bharandash.jpg` — Mohammed Tawsif Salam, CC BY-SA 3.0
- Clothing (jamdani): `জামদানি_শাড়ি.jpg` — Salim_Khandoker, CC0
- Music (baul): `Ektara_player.jpg` — Md. Saiful Aziz Shamseer / StefanWesthoff, CC BY-SA 3.0
- Rickshaw art: `Cycle_Rickshaws_-_High_Court_Street_-_Dhaka_2015-05-31_2094.JPG` — Biswarup Ganguly, CC BY 3.0
- Sports: `Sher-e-Bangla_National_Cricket_Stadium,_Dhaka.jpg` — Iqbal Mahmud Nayan, CC BY 4.0
- Hospitality (tea stall): `Tea stall in Bangladesh.JPG` — Ireen Sultana, GFDL
- Sheikh Mujibur Rahman: `Official_Portrait_of_Bangabandhu_Sheikh_Mujibur_Rahman.jpg` — Press Information Department, public domain
- Ziaur Rahman: `Bangladeshi_president_Ziaur_Rahman,_Bir_Uttom.jpg` — kbsBD, CC0
- Rabindranath Tagore: `1926_Rabindrath_Tagore.jpg` — Georges Chevalier, CC BY 4.0
- Kazi Nazrul Islam: `Nazrul.jpg` — unknown photographer, public domain
- Begum Rokeya: `Begum_Rokeya.jpg` — unknown author, public domain
- Zainul Abedin: `Zainul-Abedin-Life-in-Pakistan-1950s-photograph-Digital-image-courtesy-of-Mainul_(cropped).png` — Mainul Abedin, public domain
- Jahanara Imam: `Jahanara_Imam_1993.jpg` — Mufti Munir, CC BY 3.0
- Muhammad Yunus: `Muhammad Yunus - World Economic Forum Annual Meeting 2012.jpg` — World Economic Forum, CC BY-SA 2.0
- Fazle Hasan Abed: `Fazle Hasan Abed at Bangabhaban 2019-08-20 (PID-0037351) (cropped).jpg` — Press Information Department, public domain
- Humayun Ahmed: `Humayun_Ahmed_13Nov2010.jpg` — Faizul Latif Chowdhury, CC BY 3.0
- Sheikh Hasina: `Sheikh Hasina - 2009.jpg` — Official White House Photo by Lawrence Jackson, public domain
- A. K. Fazlul Huq: `A_k_fazlul_hoque.jpg` — unknown author, public domain
- Shamsur Rahman: no free real portrait was found on Wikimedia Commons, so his
  card uses an initials avatar (design element, never an AI image).
- Rivers (Padma): `Padma_River,_Bangladesh.jpg` — Ashikul Islam Anik, CC BY 4.0
- National fruit (jackfruit): `The_jackfruit_is_holding_on_to_the_tree.jpg` — Tushar Hossain, CC BY-SA 4.0
- National flower (shapla): `South_Vietnam's_Water_Lily.JPG` — Nguyễn Tấn Phát, CC BY-SA 3.0
- National animal (Bengal tiger): `Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg` — Tisha Mukherjee, CC BY-SA 4.0
- National bird (doyel): `Oriental_magpie-robin_(Copsychus_saularis_ceylonensis)_male.jpg` — Charles J. Sharp, CC BY-SA 4.0
- National fish (ilish): `Hilsa_Fish_in_Dhaka-9_(cropped).jpg` — DelwarHossain, CC BY 4.0
- National tree (mango): `Mangos_-_single_and_halved.jpg` — Ivar Leidus, CC BY-SA 4.0
- History, Mughal era (Lalbagh Fort): `লাল_কেল্লার_মায়া.jpg` — Farha Fawzia Atashi, CC BY-SA 4.0
- History, Language Movement: `Shaheed_Minar,_Dhaka,_Bangladesh.jpg` — Subarashitours, CC BY-SA 4.0
- History, Constitution (Jatiya Sangsad): `National_Assembly_of_Bangladesh_(10).jpg` — Saiful Aopu & Nahid Sultan, CC BY-SA 3.0

## Files

- `index.html` — page structure
- `style.css` — design (white, deep green `#006a4e`, red `#f42a41` flag accents)
- `app.js` — data, language, map, search and Q&A logic
- `CNAME` — `ourbangladesh.cv` for GitHub Pages custom domain

## Known limits

- Free AI answers (Pollinations) can be slow or briefly unavailable at busy times;
  local answers still work.
- Full upazila list needs internet on first load; offline fallback covers major upazilas.
- Division populations are approximate (2022 census) and labelled as such.

## Upgrade (2027-01-01 evening) — like Wikipedia, only about Bangladesh

Sajjad's direction: the site should be like Wikipedia but only about
Bangladesh, with all information; Wikipedia (Bangla/English) may be used as a
trusted source. Everything real, from trusted sources; no AI images;
Famous People card photo remains Khaleda Zia.

New features:
- **আজকের বাংলাদেশ / Today in Bangladesh** under the hero:
  - Weather for the visitor's own area by IP location (Sajjad: "যে এলাকার
    আইপি দিয়ে ঢুকবে সে এলাকারই যেন ওয়েদারের আপডেট দেয়"): IP location via
    ipapi.co (fallback ipwho.is), weather via **Open-Meteo**
    (api.open-meteo.com, trusted, free, no key; fallback wttr.in). City,
    temperature, condition (BN+EN), humidity, wind, max/min, sunrise/sunset.
    Dhaka fallback if IP lookup fails; friendly message, never fake data.
  - Prayer times for the same IP-detected location via **Aladhan**
    (api.aladhan.com, method 1 = University of Islamic Sciences, Karachi,
    commonly used in Bangladesh; Hanafi school): Fajr, Dhuhr, Asr, Maghrib,
    Isha, next prayer highlighted.
  - Bangladesh public holidays 2027 (government list; moon-dependent
    religious dates marked সম্ভাব্য/approx. — Eid-ul-Fitr ~9 Mar 2027,
    Eid-ul-Adha ~16 May 2027 per Hijri conversion, may shift by a day with
    moon sighting). Upcoming holidays shown from today.
- **District detail:** featured district cards (real Wikimedia photos) plus
  clicking any of the 64 districts shows division, area, population
  (Bangladesh Bureau of Statistics, Population & Housing Census 2022,
  labelled approx./প্রায়), upazila list, and famous places/food notes for
  major districts. District facts sourced from BBS 2022 census figures as
  tabulated on Wikipedia's "Districts of Bangladesh" (CC BY-SA).
- **Famous people expanded 14 → 27** (added Bhashani, Tajuddin Ahmad, Syed
  Nazrul Islam, Mohiuddin Jahangir, Jasimuddin, Sukanta Bhattacharya,
  Satyajit Ray, Ritwik Ghatak, Qudrat-i-Khuda, Jagadish Chandra Bose,
  Satyendra Nath Bose, Fazlur Rahman Khan, Anisuzzaman). Real Wikimedia
  Commons portraits where available (each verified HTTP 200 image/jpeg:
  Maulana_Bhasani_in_Havana,_Cuba.jpg; Tajuddin_Ahmad_in_1970_(cropped).jpg;
  Jasimuddin_Lomax_1951_(2).jpg; Suakanta_Bhattacharya.jpg;
  Satyajit_Ray_in_New_York_(cropped).jpg; Ritwik_Ghatak_2025_stamp_of_India.jpg;
  J.C.Bose.JPG; SatyenBose1925.jpg; Anissuzaman_1_(cropped).jpg); initials
  avatar where no free portrait (Syed Nazrul Islam, Mohiuddin Jahangir,
  Qudrat-i-Khuda, Fazlur Rahman Khan) — never AI images.
- District card photos (Wikimedia Commons, verified HTTP 200): Dhaka drone
  view, Shah_Amanat_763.jpg (Chattogram), Durbar_Bangla_at_kuet.jpg (Khulna),
  Sylhet_city_02.jpg, Rajshahi_city_(3).jpg, Barisal Skyline 2.jpg,
  Tajhat_Rajbari_-_Side_View_(cropped).jpg (Rangpur), Mym_cityscape.jpg,
  IUT_Lake_Auditorium.jpg (Gazipur), Skyline_in_Narayanganj_(02).jpg,
  Fishing_in_Ramsagor.jpg (Dinajpur), Tarash_Bhaban_Pabna.jpg.
- **Map scroll trap fixed:** Leaflet `scrollWheelZoom: false` (zoom buttons
  and pinch still work).
- **SEO:** description, keywords, canonical, Open Graph + Twitter card meta
  (og:image is the real Ratargul Wikimedia photo) for Google/Facebook sharing.

Attribution: factual content adapted from Wikipedia (Bangla/English),
licensed CC BY-SA; district area/population from Bangladesh Bureau of
Statistics census data; photos from Wikimedia Commons (credits above and
file pages); weather Open-Meteo/wttr.in; prayer times Aladhan; IP location
ipapi.co/ipwho.is; map OpenStreetMap contributors.

API test notes (2027-01-01): ipwho.is returned a location; ipapi.co was
rate-limited from the build network; Aladhan Dhaka 1 Jan 2027 returned
Fajr 05:20, Dhuhr 12:02, Asr 15:47, Maghrib 17:23, Isha 18:43; Open-Meteo
returned HTTP 429 (daily limit) from the shared build network IP, so the
wttr.in fallback was added and tested (Dhaka 19°C at test time). Visitors
on their own networks use Open-Meteo directly.
