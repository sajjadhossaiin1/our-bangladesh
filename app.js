"use strict";
/* Our Bangladesh — ourbangladesh.cv
   Real photos only (Wikimedia Commons). No AI-generated images.
   Division/district/upazila data: embedded fallback below, enriched at
   runtime from an open Bangladesh geo dataset (495 upazilas) when online. */

const GEO_API = "https://imtiazcyou.github.io/bangladesh-geo-api/api/v1";

const DIVISIONS = [
  { en: "Dhaka", bn: "ঢাকা", lat: 23.99, lon: 90.42, color: "#e23b3b", popBn: "প্রায় ৪.৫ কোটি", popEn: "approx. 45 million" },
  { en: "Chattogram", bn: "চট্টগ্রাম", lat: 22.72, lon: 91.85, color: "#0e9594", popBn: "প্রায় ৩.৩ কোটি", popEn: "approx. 33 million" },
  { en: "Rajshahi", bn: "রাজশাহী", lat: 24.56, lon: 88.85, color: "#f08c21", popBn: "প্রায় ২.০ কোটি", popEn: "approx. 20 million" },
  { en: "Khulna", bn: "খুলনা", lat: 22.85, lon: 89.35, color: "#e3b505", popBn: "প্রায় ১.৭ কোটি", popEn: "approx. 17 million" },
  { en: "Barishal", bn: "বরিশাল", lat: 22.45, lon: 90.35, color: "#7b5ea7", popBn: "প্রায় ০.৯ কোটি", popEn: "approx. 9 million" },
  { en: "Sylhet", bn: "সিলেট", lat: 24.75, lon: 91.85, color: "#e56aa0", popBn: "প্রায় ১.১ কোটি", popEn: "approx. 11 million" },
  { en: "Rangpur", bn: "রংপুর", lat: 25.75, lon: 88.95, color: "#3d9970", popBn: "প্রায় ১.৮ কোটি", popEn: "approx. 18 million" },
  { en: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.95, lon: 90.55, color: "#5b8dd9", popBn: "প্রায় ১.২ কোটি", popEn: "approx. 12 million" }
];

/* [English, Bangla, Division (English), lat, lon] — all 64 districts */
const DISTRICTS = [
  ["Dhaka","ঢাকা","Dhaka",23.81,90.41],["Gazipur","গাজীপুর","Dhaka",23.99,90.42],
  ["Narayanganj","নারায়ণগঞ্জ","Dhaka",23.62,90.50],["Tangail","টাঙ্গাইল","Dhaka",24.25,89.92],
  ["Kishoreganj","কিশোরগঞ্জ","Dhaka",24.43,90.78],["Manikganj","মানিকগঞ্জ","Dhaka",23.86,90.00],
  ["Munshiganj","মুন্সীগঞ্জ","Dhaka",23.54,90.53],["Narsingdi","নরসিংদী","Dhaka",23.92,90.72],
  ["Faridpur","ফরিদপুর","Dhaka",23.61,89.84],["Gopalganj","গোপালগঞ্জ","Dhaka",23.01,89.83],
  ["Madaripur","মাদারীপুর","Dhaka",23.16,90.19],["Rajbari","রাজবাড়ী","Dhaka",23.76,89.64],
  ["Shariatpur","শরীয়তপুর","Dhaka",23.22,90.43],
  ["Chattogram","চট্টগ্রাম","Chattogram",22.36,91.78],["Cox's Bazar","কক্সবাজার","Chattogram",21.45,92.02],
  ["Cumilla","কুমিল্লা","Chattogram",23.46,91.18],["Feni","ফেনী","Chattogram",23.02,91.40],
  ["Brahmanbaria","ব্রাহ্মণবাড়িয়া","Chattogram",23.96,91.11],["Rangamati","রাঙ্গামাটি","Chattogram",22.65,92.18],
  ["Noakhali","নোয়াখালী","Chattogram",22.87,91.10],["Chandpur","চাঁদপুর","Chattogram",23.23,90.65],
  ["Lakshmipur","লক্ষ্মীপুর","Chattogram",22.94,90.84],["Khagrachhari","খাগড়াছড়ি","Chattogram",23.12,91.98],
  ["Bandarban","বান্দরবান","Chattogram",22.20,92.22],
  ["Rajshahi","রাজশাহী","Rajshahi",24.37,88.60],["Bogura","বগুড়া","Rajshahi",24.85,89.37],
  ["Pabna","পাবনা","Rajshahi",24.01,89.24],["Sirajganj","সিরাজগঞ্জ","Rajshahi",24.45,89.71],
  ["Naogaon","নওগাঁ","Rajshahi",24.81,88.94],["Natore","নাটোর","Rajshahi",24.42,89.00],
  ["Joypurhat","জয়পুরহাট","Rajshahi",25.10,89.03],["Chapainawabganj","চাঁপাইনবাবগঞ্জ","Rajshahi",24.60,88.28],
  ["Khulna","খুলনা","Khulna",22.82,89.55],["Jashore","যশোর","Khulna",23.17,89.21],
  ["Satkhira","সাতক্ষীরা","Khulna",22.72,89.07],["Bagerhat","বাগেরহাট","Khulna",22.65,89.79],
  ["Chuadanga","চুয়াডাঙ্গা","Khulna",23.64,88.84],["Jhenaidah","ঝিনাইদহ","Khulna",23.54,89.17],
  ["Kushtia","কুষ্টিয়া","Khulna",23.91,89.12],["Magura","মাগুরা","Khulna",23.49,89.42],
  ["Meherpur","মেহেরপুর","Khulna",23.76,88.63],["Narail","নড়াইল","Khulna",23.17,89.51],
  ["Barishal","বরিশাল","Barishal",22.70,90.37],["Barguna","বরগুনা","Barishal",22.16,90.13],
  ["Bhola","ভোলা","Barishal",22.69,90.65],["Jhalokati","ঝালকাঠি","Barishal",22.64,90.20],
  ["Patuakhali","পটুয়াখালী","Barishal",22.36,90.33],["Pirojpur","পিরোজপুর","Barishal",22.58,89.98],
  ["Sylhet","সিলেট","Sylhet",24.90,91.87],["Habiganj","হবিগঞ্জ","Sylhet",24.37,91.42],
  ["Moulvibazar","মৌলভীবাজার","Sylhet",24.48,91.78],["Sunamganj","সুনামগঞ্জ","Sylhet",25.07,91.40],
  ["Rangpur","রংপুর","Rangpur",25.74,89.24],["Dinajpur","দিনাজপুর","Rangpur",25.63,88.64],
  ["Gaibandha","গাইবান্ধা","Rangpur",25.33,89.53],["Kurigram","কুড়িগ্রাম","Rangpur",25.81,89.64],
  ["Lalmonirhat","লালমনিরহাট","Rangpur",25.92,89.45],["Nilphamari","নীলফামারী","Rangpur",25.93,88.86],
  ["Panchagarh","পঞ্চগড়","Rangpur",26.34,88.55],["Thakurgaon","ঠাকুরগাঁও","Rangpur",26.03,88.47],
  ["Mymensingh","ময়মনসিংহ","Mymensingh",24.75,90.41],["Jamalpur","জামালপুর","Mymensingh",24.94,89.94],
  ["Netrokona","নেত্রকোণা","Mymensingh",24.88,90.73],["Sherpur","শেরপুর","Mymensingh",25.02,90.02]
];

/* Offline fallback upazilas [English, Bangla, District (English), lat, lon].
   When online, the full list (~495) loads from GEO_API and replaces this. */
const UPAZILAS_FALLBACK = [
  ["Savar","সাভার","Dhaka",23.86,90.27],["Keraniganj","কেরানীগঞ্জ","Dhaka",23.69,90.37],
  ["Dhamrai","ধামরাই","Dhaka",23.92,90.21],["Dohar","দোহার","Dhaka",23.60,90.13],
  ["Nawabganj","নবাবগঞ্জ","Dhaka",23.67,90.18],
  ["Gazipur Sadar","গাজীপুর সদর","Gazipur",24.00,90.43],["Kaliakair","কালিয়াকৈর","Gazipur",24.07,90.21],
  ["Kaliganj","কালীগঞ্জ","Gazipur",23.95,90.60],["Kapasia","কাপাসিয়া","Gazipur",24.10,90.57],
  ["Sreepur","শ্রীপুর","Gazipur",24.20,90.48],
  ["Hathazari","হাটহাজারী","Chattogram",22.51,91.81],["Patiya","পটিয়া","Chattogram",22.30,91.98],
  ["Sitakunda","সীতাকুণ্ড","Chattogram",22.62,91.67],["Mirsharai","মীরসরাই","Chattogram",22.78,91.57],
  ["Rangunia","রাঙ্গুনিয়া","Chattogram",22.46,92.07],["Sandwip","সন্দ্বীপ","Chattogram",22.49,91.43],
  ["Cox's Bazar Sadar","কক্সবাজার সদর","Cox's Bazar",21.45,92.02],["Teknaf","টেকনাফ","Cox's Bazar",20.86,92.30],
  ["Ukhia","উখিয়া","Cox's Bazar",21.22,92.14],["Ramu","রামু","Cox's Bazar",21.43,92.10],
  ["Chakaria","চকরিয়া","Cox's Bazar",21.76,92.08],["Maheshkhali","মহেশখালী","Cox's Bazar",21.60,91.92],
  ["Sylhet Sadar","সিলেট সদর","Sylhet",24.90,91.87],["Gowainghat","গোয়াইনঘাট","Sylhet",25.06,91.99],
  ["Jaintiapur","জৈন্তাপুর","Sylhet",25.13,92.12],["Beanibazar","বিয়ানীবাজার","Sylhet",24.82,92.16],
  ["Sreemangal","শ্রীমঙ্গল","Moulvibazar",24.31,91.73],["Kulaura","কুলাউড়া","Moulvibazar",24.53,92.03],
  ["Khulna Sadar","খুলনা সদর","Khulna",22.82,89.55],["Dacope","দাকোপ","Khulna",22.57,89.51],
  ["Koyra","কয়রা","Khulna",22.34,89.30],["Mongla","মোংলা","Bagerhat",22.47,89.60],
  ["Rajshahi Sadar (Boalia)","বোয়ালিয়া","Rajshahi",24.37,88.60],["Puthia","পুঠিয়া","Rajshahi",24.36,88.83],
  ["Bogura Sadar","বগুড়া সদর","Bogura",24.85,89.37],["Sherpur","শেরপুর","Bogura",24.68,89.42],
  ["Rangpur Sadar","রংপুর সদর","Rangpur",25.74,89.24],["Mithapukur","মিঠাপুকুর","Rangpur",25.58,89.27],
  ["Dinajpur Sadar","দিনাজপুর সদর","Dinajpur",25.63,88.64],["Tetulia","তেঁতুলিয়া","Panchagarh",26.49,88.43],
  ["Barishal Sadar","বরিশাল সদর","Barishal",22.70,90.37],["Kuakata (Kalapara)","কলাপাড়া","Patuakhali",21.99,90.24],
  ["Mymensingh Sadar","ময়মনসিংহ সদর","Mymensingh",24.75,90.41],["Trishal","ত্রিশাল","Mymensingh",24.58,90.39],
  ["Cumilla Adarsha Sadar","কুমিল্লা আদর্শ সদর","Cumilla",23.46,91.18],["Daudkandi","দাউদকান্দি","Cumilla",23.53,90.72],
  ["Narayanganj Sadar","নারায়ণগঞ্জ সদর","Narayanganj",23.62,90.50],["Sonargaon","সোনারগাঁ","Narayanganj",23.65,90.60],
  ["Tangail Sadar","টাঙ্গাইল সদর","Tangail",24.25,89.92],["Madhupur","মধুপুর","Tangail",24.62,90.03],
  ["Bandarban Sadar","বান্দরবান সদর","Bandarban",22.20,92.22],["Thanchi","থানচি","Bandarban",21.80,92.43],
  ["Rangamati Sadar","রাঙ্গামাটি সদর","Rangamati",22.65,92.18],["Kaptai","কাপ্তাই","Rangamati",22.50,92.22],
  ["Sajek (Baghaichhari)","বাঘাইছড়ি","Rangamati",23.38,92.30]
];

/* Real photos only — trusted source: Wikimedia Commons (see README for credits) */
const commonsImg = (file, width) =>
  "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=" + (width || 800);
const cardPhoto = (file, alt) => file
  ? `<img class="card-photo" src="${commonsImg(file, 640)}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.remove()">` : "";

const PEOPLE = [
  { en: "Sheikh Mujibur Rahman", img: "Official_Portrait_of_Bangabandhu_Sheikh_Mujibur_Rahman.jpg", bn: "শেখ মুজিবুর রহমান", years: "1920–1975",
    bioEn: "Founding leader of Bangladesh and its first President, later Prime Minister. He led the movement for Bengali autonomy; his 7 March 1971 speech is a landmark of the independence struggle. He was killed with most of his family on 15 August 1975.",
    bioBn: "বাংলাদেশের প্রতিষ্ঠাতা নেতা, প্রথম রাষ্ট্রপতি ও পরে প্রধানমন্ত্রী। বাঙালির স্বায়ত্তশাসনের আন্দোলনে নেতৃত্ব দেন; ১৯৭১ সালের ৭ মার্চের ভাষণ স্বাধীনতা সংগ্রামের মাইলফলক। ১৯৭৫ সালের ১৫ আগস্ট পরিবারের বেশিরভাগ সদস্যসহ নিহত হন।" },
  { en: "Ziaur Rahman", img: "Bangladeshi_president_Ziaur_Rahman,_Bir_Uttom.jpg", bn: "জিয়াউর রহমান", years: "1936–1981",
    bioEn: "Army officer and sector commander in the 1971 Liberation War who proclaimed independence on behalf of Sheikh Mujibur Rahman. He later became President of Bangladesh (1977–1981) and founded the Bangladesh Nationalist Party (BNP).",
    bioBn: "মুক্তিযুদ্ধের সেক্টর কমান্ডার সেনা কর্মকর্তা; শেখ মুজিবুর রহমানের পক্ষে স্বাধীনতার ঘোষণা পাঠ করেন। পরে বাংলাদেশের রাষ্ট্রপতি (১৯৭৭–১৯৮১) হন এবং বিএনপি প্রতিষ্ঠা করেন।" },
  { en: "Khaleda Zia", img: "Khaleda Zia former Prime Minister of Bangladesh cropped.jpg", bn: "খালেদা জিয়া", years: "1945–2025",
    bioEn: "Former Prime Minister of Bangladesh (1991–1996 and 2001–2006) and chairperson of the Bangladesh Nationalist Party (BNP). She was the country's first woman Prime Minister. She died in Dhaka on 30 December 2025.",
    bioBn: "বাংলাদেশের সাবেক প্রধানমন্ত্রী (১৯৯১–১৯৯৬ ও ২০০১–২০০৬) এবং বিএনপির চেয়ারপার্সন। তিনি দেশের প্রথম নারী প্রধানমন্ত্রী।" },
  { en: "Rabindranath Tagore", img: "1926_Rabindrath_Tagore.jpg", bn: "রবীন্দ্রনাথ ঠাকুর", years: "1861–1941",
    bioEn: "Bengali poet, writer and composer who won the Nobel Prize in Literature in 1913. He wrote 'Amar Sonar Bangla', now Bangladesh's national anthem, and had deep ties to East Bengal through his family's estates.",
    bioBn: "বাঙালি কবি, লেখক ও সুরকার; ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার পান। তাঁর লেখা 'আমার সোনার বাংলা' বাংলাদেশের জাতীয় সংগীত। পারিবারিক জমিদারির সূত্রে পূর্ব বাংলার সঙ্গে তাঁর গভীর সম্পর্ক ছিল।" },
  { en: "Kazi Nazrul Islam", img: "Nazrul.jpg", bn: "কাজী নজরুল ইসলাম", years: "1899–1976",
    bioEn: "Bangladesh's national poet, known as the 'rebel poet' for his fiery poems against oppression. He wrote thousands of songs (Nazrul Sangeet) and spent his final years in Dhaka.",
    bioBn: "বাংলাদেশের জাতীয় কবি, 'বিদ্রোহী কবি' নামে পরিচিত। অন্যায়ের বিরুদ্ধে তাঁর কবিতা বিখ্যাত; হাজারো গান (নজরুল সংগীত) রচনা করেন। জীবনের শেষ বছরগুলো ঢাকায় কাটান।" },
  { en: "Begum Rokeya", img: "Begum_Rokeya.jpg", bn: "বেগম রোকেয়া", years: "1880–1932",
    bioEn: "Writer and pioneer of women's education in Bengal. She founded a girls' school in Kolkata and wrote 'Sultana's Dream', an early feminist science-fiction story.",
    bioBn: "লেখিকা ও বাংলায় নারীশিক্ষার অগ্রদূত। কলকাতায় মেয়েদের স্কুল প্রতিষ্ঠা করেন; তাঁর 'সুলতানার স্বপ্ন' নারীবাদী কল্পকাহিনির প্রাচীন উদাহরণ।" },
  { en: "Zainul Abedin", img: "Zainul-Abedin-Life-in-Pakistan-1950s-photograph-Digital-image-courtesy-of-Mainul_(cropped).png", bn: "জয়নুল আবেদিন", years: "1914–1976",
    bioEn: "Painter celebrated for his sketches of the 1943 Bengal famine. He founded the Institute of Fine Arts in Dhaka (now Faculty of Fine Art, University of Dhaka) and is regarded as a pioneer of modern art in Bangladesh.",
    bioBn: "১৯৪৩ সালের দুর্ভিক্ষের ছবির জন্য বিখ্যাত চিত্রশিল্পী। ঢাকায় চারুকলা ইনস্টিটিউট (বর্তমানে ঢাকা বিশ্ববিদ্যালয়ের চারুকলা অনুষদ) প্রতিষ্ঠা করেন; বাংলাদেশের আধুনিক শিল্পের পথিকৃৎ।" },
  { en: "Jahanara Imam", img: "Jahanara_Imam_1993.jpg", bn: "জাহানারা ইমাম", years: "1929–1994",
    bioEn: "Writer and activist. Her diary 'Ekattorer Dinguli' records the Liberation War, in which her son Shafi Imam Rumi was killed. She later led a movement demanding trials of war criminals.",
    bioBn: "লেখিকা ও সংগঠক। তাঁর 'একাত্তরের দিনগুলি' মুক্তিযুদ্ধের দলিল; যুদ্ধে তাঁর ছেলে শফী ইমাম রুমী শহীদ হন। পরে যুদ্ধাপরাধীদের বিচারের দাবিতে আন্দোলনে নেতৃত্ব দেন।" },
  { en: "Muhammad Yunus", img: "Muhammad Yunus - World Economic Forum Annual Meeting 2012.jpg", bn: "মুহাম্মদ ইউনূস", years: "1940–",
    bioEn: "Economist who founded Grameen Bank and pioneered microcredit for the poor. He won the Nobel Peace Prize in 2006 and led Bangladesh's interim government from August 2024.",
    bioBn: "অর্থনীতিবিদ; গ্রামীণ ব্যাংক প্রতিষ্ঠা করে দরিদ্রদের জন্য ক্ষুদ্রঋণের ধারণা জনপ্রিয় করেন। ২০০৬ সালে নোবেল শান্তি পুরস্কার পান এবং ২০২৪ সালের আগস্ট থেকে অন্তর্বর্তী সরকারের নেতৃত্ব দেন।" },
  { en: "Fazle Hasan Abed", img: "Fazle Hasan Abed at Bangabhaban 2019-08-20 (PID-0037351) (cropped).jpg", bn: "ফজলে হাসান আবেদ", years: "1936–2019",
    bioEn: "Founder of BRAC, which grew from relief work after the Liberation War into one of the world's largest development organisations, working in education, health and poverty reduction.",
    bioBn: "ব্র্যাকের প্রতিষ্ঠাতা। মুক্তিযুদ্ধের পর ত্রাণকাজ থেকে শুরু করে ব্র্যাক বিশ্বের অন্যতম বৃহৎ উন্নয়ন সংস্থায় পরিণত হয় — শিক্ষা, স্বাস্থ্য ও দারিদ্র্য দূরীকরণে কাজ করে।" },
  { en: "Humayun Ahmed", img: "Humayun_Ahmed_13Nov2010.jpg", bn: "হুমায়ূন আহমেদ", years: "1948–2012",
    bioEn: "One of Bangladesh's most popular writers and filmmakers, creator of beloved characters such as Himu and Misir Ali. His novels and TV dramas shaped modern Bangla popular culture.",
    bioBn: "বাংলাদেশের অন্যতম জনপ্রিয় লেখক ও চলচ্চিত্রকার; হিমু ও মিসির আলীর স্রষ্টা। তাঁর উপন্যাস ও টিভি নাটক আধুনিক বাংলা জনসংস্কৃতিকে গড়ে তুলেছে।" },
  { en: "Shamsur Rahman", bn: "শামসুর রাহমান", years: "1929–2006",
    bioEn: "Leading modern Bangla poet. His poem 'Shadhinota Tumi' (Freedom, You) became an emblem of the independence era; he wrote on language, freedom and city life in Dhaka.",
    bioBn: "আধুনিক বাংলা কবিতার প্রধান কবি। তাঁর 'স্বাধীনতা তুমি' কবিতা স্বাধীনতার যুগের প্রতীক; ভাষা, স্বাধীনতা ও ঢাকার নগরজীবন নিয়ে লিখেছেন।" },
  { en: "Sheikh Hasina", img: "Sheikh Hasina - 2009.jpg", bn: "শেখ হাসিনা", years: "1947–",
    bioEn: "Former Prime Minister of Bangladesh (1996–2001 and 2009–2024) and president of the Awami League. Daughter of Sheikh Mujibur Rahman, she was the country's longest-serving prime minister.",
    bioBn: "বাংলাদেশের সাবেক প্রধানমন্ত্রী (১৯৯৬–২০০১ ও ২০০৯–২০২৪) এবং আওয়ামী লীগের সভাপতি। শেখ মুজিবুর রহমানের কন্যা; দেশের সবচেয়ে দীর্ঘমেয়াদি প্রধানমন্ত্রী ছিলেন।" },
  { en: "A. K. Fazlul Huq", img: "A_k_fazlul_hoque.jpg", bn: "এ কে ফজলুল হক", years: "1873–1962",
    bioEn: "Statesman known as 'Sher-e-Bangla' (Tiger of Bengal). As premier of Bengal he championed peasants' rights and free primary education, and presented the Lahore Resolution in 1940.",
    bioBn: "'শেরে বাংলা' নামে পরিচিত রাষ্ট্রনায়ক। বাংলার প্রধানমন্ত্রী হিসেবে কৃষকের অধিকার ও অবৈতনিক প্রাথমিক শিক্ষার পক্ষে কাজ করেন; ১৯৪০ সালে লাহোর প্রস্তাব উত্থাপন করেন।" },
  { en: "Abdul Hamid Khan Bhashani", img: "Maulana_Bhasani_in_Havana,_Cuba.jpg", bn: "আব্দুল হামিদ খান ভাসানী", years: "1880–1976",
    bioEn: "Popular leader known as Maulana Bhashani, champion of peasants and the poor. He founded the Awami Muslim League in 1949 and remained a towering figure in Bengali politics.",
    bioBn: "মওলানা ভাসানী নামে পরিচিত জননেতা, কৃষক ও গরিব মানুষের পক্ষের কণ্ঠ। ১৯৪৯ সালে আওয়ামী মুসলিম লীগ প্রতিষ্ঠা করেন; বাঙালির রাজনীতিতে বিশাল ব্যক্তিত্ব ছিলেন।" },
  { en: "Tajuddin Ahmad", img: "Tajuddin_Ahmad_in_1970_(cropped).jpg", bn: "তাজউদ্দীন আহমদ", years: "1925–1975",
    bioEn: "First Prime Minister of Bangladesh, who led the Mujibnagar government during the 1971 Liberation War. He was killed in Dhaka Central Jail on 3 November 1975.",
    bioBn: "বাংলাদেশের প্রথম প্রধানমন্ত্রী; মুক্তিযুদ্ধের সময় মুজিবনগর সরকারের নেতৃত্ব দেন। ১৯৭৫ সালের ৩ নভেম্বর ঢাকা কেন্দ্রীয় কারাগারে নিহত হন।" },
  { en: "Syed Nazrul Islam", bn: "সৈয়দ নজরুল ইসলাম", years: "1925–1975",
    bioEn: "Acting President of Bangladesh during the Liberation War in 1971, when Sheikh Mujibur Rahman was imprisoned in Pakistan. Killed in jail on 3 November 1975.",
    bioBn: "মুক্তিযুদ্ধের সময় বাংলাদেশের ভারপ্রাপ্ত রাষ্ট্রপতি, যখন শেখ মুজিবুর রহমান পাকিস্তানে বন্দি ছিলেন। ১৯৭৫ সালের ৩ নভেম্বর কারাগারে নিহত হন।" },
  { en: "Mohiuddin Jahangir", bn: "মহিউদ্দিন জাহাঙ্গীর", years: "1948–1971",
    bioEn: "Captain and Bir Sreshtho, Bangladesh's highest gallantry award. He was martyred on 14 December 1971 fighting to liberate Chapainawabganj.",
    bioBn: "ক্যাপ্টেন ও বীরশ্রেষ্ঠ — বাংলাদেশের সর্বোচ্চ বীরত্বের খেতাব। চাঁপাইনবাবগঞ্জ মুক্ত করতে গিয়ে ১৯৭১ সালের ১৪ ডিসেম্বর শহীদ হন।" },
  { en: "Jasimuddin", img: "Jasimuddin_Lomax_1951_(2).jpg", bn: "জসীমউদ্দীন", years: "1903–1976",
    bioEn: "Poet known as 'Palli Kabi' (poet of rural Bengal) for works like Nakshi Kanthar Math, celebrating village life and folk culture.",
    bioBn: "'পল্লীকবি' নামে পরিচিত কবি; নকশী কাঁথার মাঠসহ তাঁর কবিতায় গ্রামবাংলা ও লোকসংস্কৃতি উঠে এসেছে।" },
  { en: "Sukanta Bhattacharya", img: "Suakanta_Bhattacharya.jpg", bn: "সুকান্ত ভট্টাচার্য", years: "1926–1947",
    bioEn: "Rebel poet who wrote of hunger, poverty and hope for a new world; he died at only 20. His line 'the moon is like a burnt roti' is famous.",
    bioBn: "বিদ্রোহী কবি; ক্ষুধা, দারিদ্র্য ও নতুন পৃথিবীর স্বপ্ন নিয়ে লিখেছেন, মাত্র ২০ বছর বয়সে মারা যান। 'ক্ষুধার রাজ্যে পৃথিবী গদ্যময়' তাঁর বিখ্যাত লাইন।" },
  { en: "Satyajit Ray", img: "Satyajit_Ray_in_New_York_(cropped).jpg", bn: "সত্যজিৎ রায়", years: "1921–1992",
    bioEn: "Legendary Bengali filmmaker of the Apu Trilogy and Charulata; his family roots were in Kishoreganj, in today's Bangladesh. He received an honorary Academy Award in 1992.",
    bioBn: "কিংবদন্তি বাঙালি চলচ্চিত্রকার — অপু ত্রয়ী ও চারুলতার নির্মাতা; তাঁর পৈতৃক ভিটা আজকের বাংলাদেশের কিশোরগঞ্জে। ১৯৯২ সালে সম্মানসূচক অস্কার পান।" },
  { en: "Ritwik Ghatak", img: "Ritwik_Ghatak_2025_stamp_of_India.jpg", bn: "ঋত্বিক ঘটক", years: "1925–1976",
    bioEn: "Filmmaker born in Dhaka, known for Meghe Dhaka Tara and Titash Ekti Nadir Naam, telling stories of Partition and riverine Bengal.",
    bioBn: "ঢাকায় জন্ম নেওয়া চলচ্চিত্রকার; মেঘে ঢাকা তারা ও তিতাস একটি নদীর নাম-এর জন্য পরিচিত — দেশভাগ ও নদীমাতৃক বাংলার গল্প বলেছেন।" },
  { en: "Qudrat-i-Khuda", bn: "কুদরত-ই-খুদা", years: "1900–1977",
    bioEn: "Scientist and educationist who led the Qudrat-i-Khuda Education Commission of 1974, shaping Bangladesh's education policy.",
    bioBn: "বিজ্ঞানী ও শিক্ষাবিদ; ১৯৭৪ সালের কুদরত-ই-খুদা শিক্ষা কমিশনের প্রধান ছিলেন, যা বাংলাদেশের শিক্ষানীতিকে রূপ দেয়।" },
  { en: "Jagadish Chandra Bose", img: "J.C.Bose.JPG", bn: "জগদীশ চন্দ্র বসু", years: "1858–1937",
    bioEn: "Bengali scientist born in Munshiganj, pioneer of radio and plant physiology; he demonstrated wireless communication and that plants respond to stimuli.",
    bioBn: "মুন্সীগঞ্জে জন্ম নেওয়া বাঙালি বিজ্ঞানী; বেতার ও উদ্ভিদ শারীরস্থানের পথিকৃৎ — তারবিহীন যোগাযোগ ও উদ্ভিদের সাড়া দেওয়ার বিষয়টি দেখান।" },
  { en: "Satyendra Nath Bose", img: "SatyenBose1925.jpg", bn: "সত্যেন্দ্রনাথ বসু", years: "1894–1974",
    bioEn: "Physicist who worked at Dhaka University; Bose-Einstein statistics and the 'boson' particle are named after him.",
    bioBn: "ঢাকা বিশ্ববিদ্যালয়ে কাজ করা পদার্থবিজ্ঞানী; বোস-আইনস্টাইন পরিসংখ্যান ও 'বোসন' কণা তাঁর নামে নামকরণ করা।" },
  { en: "Fazlur Rahman Khan", bn: "ফজলুর রহমান খান", years: "1929–1982",
    bioEn: "Structural engineer from Dhaka who designed the Sears (Willis) Tower and John Hancock Center in Chicago, revolutionising tall-building design.",
    bioBn: "ঢাকার কাঠামো প্রকৌশলী; শিকাগোর সিয়ার্স (উইলিস) টাওয়ার ও জন হ্যানকক সেন্টারের নকশা করে উঁচু ভবনের নকশায় বিপ্লব আনেন।" },
  { en: "Anisuzzaman", img: "Anissuzaman_1_(cropped).jpg", bn: "আনিসুজ্জামান", years: "1937–2020",
    bioEn: "Scholar of Bangla literature and language-movement veteran; a National Professor of Bangladesh.",
    bioBn: "বাংলা সাহিত্যের পণ্ডিত ও ভাষা আন্দোলনের কর্মী; বাংলাদেশের জাতীয় অধ্যাপক ছিলেন।" }

];

/* ---------- Famous people: categories, extra people, detail bios ----------
   Facts from Wikipedia / Banglapedia (CC BY-SA, see README). Portraits are
   real Wikimedia Commons files verified via the Commons API (free licence);
   people without a free portrait use an initials avatar — never AI images.
   Tuple: [en, bn, years, cat, img, fromDistrict, bioEn, bioBn, longEn, longBn, tags] */
const PEOPLE_CATS = {
  all: ["All", "সব"], politics: ["Politics & Freedom Fighters", "রাজনীতি ও মুক্তিযোদ্ধা"],
  literature: ["Literature", "সাহিত্য"], science: ["Science & Education", "বিজ্ঞান ও শিক্ষা"],
  arts: ["Arts, Music & Film", "শিল্প, সংগীত ও চলচ্চিত্র"], sports: ["Sports", "খেলা"],
  social: ["Social Work", "সমাজসেবা"], history: ["Historical Figures", "ঐতিহাসিক ব্যক্তিত্ব"],
  women: ["Women Pioneers", "নারী অগ্রদূত"]
};
const PEOPLE_EXTRA = [
["Huseyn Shaheed Suhrawardy","হোসেন শহীদ সোহরাওয়ার্দী","1892–1963","politics","Huseyn_Shaheed_Suhrawardy.png","",
 "Prime Minister of Pakistan (1956–1957) and a leading Bengali Muslim politician of the British era.",
 "পাকিস্তানের প্রধানমন্ত্রী (১৯৫৬–১৯৫৭) এবং ব্রিটিশ আমলের অগ্রণী বাঙালি মুসলিম রাজনীতিক।",
 "Born in Midnapore into a famous scholarly family, he was premier of Bengal (1946–1947) during the last days of British rule and later founded the Awami League's predecessor politics in Pakistan. He died in Beirut in 1963; his tomb is at the Suhrawardy Udyan area of Dhaka.",
 "বিখ্যাত পণ্ডিত পরিবারে মেদিনীপুরে জন্ম। ব্রিটিশ শাসনের শেষ দিকে বাংলার প্রধানমন্ত্রী (১৯৪৬–১৯৪৭) ছিলেন। ১৯৬৩ সালে বৈরুতে মারা যান; ঢাকার সোহরাওয়ার্দী উদ্যান এলাকায় তাঁর সমাধি।",""],
["Muhammad Mansur Ali","মুহাম্মদ মনসুর আলী","1919–1975","politics","Muhammad_Mansur_Ali_as_Prime_Minister_of_Bangaldesh.jpg","Sirajganj",
 "Prime Minister of Bangladesh in 1975 and a senior Awami League leader during the Liberation War.",
 "১৯৭৫ সালে বাংলাদেশের প্রধানমন্ত্রী এবং মুক্তিযুদ্ধের সময় আওয়ামী লীগের জ্যেষ্ঠ নেতা।",
 "From Sirajganj, he was finance minister of the Mujibnagar government in 1971. He was one of the four national leaders killed in Dhaka Central Jail on 3 November 1975.",
 "সিরাজগঞ্জের সন্তান; ১৯৭১ সালে মুজিবনগর সরকারের অর্থমন্ত্রী ছিলেন। ১৯৭৫ সালের ৩ নভেম্বর ঢাকা কেন্দ্রীয় কারাগারে নিহত চার জাতীয় নেতার একজন।",""],
["A. H. M. Qamaruzzaman","এ এইচ এম কামারুজ্জামান","1926–1975","politics","","Rajshahi",
 "Awami League leader from Rajshahi, home minister of the Mujibnagar government in 1971.",
 "রাজশাহীর আওয়ামী লীগ নেতা; ১৯৭১ সালে মুজিবনগর সরকারের স্বরাষ্ট্রমন্ত্রী।",
 "He organised resistance in Rajshahi during the Liberation War and later served as a minister of independent Bangladesh. He was killed in Dhaka Central Jail on 3 November 1975 with three other national leaders.",
 "মুক্তিযুদ্ধে রাজশাহীতে প্রতিরোধ সংগঠিত করেন, পরে স্বাধীন বাংলাদেশের মন্ত্রী হন। ১৯৭৫ সালের ৩ নভেম্বর অন্য তিন জাতীয় নেতার সঙ্গে কারাগারে নিহত হন।",""],
["M. A. G. Osmani","এম এ জি ওসমানী","1918–1984","politics","","Sylhet",
 "Commander-in-chief of the Bangladesh forces (Mukti Bahini) during the 1971 Liberation War.",
 "১৯৭১ সালের মুক্তিযুদ্ধে বাংলাদেশ বাহিনীর (মুক্তিবাহিনী) প্রধান সেনাপতি।",
 "A former Pakistan Army officer from Sylhet, he led the Mukti Bahini's eleven sectors in 1971 and became Bangladesh's first army chief. Osmani International Airport in Sylhet is named after him.",
 "সিলেটের সাবেক পাকিস্তান সেনা কর্মকর্তা; ১৯৭১ সালে মুক্তিবাহিনীর এগারো সেক্টরের নেতৃত্ব দেন এবং বাংলাদেশের প্রথম সেনাপ্রধান হন। সিলেটের ওসমানী আন্তর্জাতিক বিমানবন্দর তাঁর নামে।",""],
["Hamidur Rahman","হামিদুর রহমান","1953–1971","politics","","Jhenaidah",
 "Bir Sreshtho sepoy martyred in 1971 while destroying a Pakistani machine-gun post in Sylhet.",
 "বীরশ্রেষ্ঠ সিপাহী; ১৯৭১ সালে সিলেটে পাকিস্তানি মেশিনগান পোস্ট ধ্বংস করতে গিয়ে শহীদ হন।",
 "From Jhenaidah, he joined the East Bengal Regiment and fought in Sector 4. On 28 October 1971 at Dhalai he single-handedly silenced an enemy bunker, saving his comrades, and was martyred.",
 "ঝিনাইদহের সন্তান; ইস্ট বেঙ্গল রেজিমেন্টে যোগ দিয়ে ৪ নম্বর সেক্টরে লড়েন। ১৯৭১ সালের ২৮ অক্টোবর ধলাইয়ে একাই শত্রুর বাংকার ধ্বংস করে সঙ্গীদের বাঁচান ও শহীদ হন।",""],
["Mostafa Kamal","মোস্তফা কামাল","1947–1971","politics","","Bhola",
 "Bir Sreshtho sepoy martyred at Akhaura in April 1971, covering his platoon's retreat.",
 "বীরশ্রেষ্ঠ সিপাহী; ১৯৭১ সালের এপ্রিলে আখাউড়ায় প্লাটুনের পশ্চাদপসরণ আড়াল করতে গিয়ে শহীদ হন।",
 "From Bhola, he served in the East Bengal Regiment. On 18 April 1971 at Daruin village he kept firing his light machine gun so his comrades could withdraw, and was martyred.",
 "ভোলার সন্তান; ইস্ট বেঙ্গল রেজিমেন্টে ছিলেন। ১৯৭১ সালের ১৮ এপ্রিল দরুইন গ্রামে সঙ্গীদের সরে যাওয়ার সুযোগ দিতে গুলি চালিয়ে যান ও শহীদ হন।",""],
["Nur Mohammad Sheikh","নূর মোহাম্মদ শেখ","1936–1971","politics","","Narail",
 "Bir Sreshtho lance naik of the EPR, martyred in Jessore in September 1971.",
 "বীরশ্রেষ্ঠ ল্যান্স নায়েক (ইপিআর); ১৯৭১ সালের সেপ্টেম্বরে যশোরে শহীদ হন।",
 "From Narail, he was wounded in an ambush at Goalhati on 5 September 1971 and gave his rifle to a comrade, urging him to escape, before being martyred.",
 "নড়াইলের সন্তান; ১৯৭১ সালের ৫ সেপ্টেম্বর গোয়ালহাটিতে অতর্কিত আক্রমণে আহত হয়ে রাইফেল সঙ্গীকে দিয়ে তাঁকে পালাতে বলেন, তারপর শহীদ হন।",""],
["Ruhul Amin","রুহুল আমিন","1935–1971","politics","","Noakhali",
 "Bir Sreshtho engine-room artificer of the Bangladesh Navy, martyred on the gunboat Palash in December 1971.",
 "বীরশ্রেষ্ঠ নৌ-সেনা; ১৯৭১ সালের ডিসেম্বরে গানবোট পলাশে শহীদ হন।",
 "From Noakhali, he served on BNS Palash. When the vessel caught fire during an air attack on 10 December 1971 near Khulna, he tried to save the ship and was martyred.",
 "নোয়াখালীর সন্তান; বিএনএস পলাশে কর্মরত ছিলেন। ১৯৭১ সালের ১০ ডিসেম্বর খুলনার কাছে বিমান হামলায় জাহাজে আগুন লাগলে তা বাঁচাতে গিয়ে শহীদ হন।",""],
["Matiur Rahman","মতিউর রহমান","1941–1971","politics","","Narsingdi",
 "Bir Sreshtho flight lieutenant who died in 1971 trying to fly a jet from Pakistan to join the Liberation War.",
 "বীরশ্রেষ্ঠ ফ্লাইট লেফটেন্যান্ট; মুক্তিযুদ্ধে যোগ দিতে পাকিস্তান থেকে জেট বিমান নিয়ে আসার চেষ্টায় ১৯৭১ সালে শহীদ হন।",
 "From Narsingdi, he was a Pakistan Air Force pilot posted in Karachi. On 20 August 1971 he attempted to defect with a T-33 jet; the aircraft crashed and he was martyred. His remains were brought home in 2006.",
 "নরসিংদীর সন্তান; করাচিতে কর্মরত পাকিস্তান বিমানবাহিনীর পাইলট ছিলেন। ১৯৭১ সালের ২০ আগস্ট টি-৩৩ জেট নিয়ে পালানোর চেষ্টায় বিমান বিধ্বস্ত হয়ে শহীদ হন। ২০০৬ সালে তাঁর দেহাবশেষ দেশে আনা হয়।",""],
["Munshi Abdur Rouf","মুন্সি আব্দুর রউফ","1943–1971","politics","","Faridpur",
 "Bir Sreshtho lance naik martyred in the Chittagong Hill Tracts in April 1971.",
 "বীরশ্রেষ্ঠ ল্যান্স নায়েক; ১৯৭১ সালের এপ্রিলে পার্বত্য চট্টগ্রামে শহীদ হন।",
 "From Faridpur, he fought with the EPR at Burighat on the Chengi river on 20 April 1971, holding back Pakistani gunboats with a machine gun so his unit could retreat.",
 "ফরিদপুরের সন্তান; ১৯৭১ সালের ২০ এপ্রিল চেঙ্গী নদীর বুড়িঘাটে মেশিনগান দিয়ে পাকিস্তানি গানবোট ঠেকিয়ে নিজের দলকে সরে যাওয়ার সুযোগ দেন।",""],
["Pritilata Waddedar","প্রীতিলতা ওয়াদ্দেদার","1911–1932","politics","Original_Archived_photo_of_Pritilata_Waddedar.jpg","Chattogram",
 "Revolutionary from Chattogram who led the 1932 attack on the Pahartali European Club and died by suicide to avoid capture.",
 "চট্টগ্রামের বিপ্লবী; ১৯৩২ সালে পাহাড়তলী ইউরোপিয়ান ক্লাব আক্রমণের নেতৃত্ব দিয়ে ধরা পড়া এড়াতে আত্মহত্যা করেন।",
 "A schoolteacher and associate of Surya Sen, she is remembered as one of the first women martyrs of the anti-British armed movement in Bengal.",
 "শিক্ষিকা ও সূর্য সেনের সহযোগী; বাংলায় ব্রিটিশবিরোধী সশস্ত্র আন্দোলনের প্রথম নারী শহীদদের একজন হিসেবে স্মরণীয়।","women"],
["Surya Sen","সূর্য সেন","1894–1934","politics","Surya_Sen_before_1934.jpg","Chattogram",
 "Revolutionary leader of the 1930 Chittagong armoury raid, known as 'Masterda'.",
 "১৯৩০ সালের চট্টগ্রাম অস্ত্রাগার লুণ্ঠনের নেতা, 'মাস্টারদা' নামে পরিচিত।",
 "A schoolteacher from Chattogram, he organised the Indian Republican Army's Chittagong branch. Captured in 1933, he was hanged by the British in January 1934.",
 "চট্টগ্রামের শিক্ষক; ইন্ডিয়ান রিপাবলিকান আর্মির চট্টগ্রাম শাখা গড়েন। ১৯৩৩ সালে ধরা পড়ে ১৯৩৪ সালের জানুয়ারিতে ব্রিটিশদের হাতে ফাঁসি হয়।",""],
["Titumir","তিতুমীর","1782–1831","history","Syed_Mir_Nisar_Ali_(Titumir).jpg","",
 "Leader of a peasant uprising against British rule and landlords; famous for his bamboo fort (Bansher Kella).",
 "ব্রিটিশ শাসন ও জমিদারদের বিরুদ্ধে কৃষক বিদ্রোহের নেতা; বাঁশের কেল্লার জন্য বিখ্যাত।",
 "Syed Mir Nisar Ali, from the 24 Parganas, built a bamboo fort at Narkelbaria in 1831. British troops destroyed it with artillery and Titumir was killed.",
 "২৪ পরগনার সৈয়দ মীর নিসার আলী ১৮৩১ সালে নারকেলবাড়িয়ায় বাঁশের কেল্লা গড়েন। ব্রিটিশ বাহিনী কামান দিয়ে তা ধ্বংস করে; তিতুমীর নিহত হন।",""],
["Haji Shariatullah","হাজী শরীয়তুল্লাহ","1781–1840","history","Haji_Shariatullah.jpg","Madaripur",
 "Founder of the Faraizi movement, which organised Bengali Muslim peasants against oppression.",
 "ফরায়েজি আন্দোলনের প্রতিষ্ঠাতা; বাঙালি মুসলিম কৃষকদের অন্যায়ের বিরুদ্ধে সংগঠিত করেন।",
 "From Madaripur, he preached religious reform and peasants' rights in East Bengal; his son Dudu Miyan continued the movement.",
 "মাদারীপুরের সন্তান; পূর্ব বাংলায় ধর্মসংস্কার ও কৃষকের অধিকারের কথা বলেন; তাঁর ছেলে দুদু মিয়া আন্দোলন এগিয়ে নেন।",""],
["Nawab Abdul Latif","নবাব আবদুল লতিফ","1828–1893","history","Twelve_men_of_Bengal_-_Nawab_Abdul_Latif_Khan_Bahadur.jpg","Faridpur",
 "Educationist who promoted modern education among Bengali Muslims in the 19th century.",
 "শিক্ষাবিদ; ঊনবিংশ শতকে বাঙালি মুসলমানদের মধ্যে আধুনিক শিক্ষা ছড়িয়ে দেন।",
 "From Faridpur, he founded the Mohammedan Literary Society in Kolkata in 1863 and urged Muslims to learn English and modern sciences.",
 "ফরিদপুরের সন্তান; ১৮৬৩ সালে কলকাতায় মোহামেডান লিটারারি সোসাইটি প্রতিষ্ঠা করেন এবং মুসলমানদের ইংরেজি ও আধুনিক বিজ্ঞান শিখতে উৎসাহ দেন।",""],
["Khwaja Salimullah","খাজা সলিমুল্লাহ","1871–1915","history","Salimullah.jpg","Dhaka",
 "Nawab of Dhaka who supported the 1905 partition of Bengal and the founding of the Muslim League in Dhaka in 1906.",
 "ঢাকার নবাব; ১৯০৫ সালের বঙ্গভঙ্গ ও ১৯০৬ সালে ঢাকায় মুসলিম লীগ প্রতিষ্ঠায় ভূমিকা রাখেন।",
 "He donated land and money for education in Dhaka; Salimullah Muslim Hall of Dhaka University and Sir Salimullah Medical College bear his name.",
 "ঢাকায় শিক্ষার জন্য জমি ও অর্থ দান করেন; ঢাকা বিশ্ববিদ্যালয়ের সলিমুল্লাহ মুসলিম হল ও স্যার সলিমুল্লাহ মেডিকেল কলেজ তাঁর নামে।",""],
["Isa Khan","ঈশা খাঁ","1529–1599","history","","Kishoreganj",
 "Leader of the Baro-Bhuiyan landlords who resisted Mughal expansion in Bengal from Sonargaon.",
 "সোনারগাঁ থেকে মুঘল সম্প্রসারণের বিরুদ্ধে প্রতিরোধ গড়া বারো-ভূঁইয়াদের নেতা।",
 "Based at Sonargaon and Jangalbari (Kishoreganj), he kept much of eastern Bengal independent of the Mughals until his death in 1599.",
 "সোনারগাঁ ও জঙ্গলবাড়ি (কিশোরগঞ্জ) কেন্দ্র করে ১৫৯৯ সালে মৃত্যুর আগ পর্যন্ত পূর্ব বাংলার বড় অংশ মুঘলদের বাইরে রাখেন।",""],
["Siraj-ud-Daulah","সিরাজউদ্দৌলা","1733–1757","history","Siraj_ud-Daulah.jpg","",
 "Last independent Nawab of Bengal, defeated by the British at Plassey in 1757.",
 "বাংলার শেষ স্বাধীন নবাব; ১৭৫৭ সালে পলাশীতে ব্রিটিশদের কাছে পরাজিত হন।",
 "Grandson of Alivardi Khan, he became Nawab in 1756 and captured Fort William in Kolkata. Betrayed by Mir Jafar at Plassey, he was captured and killed.",
 "আলীবর্দী খানের নাতি; ১৭৫৬ সালে নবাব হয়ে কলকাতার ফোর্ট উইলিয়াম দখল করেন। পলাশীতে মীর জাফরের বিশ্বাসঘাতকতায় ধরা পড়ে নিহত হন।",""],
["Khan Jahan Ali","খান জাহান আলী","–1459","history","","Bagerhat",
 "Saint-ruler who founded the mosque city of Bagerhat, now a UNESCO World Heritage site.",
 "বাগেরহাট মসজিদ নগরীর প্রতিষ্ঠাতা সাধক-শাসক; এটি এখন ইউনেস্কো বিশ্ব ঐতিহ্য।",
 "In the 15th century he built the Sixty Dome Mosque and many tanks and roads around Bagerhat; his tomb there is a place of pilgrimage.",
 "পঞ্চদশ শতকে বাগেরহাটে ষাট গম্বুজ মসজিদ, বহু দিঘি ও রাস্তা নির্মাণ করেন; সেখানে তাঁর মাজার তীর্থস্থান।",""],
["Ishwar Chandra Vidyasagar","ঈশ্বরচন্দ্র বিদ্যাসাগর","1820–1891","social","Ishwarchandra_Vidyasagar.jpg","",
 "Bengali reformer who campaigned for widow remarriage and girls' education and simplified Bangla prose.",
 "বিধবা বিবাহ ও নারীশিক্ষার পক্ষে আন্দোলনকারী বাঙালি সংস্কারক; বাংলা গদ্যকে সহজ করেন।",
 "His campaign helped pass the Hindu Widows' Remarriage Act of 1856. He wrote the Bangla primer 'Borno Porichoy' and opened many schools for girls.",
 "তাঁর আন্দোলনে ১৮৫৬ সালে বিধবা বিবাহ আইন পাস হয়। বাংলা শেখার বই 'বর্ণ পরিচয়' লেখেন এবং মেয়েদের জন্য অনেক স্কুল খোলেন।",""],
["Raja Ram Mohan Roy","রাজা রামমোহন রায়","1772–1833","social","Portrait_of_Raja_Ram_Mohun_Roy,_1833.jpg","",
 "Reformer who campaigned against sati and founded the Brahmo Samaj; called the father of modern India.",
 "সতীদাহ প্রথার বিরুদ্ধে আন্দোলনকারী সংস্কারক ও ব্রাহ্মসমাজের প্রতিষ্ঠাতা; আধুনিক ভারতের জনক বলা হয়।",
 "His efforts helped ban sati in 1829. He promoted modern education, women's rights and a free press, and died in Bristol, England.",
 "তাঁর প্রচেষ্টায় ১৮২৯ সালে সতীদাহ নিষিদ্ধ হয়। আধুনিক শিক্ষা, নারীর অধিকার ও মুক্ত সংবাদপত্রের পক্ষে ছিলেন; ইংল্যান্ডের ব্রিস্টলে মারা যান।",""],
["Michael Madhusudan Dutt","মাইকেল মধুসূদন দত্ত","1824–1873","literature","Michael_Madhusudan_Dutta.jpg","Jashore",
 "Poet who introduced the sonnet and blank verse to Bangla; author of the epic Meghnad Badh Kabya.",
 "বাংলায় সনেট ও অমিত্রাক্ষর ছন্দের প্রবর্তক কবি; মহাকাব্য মেঘনাদ বধ কাব্যের রচয়িতা।",
 "Born in Sagardari, Jashore, he first wrote in English, then transformed Bangla poetry and drama with works like Sharmistha and Ekei Ki Bole Sabhyata.",
 "যশোরের সাগরদাঁড়িতে জন্ম; প্রথমে ইংরেজিতে লিখে পরে শর্মিষ্ঠা ও একেই কি বলে সভ্যতা দিয়ে বাংলা কবিতা ও নাটকে নতুন ধারা আনেন।",""],
["Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","1838–1894","literature","Bankim_Chattapadhyay.jpg","",
 "Novelist of Anandamath and Durgeshnandini; his song 'Vande Mataram' became famous across India.",
 "আনন্দমঠ ও দুর্গেশনন্দিনীর ঔপন্যাসিক; তাঁর 'বন্দে মাতরম' গান সারা ভারতে বিখ্যাত।",
 "He is regarded as the father of the Bangla novel and edited the literary magazine Bangadarshan.",
 "বাংলা উপন্যাসের জনক হিসেবে পরিচিত; সাহিত্য পত্রিকা বঙ্গদর্শন সম্পাদনা করেন।",""],
["Sarat Chandra Chattopadhyay","শরৎচন্দ্র চট্টোপাধ্যায়","1876–1938","literature","Sarat_Chandra_Chattopadhyay_portrait.jpg","",
 "Beloved Bengali novelist of Devdas, Pather Dabi and Srikanta.",
 "দেবদাস, পথের দাবী ও শ্রীকান্তের প্রিয় বাঙালি ঔপন্যাসিক।",
 "His stories of ordinary people, especially women, made him one of the most read and translated Bengali writers.",
 "সাধারণ মানুষ, বিশেষ করে নারীদের গল্প তাঁকে সবচেয়ে পঠিত ও অনূদিত বাঙালি লেখকদের একজন করেছে।",""],
["Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়","1894–1950","literature","Bibhutibhushan_Bandopadhyay.jpg","",
 "Author of Pather Panchali, the novel behind Satyajit Ray's famous film.",
 "পথের পাঁচালীর লেখক; এই উপন্যাস থেকেই সত্যজিৎ রায়ের বিখ্যাত চলচ্চিত্র।",
 "His writing celebrates rural Bengal's nature and childhood; other works include Aparajito and Aranyak.",
 "তাঁর লেখায় গ্রামবাংলার প্রকৃতি ও শৈশব উজ্জ্বল; অন্য রচনার মধ্যে অপরাজিত ও আরণ্যক উল্লেখযোগ্য।",""],
["Manik Bandopadhyay","মানিক বন্দ্যোপাধ্যায়","1908–1956","literature","Manik_Bandopadhyay.jpg","",
 "Novelist of Padma Nadir Majhi (The Boatman of the Padma) and Putul Nacher Itikatha.",
 "পদ্মা নদীর মাঝি ও পুতুল নাচের ইতিকথার ঔপন্যাসিক।",
 "Born in Dumka and raised across Bengal, he wrote with rare psychological depth about poor and marginal people.",
 "দুমকায় জন্ম, বাংলার নানা জায়গায় বড় হয়েছেন; গরিব ও প্রান্তিক মানুষ নিয়ে গভীর মনস্তাত্ত্বিক লেখা লিখেছেন।",""],
["Syed Waliullah","সৈয়দ ওয়ালীউল্লাহ","1922–1971","literature","Syed_Waliullah_in_1956.jpg","Chattogram",
 "Novelist of Lalsalu (Tree Without Roots), a classic of Bangla literature.",
 "লালসালু উপন্যাসের লেখক; বাংলা সাহিত্যের ধ্রুপদি রচনা।",
 "Born in Chattogram, he worked as a diplomat in Paris, where he died in 1971. His other novels include Chander Amabashya and Kando Nodi Kando.",
 "চট্টগ্রামে জন্ম; প্যারিসে কূটনীতিক হিসেবে কাজ করে সেখানেই ১৯৭১ সালে মারা যান। অন্য উপন্যাস: চাঁদের অমাবস্যা, কাঁদো নদী কাঁদো।",""],
["Shaukat Osman","শওকত ওসমান","1917–1998","literature","","",
 "Novelist and satirist; his Janani and Kritadaser Hasi are landmarks of Bangla fiction.",
 "ঔপন্যাসিক ও ব্যঙ্গলেখক; জননী ও ক্রীতদাসের হাসি বাংলা কথাসাহিত্যের মাইলফলক।",
 "A teacher and cultural activist, he wrote against communalism and military rule and received the Ekushey Padak and Independence Award.",
 "শিক্ষক ও সাংস্কৃতিক কর্মী; সাম্প্রদায়িকতা ও সামরিক শাসনের বিরুদ্ধে লিখেছেন, একুশে পদক ও স্বাধীনতা পুরস্কার পেয়েছেন।",""],
["Akhtaruzzaman Elias","আখতারুজ্জামান ইলিয়াস","1943–1997","literature","","Gaibandha",
 "Novelist of Chilekothar Sepai and Khoabnama, among the finest in modern Bangla literature.",
 "চিলেকোঠার সেপাই ও খোয়াবনামার ঔপন্যাসিক; আধুনিক বাংলা সাহিত্যের অন্যতম শ্রেষ্ঠ।",
 "From Gaibandha, he taught Bangla at Jagannath College and wrote about the 1969 uprising and rural Bengal's history and myths.",
 "গাইবান্ধার সন্তান; জগন্নাথ কলেজে বাংলা পড়াতেন। ১৯৬৯-এর গণঅভ্যুত্থান ও গ্রামবাংলার ইতিহাস-পুরাণ নিয়ে লিখেছেন।",""],
["Hasan Azizul Huq","হাসান আজিজুল হক","1939–2021","literature","Hasan_Azizul_Huq.jpg","Rajshahi",
 "Master short-story writer of Atmaja O Ekti Karabi Gachh; taught philosophy at Rajshahi University.",
 "আত্মজা ও একটি করবী গাছের খ্যাতিমান গল্পকার; রাজশাহী বিশ্ববিদ্যালয়ে দর্শন পড়াতেন।",
 "His stories of Partition and rural life earned the Ekushey Padak and Independence Award.",
 "দেশভাগ ও গ্রামজীবনের গল্পের জন্য একুশে পদক ও স্বাধীনতা পুরস্কার পান।",""],
["Selina Hossain","সেলিনা হোসেন","1947–","literature","Selina_Hossain_2019_001.jpg","Rajshahi",
 "Novelist of Hangor Nodi Grenade, about a mother in the Liberation War.",
 "হাঙর নদী গ্রেনেড উপন্যাসের লেখিকা; মুক্তিযুদ্ধে এক মায়ের গল্প।",
 "Born in Rajshahi and raised in Chattogram, she has written many novels on women's lives and Bangladesh's history, and directed the Bangla Academy.",
 "রাজশাহীতে জন্ম, চট্টগ্রামে বড় হয়েছেন; নারীর জীবন ও বাংলাদেশের ইতিহাস নিয়ে বহু উপন্যাস লিখেছেন, বাংলা একাডেমির পরিচালক ছিলেন।","women"],
["Al Mahmud","আল মাহমুদ","1936–2019","literature","Al_Mahmood-Farrukh_Awarded_Person_1995.JPG","Brahmanbaria",
 "Poet of Sonali Kabin, bringing rural Bengal's imagery into modern Bangla poetry.",
 "সোনালি কাবিনের কবি; গ্রামবাংলার চিত্রকল্প আধুনিক বাংলা কবিতায় এনেছেন।",
 "From Brahmanbaria, he was also a journalist and fiction writer; Sonali Kabin (1973) is his most celebrated collection.",
 "ব্রাহ্মণবাড়িয়ার সন্তান; সাংবাদিক ও কথাসাহিত্যিকও ছিলেন। সোনালি কাবিন (১৯৭৩) তাঁর সবচেয়ে খ্যাতিমান কাব্যগ্রন্থ।",""],
["Nirmalendu Goon","নির্মলেন্দু গুণ","1945–","literature","Nirmalendu_Goone_2016.jpg","Netrokona",
 "Popular poet of love and protest, author of Premangshur Rakta Chai.",
 "প্রেম ও প্রতিবাদের জনপ্রিয় কবি; প্রেমাংশুর রক্ত চাই-এর রচয়িতা।",
 "From Netrokona, his simple, direct poems reached a mass readership; he received the Ekushey Padak and Independence Award.",
 "নেত্রকোণার সন্তান; সহজ সরল কবিতা তাঁকে ব্যাপক পাঠকের কাছে পৌঁছে দিয়েছে। একুশে পদক ও স্বাধীনতা পুরস্কার পেয়েছেন।",""],
["Helal Hafiz","হেলাল হাফিজ","1948–2024","literature","Helal_Hafiz_at_Dhaka_Lit_Fest_2017_01_(cropped).jpg","Netrokona",
 "Poet of Je Jole Agun Jole; his line 'now is the best time for youth' is quoted across Bangladesh.",
 "যে জলে আগুন জ্বলে-এর কবি; 'এখন যৌবন যার' লাইনটি সারা বাংলাদেশে উদ্ধৃত হয়।",
 "From Netrokona, he wrote relatively little but each collection became beloved; he received the Ekushey Padak.",
 "নেত্রকোণার সন্তান; কম লিখলেও প্রতিটি বই প্রিয় হয়েছে। একুশে পদক পেয়েছেন।",""],
["Sufia Kamal","সুফিয়া কামাল","1911–1999","social","","Barishal",
 "Poet and women's-rights leader who led the Mahila Parishad and stood for secular, humane values.",
 "কবি ও নারী অধিকার আন্দোলনের নেত্রী; মহিলা পরিষদের নেতৃত্ব দেন, অসাম্প্রদায়িক মানবিক মূল্যবোধের পক্ষে ছিলেন।",
 "Born in Barishal, she wrote poetry from a young age, joined the language movement, and became a moral voice of Bangladesh after independence.",
 "বরিশালে জন্ম; ছোটবেলা থেকে কবিতা লেখেন, ভাষা আন্দোলনে যোগ দেন এবং স্বাধীনতার পর বাংলাদেশের নৈতিক কণ্ঠ হয়ে ওঠেন।","women"],
["Farrukh Ahmad","ফররুখ আহমদ","1918–1974","literature","","Magura",
 "Poet of Saat Sagarer Majhi, blending Islamic imagery with Bengali river life.",
 "সাত সাগরের মাঝি-র কবি; ইসলামি চিত্রকল্পের সঙ্গে বাংলার নদীজীবন মিশিয়েছেন।",
 "From Magura, he worked at Dhaka radio and wrote poetry, songs and children's verse.",
 "মাগুরার সন্তান; ঢাকা বেতারে কাজ করেছেন, কবিতা, গান ও শিশুতোষ ছড়া লিখেছেন।",""],
["Syed Shamsul Haq","সৈয়দ শামসুল হক","1935–2016","literature","Syed_Shamsul_Haque.png","Kurigram",
 "Versatile writer of novels, plays and poems; author of the play Payer Awaj Pawa Jay.",
 "উপন্যাস, নাটক ও কবিতার বহুমুখী লেখক; পায়ের আওয়াজ পাওয়া যায় নাটকের রচয়িতা।",
 "From Kurigram, he wrote in every literary form for six decades and received the Ekushey Padak and Independence Award.",
 "কুড়িগ্রামের সন্তান; ছয় দশক ধরে সাহিত্যের সব শাখায় লিখেছেন, একুশে পদক ও স্বাধীনতা পুরস্কার পেয়েছেন।",""]
];
const PEOPLE_EXTRA2 = [
["Qazi Motahar Hossain","কাজী মোতাহার হোসেন","1897–1981","science","Kaji_Motahar_Hossain.jpg","Kushtia",
 "Scientist, writer and chess player; a National Professor who taught physics and statistics at Dhaka University.",
 "বিজ্ঞানী, লেখক ও দাবাড়ু; জাতীয় অধ্যাপক, ঢাকা বিশ্ববিদ্যালয়ে পদার্থ ও পরিসংখ্যান পড়াতেন।",
 "From Kushtia, he was a founding figure of the Muslim Sahitya Samaj and wrote essays joining science and literature.",
 "কুষ্টিয়ার সন্তান; মুসলিম সাহিত্য সমাজের অন্যতম প্রতিষ্ঠাতা, বিজ্ঞান ও সাহিত্য মিলিয়ে প্রবন্ধ লিখেছেন।",""],
["Jamal Nazrul Islam","জামাল নজরুল ইসলাম","1939–2013","science","Jamal_Nazrul_Islam.jpg","Jhenaidah",
 "Mathematician and cosmologist known for work on the ultimate fate of the universe.",
 "গণিতবিদ ও মহাবিশ্বতাত্ত্বিক; মহাবিশ্বের চূড়ান্ত পরিণতি নিয়ে কাজের জন্য পরিচিত।",
 "From Jhenaidah, he studied at Cambridge, worked with Fred Hoyle, and founded the Research Centre for Mathematical and Physical Sciences at Chittagong University.",
 "ঝিনাইদহের সন্তান; কেমব্রিজে পড়ে ফ্রেড হয়েলের সঙ্গে কাজ করেন এবং চট্টগ্রাম বিশ্ববিদ্যালয়ে গাণিতিক ও ভৌত বিজ্ঞান গবেষণা কেন্দ্র প্রতিষ্ঠা করেন।",""],
["Maqsudul Alam","মাকসুদুল আলম","1954–2014","science","","Faridpur",
 "Scientist who led the sequencing of the jute and rubber plant genomes in Bangladesh.",
 "বাংলাদেশে পাট ও রাবার গাছের জিনোম সিকোয়েন্সিংয়ের নেতৃত্ব দেওয়া বিজ্ঞানী।",
 "From Faridpur, he worked in Hawaii and led Bangladeshi teams that decoded jute's genome in 2010, a landmark for the country's golden fibre.",
 "ফরিদপুরের সন্তান; হাওয়াইয়ে কাজ করে বাংলাদেশি দলের নেতৃত্বে ২০১০ সালে পাটের জিনোম উন্মোচন করেন — সোনালি আঁশের জন্য মাইলফলক।",""],
["Firdausi Qadri","ফিরদৌসী কাদরী","1951–","science","Firdausi_Qadri_-_Sheikh_Hasina_presents_Independence_Award_2023,_Dhaka,_2023-03-23_(PID-0016918)_(cropped).jpg","Dhaka",
 "Immunologist at icddr,b known for cholera vaccine research; Ramon Magsaysay Award winner (2021).",
 "আইসিডিডিআর,বি-র রোগপ্রতিরোধবিদ; কলেরা টিকা গবেষণার জন্য পরিচিত, র‍্যামন ম্যাগসাইসাই পুরস্কার (২০২১) পেয়েছেন।",
 "Her work helped make an affordable oral cholera vaccine usable in poor communities in Bangladesh and beyond.",
 "তাঁর কাজে সাশ্রয়ী মুখে খাওয়ার কলেরা টিকা বাংলাদেশসহ দরিদ্র জনগোষ্ঠীতে ব্যবহারযোগ্য হয়েছে।","women"],
["Senjuti Saha","সেঞ্জুতি সাহা","","science","Senjuti_Saha_Sheikh_Hasina_Awards_Bangamata_Begum_Fazilatun_Nesa_Mujib_Padak_to_Women_and_Football_Team,_Dhaka,_2023-08-08_(PID-0014368)_(cropped).jpg","Dhaka",
 "Microbiologist at the Child Health Research Foundation, working on child pneumonia and COVID-19 genomics.",
 "চাইল্ড হেলথ রিসার্চ ফাউন্ডেশনের অণুজীববিজ্ঞানী; শিশুদের নিউমোনিয়া ও কোভিড-১৯ জিনোম নিয়ে কাজ করেন।",
 "She led the team that first sequenced the SARS-CoV-2 genome in Bangladesh in 2020 and was named in the BBC 100 Women list.",
 "২০২০ সালে বাংলাদেশে প্রথম সার্স-কোভ-২ জিনোম সিকোয়েন্স করা দলের নেতৃত্ব দেন; বিবিসি ১০০ উইমেন তালিকায় নাম এসেছে।","women"],
["Muzharul Islam","মাজহারুল ইসলাম","1923–2012","arts","Muzharul_Islam.jpg","Murshidabad",
 "Architect regarded as the father of modern architecture in Bangladesh.",
 "বাংলাদেশে আধুনিক স্থাপত্যের জনক হিসেবে পরিচিত স্থপতি।",
 "He designed the Dhaka University library and fine arts institute buildings and brought Louis Kahn to design the Jatiya Sangsad Bhaban.",
 "ঢাকা বিশ্ববিদ্যালয়ের গ্রন্থাগার ও চারুকলা ভবনের নকশা করেন এবং জাতীয় সংসদ ভবনের জন্য লুই কানকে আনেন।",""],
["Lalon Shah","লালন শাহ","1774–1890","arts","Fakir_Lalon_Shah.jpg","Kushtia",
 "Baul saint and songwriter whose verses preach humanity beyond religion and caste.",
 "বাউল সাধক ও গীতিকার; তাঁর গানে ধর্ম-বর্ণের ঊর্ধ্বে মানবতার কথা।",
 "He lived at Chheuriya in Kushtia, where his shrine draws devotees; the Lalon festival is held there each year. Rabindranath Tagore helped bring his songs to a wider audience.",
 "কুষ্টিয়ার ছেউড়িয়ায় বাস করতেন, সেখানে তাঁর মাজার ও বার্ষিক লালন উৎসব হয়। রবীন্দ্রনাথ ঠাকুর তাঁর গান বৃহত্তর পাঠকের কাছে পৌঁছে দিতে ভূমিকা রাখেন।",""],
["Hason Raja","হাসন রাজা","1854–1922","arts","হাসন_রাজা_(ঊর্ধাংশ).jpg","Sunamganj",
 "Zamindar-mystic and songwriter of Sunamganj, author of 'Loke bole bole re'.",
 "সুনামগঞ্জের জমিদার-মরমি গীতিকার; 'লোকে বলে বলে রে' গানের রচয়িতা।",
 "His songs of divine love in Sylheti dialect remain beloved; a museum in Sunamganj preserves his memory.",
 "সিলেটি ভাষায় তাঁর মরমি গান আজও প্রিয়; সুনামগঞ্জে তাঁর স্মৃতি জাদুঘর আছে।",""],
["Abbasuddin Ahmed","আব্বাসউদ্দীন আহমদ","1901–1959","arts","Abbasuddin_Ahmed2.jpg","Cooch Behar",
 "Legendary folk singer who popularised bhawaiya and Islamic songs across Bengal.",
 "কিংবদন্তি লোকসংগীতশিল্পী; ভাওয়াইয়া ও ইসলামি গান সারা বাংলায় জনপ্রিয় করেন।",
 "He sang Kazi Nazrul Islam's Islamic songs to fame and recorded hundreds of folk songs; his children Mustafa Zaman Abbasi and Ferdousi Rahman are also noted singers.",
 "কাজী নজরুল ইসলামের ইসলামি গান গেয়ে খ্যাতি পান, শত শত লোকগান রেকর্ড করেন; তাঁর সন্তান মুস্তফা জামান আব্বাসী ও ফেরদৌসী রহমানও খ্যাতিমান শিল্পী।",""],
["Abdul Alim","আবদুল আলিম","1931–1974","arts","","Murshidabad",
 "Folk singer famed for songs like 'Ei je duniya' and 'Naiya re'.",
 "'এই যে দুনিয়া' ও 'নাইয়া রে' গানের জন্য খ্যাতিমান লোকসংগীতশিল্পী।",
 "He recorded over 300 songs, mostly folk, and received the Ekushey Padak posthumously.",
 "তিন শতাধিক গান রেকর্ড করেন, বেশিরভাগই লোকগান; মরণোত্তর একুশে পদক পান।",""],
["Runa Laila","রুনা লাইলা","1952–","arts","Runa_Laila_2023.jpg","Sylhet",
 "Singer celebrated in Bangladesh, India and Pakistan for songs in many languages.",
 "বাংলাদেশ, ভারত ও পাকিস্তানে বহু ভাষার গানের জন্য খ্যাতিমান সংগীতশিল্পী।",
 "Born in Sylhet, she sang playback in Bangla, Urdu and Hindi films and received the Ekushey Padak and Independence Award.",
 "সিলেটে জন্ম; বাংলা, উর্দু ও হিন্দি চলচ্চিত্রে প্লেব্যাক করেছেন, একুশে পদক ও স্বাধীনতা পুরস্কার পেয়েছেন।","women"],
["Sabina Yasmin","সাবিনা ইয়াসমিন","1954–","arts","Sabina_Yasmin_in_2015_(cropped).jpg","Dhaka",
 "Playback singer whose voice defined generations of Bangla film songs.",
 "প্লেব্যাক শিল্পী; তাঁর কণ্ঠ প্রজন্মের পর প্রজন্মের বাংলা চলচ্চিত্রের গানকে সংজ্ঞায়িত করেছে।",
 "She has sung thousands of film and modern songs, including patriotic classics, and received the Ekushey Padak and Independence Award.",
 "দেশাত্মবোধক গানসহ হাজারো চলচ্চিত্র ও আধুনিক গান গেয়েছেন; একুশে পদক ও স্বাধীনতা পুরস্কার পেয়েছেন।","women"],
["Andrew Kishore","এন্ড্রু কিশোর","1955–2020","arts","Andrew_Kishore.jpg","Rajshahi",
 "Playback singer known as the 'playback king' of Bangla cinema.",
 "বাংলা চলচ্চিত্রের 'প্লেব্যাক সম্রাট' নামে পরিচিত সংগীতশিল্পী।",
 "From Rajshahi, he sang in hundreds of films over four decades, including 'Dak Diyachhen Doyal Amare'.",
 "রাজশাহীর সন্তান; চার দশকে শত শত চলচ্চিত্রে গান গেয়েছেন, যার মধ্যে 'ডাক দিয়াছেন দয়াল আমারে' উল্লেখযোগ্য।",""],
["Ayub Bachchu","আইয়ুব বাচ্চু","1962–2018","arts","LRB_Ayub_Bachchu_(cropped).jpg","Chattogram",
 "Rock guitarist and founder of the band LRB; an icon of Bangladeshi band music.",
 "রক গিটারিস্ট ও এলআরবি ব্যান্ডের প্রতিষ্ঠাতা; বাংলাদেশি ব্যান্ড সংগীতের আইকন।",
 "From Chattogram, his songs like 'Sei Tumi' and 'Ferari Mon' remain anthems for generations of listeners.",
 "চট্টগ্রামের সন্তান; 'সেই তুমি' ও 'ফেরারি মন'-এর মতো গান প্রজন্মের পর প্রজন্মের কাছে প্রিয়।",""],
["Zahir Raihan","জহির রায়হান","1935–1972","arts","Zahir_Raihan_(1935–1972).jpg","Feni",
 "Filmmaker and writer; maker of Jibon Theke Neya and the Liberation War documentary Stop Genocide.",
 "চলচ্চিত্রকার ও লেখক; জীবন থেকে নেওয়া এবং মুক্তিযুদ্ধের প্রামাণ্যচিত্র স্টপ জেনোসাইডের নির্মাতা।",
 "From Feni, he disappeared on 30 January 1972 while searching for his brother, the writer Shahidullah Kaiser, a martyred intellectual.",
 "ফেনীর সন্তান; শহীদ বুদ্ধিজীবী ভাই শহীদুল্লা কায়সারকে খুঁজতে গিয়ে ১৯৭২ সালের ৩০ জানুয়ারি নিখোঁজ হন।",""],
["Tareque Masud","তারেক মাসুদ","1956–2011","arts","Tareque_Masud_Syl.jpg","Faridpur",
 "Filmmaker of Matir Moina (The Clay Bird), the first Bangladeshi film to win a Cannes award.",
 "মাটির ময়না চলচ্চিত্রের নির্মাতা; কান পুরস্কার পাওয়া প্রথম বাংলাদেশি চলচ্চিত্র।",
 "From Faridpur, he also made documentaries on the Liberation War. He died in a road accident in 2011.",
 "ফরিদপুরের সন্তান; মুক্তিযুদ্ধ নিয়ে প্রামাণ্যচিত্রও বানিয়েছেন। ২০১১ সালে সড়ক দুর্ঘটনায় মারা যান।",""],
["SM Sultan","এস এম সুলতান","1923–1994","arts","","Narail",
 "Painter of muscular farmers and rural Bengal, celebrated as a master of Bangladeshi art.",
 "পেশিবহুল কৃষক ও গ্রামবাংলার চিত্রশিল্পী; বাংলাদেশি শিল্পের গুরু হিসেবে খ্যাত।",
 "From Narail, Sheikh Mohammed Sultan lived simply by the Chitra river and founded an art school for children there.",
 "নড়াইলের শেখ মোহাম্মদ সুলতান চিত্রা নদীর ধারে সরল জীবন যাপন করতেন এবং সেখানে শিশুদের জন্য শিল্প বিদ্যালয় গড়েন।",""],
["Quamrul Hassan","কামরুল হাসান","1921–1988","arts","Quamrul_Hassan.jpg","Dhaka",
 "Artist known as 'Potua', famous for folk-style paintings and the 1971 poster of Yahya Khan.",
 "'পটুয়া' নামে পরিচিত শিল্পী; লোকশৈলীর ছবি ও ১৯৭১ সালের ইয়াহিয়া খানের পোস্টারের জন্য বিখ্যাত।",
 "He designed the monogram of Bangladesh Bank and worked for children's art education through Kochi Kanchar Mela.",
 "বাংলাদেশ ব্যাংকের মনোগ্রামের নকশা করেন এবং কচি কাঁচার মেলার মাধ্যমে শিশুদের শিল্পশিক্ষায় কাজ করেন।",""],
["Ferdousi Priyabhashini","ফেরদৌসী প্রিয়ভাষিণী","1947–2018","social","Ferdousi_Priyabhashini_(1).jpg","Khulna",
 "Sculptor and Birangana who publicly testified about wartime sexual violence, breaking a long silence.",
 "ভাস্কর ও বীরাঙ্গনা; যুদ্ধকালীন যৌন সহিংসতা নিয়ে প্রকাশ্যে সাক্ষ্য দিয়ে দীর্ঘ নীরবতা ভাঙেন।",
 "From Khulna, she was held captive in 1971 and later became a sculptor using natural materials; she received the Independence Award.",
 "খুলনার সন্তান; ১৯৭১ সালে বন্দি ছিলেন, পরে প্রাকৃতিক উপকরণে ভাস্কর্য গড়েন। স্বাধীনতা পুরস্কার পেয়েছেন।","women"],
["Aly Zaker","আলী যাকের","1944–2020","arts","Aly-Zaker.jpg","Chattogram",
 "Actor and theatre personality of Nagorik Natya Sampradaya; a freedom fighter in 1971.",
 "নাগরিক নাট্য সম্প্রদায়ের অভিনেতা ও নাট্যব্যক্তিত্ব; ১৯৭১ সালে মুক্তিযোদ্ধা ছিলেন।",
 "His stage roles in Dewan Gazir Kissa and Galileo, and TV acting, made him a beloved cultural figure; he received the Ekushey Padak.",
 "দেওয়ান গাজীর কিস্সা ও গ্যালিলিও নাটক এবং টিভি অভিনয় তাঁকে প্রিয় সাংস্কৃতিক ব্যক্তিত্ব করেছে; একুশে পদক পেয়েছেন।",""],
["Asaduzzaman Noor","আসাদুজ্জামান নূর","1946–","arts","Asaduzzaman_Noor_-_Kolkata_2016-02-02_0545_(cropped).JPG","Nilphamari",
 "Actor loved as Baker Bhai in Kothao Keu Nei; later a minister and cultural organiser.",
 "কোথাও কেউ নেই-এর বাকের ভাই হিসেবে প্রিয় অভিনেতা; পরে মন্ত্রী ও সাংস্কৃতিক সংগঠক।",
 "From Nilphamari, he is a leading figure of Nagorik theatre and served as cultural affairs minister.",
 "নীলফামারীর সন্তান; নাগরিক নাট্যদলের অগ্রণী ব্যক্তিত্ব এবং সংস্কৃতি বিষয়ক মন্ত্রী ছিলেন।",""],
["Humayun Faridi","হুমায়ুন ফরীদি","1952–2012","arts","","Dhaka",
 "Actor famed for villain and character roles on stage, TV and film.",
 "মঞ্চ, টিভি ও চলচ্চিত্রে খলনায়ক ও চরিত্রাভিনয়ের জন্য খ্যাতিমান অভিনেতা।",
 "A freedom fighter in 1971 and Dhaka University student, he became one of the most versatile actors of his generation.",
 "১৯৭১ সালে মুক্তিযোদ্ধা ও ঢাকা বিশ্ববিদ্যালয়ের ছাত্র ছিলেন; প্রজন্মের অন্যতম বহুমুখী অভিনেতা হন।",""],
["Shakib Al Hasan","সাকিব আল হাসান","1987–","sports","Shakib_Al_Hasan_(4)_(cropped).jpg","Magura",
 "Cricketer regarded as Bangladesh's greatest all-rounder; former national captain in all formats.",
 "বাংলাদেশের সর্বকালের সেরা অলরাউন্ডার হিসেবে বিবেচিত ক্রিকেটার; সব ফরম্যাটে সাবেক জাতীয় অধিনায়ক।",
 "From Magura, he has repeatedly topped the ICC all-rounder rankings and starred in World Cups with bat and ball.",
 "মাগুরার সন্তান; বারবার আইসিসি অলরাউন্ডার র‍্যাঙ্কিংয়ের শীর্ষে থেকেছেন এবং বিশ্বকাপে ব্যাটে-বলে উজ্জ্বল ছিলেন।",""],
["Tamim Iqbal","তামিম ইকবাল","1989–","sports","Tamim_Iqbal_Khan.jpg","Chattogram",
 "Opening batter and former ODI captain; among Bangladesh's highest run-scorers.",
 "ওপেনিং ব্যাটার ও সাবেক ওয়ানডে অধিনায়ক; বাংলাদেশের সর্বোচ্চ রান সংগ্রাহকদের একজন।",
 "From Chattogram's famous Iqbal family, he scored a Test century at Lord's in 2010, a landmark for Bangladesh cricket.",
 "চট্টগ্রামের বিখ্যাত ইকবাল পরিবারের সন্তান; ২০১০ সালে লর্ডসে টেস্ট সেঞ্চুরি করেন, যা বাংলাদেশ ক্রিকেটের মাইলফলক।",""],
["Mushfiqur Rahim","মুশফিকুর রহিম","1988–","sports","Mushfiqur_Rahim_2024_(cropped).jpg","Bogura",
 "Wicketkeeper-batter and former captain; first Bangladeshi to score a Test double century.",
 "উইকেটকিপার-ব্যাটার ও সাবেক অধিনায়ক; টেস্টে ডাবল সেঞ্চুরি করা প্রথম বাংলাদেশি।",
 "From Bogura, his double centuries against Sri Lanka (2013) and Zimbabwe (2018) are landmarks of Bangladesh batting.",
 "বগুড়ার সন্তান; শ্রীলঙ্কা (২০১৩) ও জিম্বাবুয়ের (২০১৮) বিপক্ষে ডাবল সেঞ্চুরি বাংলাদেশের ব্যাটিংয়ের মাইলফলক।",""],
["Mashrafe Mortaza","মাশরাফি বিন মোর্ত্তজা","1983–","sports","Mashrafe_conference_3.jpg","Narail",
 "Fast bowler and inspirational ODI captain who led Bangladesh to the 2015 World Cup quarter-final.",
 "ফাস্ট বোলার ও অনুপ্রেরণাদায়ী ওয়ানডে অধিনায়ক; ২০১৫ বিশ্বকাপের কোয়ার্টার ফাইনালে বাংলাদেশকে নেতৃত্ব দেন।",
 "From Narail, he overcame repeated knee surgeries to become the face of Bangladesh cricket's rise.",
 "নড়াইলের সন্তান; বারবার হাঁটুর অস্ত্রোপচার কাটিয়ে বাংলাদেশ ক্রিকেটের উত্থানের মুখ হয়ে ওঠেন।",""],
["Mustafizur Rahman","মুস্তাফিজুর রহমান","1995–","sports","Mustafizur_Rahman_(4)_(cropped).jpg","Satkhira",
 "Left-arm fast bowler famous for his cutters; starred on debut against India in 2015.",
 "কাটারের জন্য বিখ্যাত বাঁহাতি ফাস্ট বোলার; ২০১৫ সালে ভারতের বিপক্ষে অভিষেকেই উজ্জ্বল।",
 "From Satkhira, he took five wickets on ODI debut and has played in the IPL and other leagues worldwide.",
 "সাতক্ষীরার সন্তান; ওয়ানডে অভিষেকে পাঁচ উইকেট নেন এবং আইপিএলসহ বিশ্বের নানা লিগে খেলেছেন।",""],
["Kazi Salahuddin","কাজী সালাউদ্দিন","1953–","sports","Kazi_Salahuddin,_Ganabhaban_Dhaka_2016-06-28_(cropped).jpg","Dhaka",
 "Footballer of the 1970s–80s and long-time president of the Bangladesh Football Federation.",
 "১৯৭০–৮০ দশকের ফুটবলার এবং বাংলাদেশ ফুটবল ফেডারেশনের দীর্ঘদিনের সভাপতি।",
 "A star striker for Mohammedan and the national team, he was the first Bangladeshi footballer to play professionally abroad, in Hong Kong.",
 "মোহামেডান ও জাতীয় দলের তারকা স্ট্রাইকার; হংকংয়ে পেশাদার ফুটবল খেলা প্রথম বাংলাদেশি।",""],
["Monem Munna","মোনেম মুন্না","1966–2005","sports","","Narayanganj",
 "Defender and captain remembered as one of Bangladesh's finest footballers.",
 "ডিফেন্ডার ও অধিনায়ক; বাংলাদেশের সেরা ফুটবলারদের একজন হিসেবে স্মরণীয়।",
 "From Narayanganj, he captained Abahani and the national team; he died young in 2005.",
 "নারায়ণগঞ্জের সন্তান; আবাহনী ও জাতীয় দলের অধিনায়ক ছিলেন; ২০০৫ সালে অল্প বয়সে মারা যান।",""],
["Niaz Murshed","নিয়াজ মোরশেদ","1966–","sports","","Dhaka",
 "First chess grandmaster of Bangladesh (1987) and South Asia's first grandmaster.",
 "বাংলাদেশের প্রথম দাবা গ্র্যান্ডমাস্টার (১৯৮৭) এবং দক্ষিণ এশিয়ার প্রথম গ্র্যান্ডমাস্টার।",
 "He won the national chess championship many times and represented Bangladesh at Chess Olympiads.",
 "বহুবার জাতীয় দাবা চ্যাম্পিয়ন হয়েছেন এবং দাবা অলিম্পিয়াডে বাংলাদেশের প্রতিনিধিত্ব করেছেন।",""],
["Rani Hamid","রাণী হামিদ","1944–","sports","Rani_Hamid_Photo_(cropped).JPG","Sylhet",
 "Woman International Master of chess; won the British Women's Championship in 1983, 1985 and 1989.",
 "নারী আন্তর্জাতিক দাবা মাস্টার; ১৯৮৩, ১৯৮৫ ও ১৯৮৯ সালে ব্রিটিশ মহিলা চ্যাম্পিয়নশিপ জেতেন।",
 "From Sylhet, she dominated Bangladesh women's chess for decades and received the Ekushey Padak.",
 "সিলেটের সন্তান; দশকের পর দশক বাংলাদেশের নারী দাবায় আধিপত্য করেছেন, একুশে পদক পেয়েছেন।","women"],
["Siddikur Rahman","সিদ্দিকুর রহমান","1984–","sports","","Madaripur",
 "Golfer who became the first Bangladeshi to win on the Asian Tour.",
 "এশিয়ান ট্যুরে জেতা প্রথম বাংলাদেশি গলফার।",
 "From Madaripur, he rose from being a ball boy at Kurmitola Golf Club to winning the Brunei Open in 2010 and the Hero Indian Open in 2013.",
 "মাদারীপুরের সন্তান; কুর্মিটোলা গলফ ক্লাবের বলবয় থেকে উঠে ২০১০ সালে ব্রুনাই ওপেন ও ২০১৩ সালে হিরো ইন্ডিয়ান ওপেন জেতেন।",""],
["Ruman Shana","রোমান সানা","1995–","sports","","Khulna",
 "Archer who won bronze at the 2019 World Archery Championships, a first for Bangladesh.",
 "তীরন্দাজ; ২০১৯ বিশ্ব তীরন্দাজ চ্যাম্পিয়নশিপে ব্রোঞ্জ জেতেন, বাংলাদেশের জন্য প্রথম।",
 "From Khulna, he also won gold at the 2019 Asia Cup and represented Bangladesh at the Tokyo Olympics.",
 "খুলনার সন্তান; ২০১৯ এশিয়া কাপে স্বর্ণ জেতেন এবং টোকিও অলিম্পিকে বাংলাদেশের প্রতিনিধিত্ব করেন।",""],
["Brojen Das","ব্রজেন দাস","1927–1998","sports","Brojen_das.jpg","Munshiganj",
 "Swimmer who crossed the English Channel six times in the 1950s–60s.",
 "সাঁতারু; ১৯৫০–৬০ দশকে ছয়বার ইংলিশ চ্যানেল পাড়ি দেন।",
 "From Munshiganj, he was the first Asian to swim the Channel and later coached swimming in Bangladesh.",
 "মুন্সীগঞ্জের সন্তান; চ্যানেল পাড়ি দেওয়া প্রথম এশীয়, পরে বাংলাদেশে সাঁতার প্রশিক্ষক ছিলেন।",""],
["Ila Mitra","ইলা মিত্র","1925–2002","social","Ila_Mitra_(cropped).jpg","Chapainawabganj",
 "Leader of the Tebhaga peasant movement in Nachol; tortured in prison in 1950, she became a symbol of resistance.",
 "নাচোলে তেভাগা কৃষক আন্দোলনের নেত্রী; ১৯৫০ সালে কারাগারে নির্যাতিত হয়ে প্রতিরোধের প্রতীক হন।",
 "She organised Santal peasants for a fair share of the harvest and later served as a legislator in West Bengal.",
 "সাঁওতাল কৃষকদের ফসলের ন্যায্য ভাগের জন্য সংগঠিত করেন; পরে পশ্চিমবঙ্গের বিধায়ক হন।","women"],
["Anwara Bahar Chowdhury","আনোয়ারা বাহার চৌধুরী","1919–1987","social","","Feni",
 "Educationist and writer who worked for girls' education; a pioneer among Bengali Muslim women.",
 "শিক্ষাবিদ ও লেখিকা; মেয়েদের শিক্ষার জন্য কাজ করেছেন, বাঙালি মুসলিম নারীদের অগ্রদূত।",
 "From Feni, she taught at schools and colleges and wrote essays and children's books; she joined the language movement.",
 "ফেনীর সন্তান; স্কুল-কলেজে পড়িয়েছেন, প্রবন্ধ ও শিশুতোষ বই লিখেছেন; ভাষা আন্দোলনে যোগ দেন।","women"],
["Irene Khan","আইরিন খান","1956–","social","Irene-Khan-PIA_(cropped).jpg","Dhaka",
 "Human-rights leader; first woman and first Asian Secretary General of Amnesty International (2001–2009).",
 "মানবাধিকার নেত্রী; অ্যামনেস্টি ইন্টারন্যাশনালের প্রথম নারী ও প্রথম এশীয় মহাসচিব (২০০১–২০০৯)।",
 "Born in Dhaka, she later led the International Development Law Organization and works on freedom of expression.",
 "ঢাকায় জন্ম; পরে ইন্টারন্যাশনাল ডেভেলপমেন্ট ল অর্গানাইজেশনের নেতৃত্ব দেন এবং মতপ্রকাশের স্বাধীনতা নিয়ে কাজ করেন।","women"],
["Zafrullah Chowdhury","জাফরুল্লাহ চৌধুরী","1941–2023","social","","Chattogram",
 "Physician and founder of Gonoshasthaya Kendra, bringing low-cost healthcare to the poor.",
 "চিকিৎসক ও গণস্বাস্থ্য কেন্দ্রের প্রতিষ্ঠাতা; গরিবের জন্য সাশ্রয়ী স্বাস্থ্যসেবা পৌঁছে দেন।",
 "He set up a field hospital during the Liberation War and campaigned for the 1982 national drug policy favouring essential generic medicines.",
 "মুক্তিযুদ্ধে ফিল্ড হাসপাতাল গড়েন এবং অত্যাবশ্যক জেনেরিক ওষুধের পক্ষে ১৯৮২ সালের জাতীয় ওষুধ নীতির জন্য আন্দোলন করেন।",""],
["Abdullah Abu Sayeed","আব্দুল্লাহ আবু সায়ীদ","1939–","social","Abdullah_Abu_Sayeed_(cropped).jpg","Dhaka",
 "Teacher and founder of Bishwa Sahitya Kendra, promoting reading among students across Bangladesh.",
 "শিক্ষক ও বিশ্বসাহিত্য কেন্দ্রের প্রতিষ্ঠাতা; সারা বাংলাদেশে শিক্ষার্থীদের মধ্যে পাঠাভ্যাস ছড়িয়ে দেন।",
 "His TV programme 'Soptoborna' and book-reading movement inspired generations; he received the Ramon Magsaysay Award in 2004.",
 "তাঁর টিভি অনুষ্ঠান 'সপ্তবর্ণা' ও বইপড়া আন্দোলন প্রজন্মকে অনুপ্রাণিত করেছে; ২০০৪ সালে র‍্যামন ম্যাগসাইসাই পুরস্কার পান।",""]
];
/* Category + longer bio + home district for the original 27 people */
const PEOPLE_META = {
 "Sheikh Mujibur Rahman":["politics","Gopalganj","Born in Tungipara, Gopalganj, he joined politics as a student, led the Six-Point Movement of 1966 and the Awami League's 1970 election victory. After independence he became Prime Minister in 1972.","গোপালগঞ্জের টুঙ্গিপাড়ায় জন্ম; ছাত্রজীবন থেকে রাজনীতিতে, ১৯৬৬ সালের ছয় দফা আন্দোলন ও ১৯৭০ সালের নির্বাচনে আওয়ামী লীগের বিজয়ে নেতৃত্ব দেন। স্বাধীনতার পর ১৯৭২ সালে প্রধানমন্ত্রী হন।",""],
 "Ziaur Rahman":["politics","Bogura","Born in Bogura, he was a major in 1971 and sector commander in Chattogram. He became army chief in 1975 and President in 1977, introducing multi-party politics.","বগুড়ায় জন্ম; ১৯৭১ সালে মেজর ও চট্টগ্রামে সেক্টর কমান্ডার ছিলেন। ১৯৭৫ সালে সেনাপ্রধান ও ১৯৭৭ সালে রাষ্ট্রপতি হয়ে বহুদলীয় রাজনীতি চালু করেন।",""],
 "Khaleda Zia":["politics","Feni","Born in Dinajpur to a family from Feni, she entered politics after her husband Ziaur Rahman's assassination in 1981 and led the BNP through the anti-Ershad movement.","দিনাজপুরে জন্ম, পরিবার ফেনীর; ১৯৮১ সালে স্বামী জিয়াউর রহমান হত্যার পর রাজনীতিতে আসেন এবং এরশাদবিরোধী আন্দোলনে বিএনপির নেতৃত্ব দেন।","women"],
 "Rabindranath Tagore":["literature","Kushtia","His family's estate at Shilaidaha in Kushtia inspired many poems and stories; the Tagore lodge there is now a museum.","কুষ্টিয়ার শিলাইদহে পারিবারিক জমিদারি তাঁর বহু কবিতা ও গল্পের প্রেরণা; সেখানকার ঠাকুর বাড়ি এখন জাদুঘর।",""],
 "Kazi Nazrul Islam":["literature","Cumilla","He married Pramila Devi of Cumilla, served in the British Indian Army, and was jailed for his poem 'Anandamoyeer Agamone'. In 1972 he was brought to Dhaka as national poet.","কুমিল্লার প্রমীলা দেবীকে বিয়ে করেন, ব্রিটিশ ভারতীয় সেনাবাহিনীতে ছিলেন এবং 'আনন্দময়ীর আগমনে' কবিতার জন্য জেল খাটেন। ১৯৭২ সালে জাতীয় কবি হিসেবে তাঁকে ঢাকায় আনা হয়।",""],
 "Begum Rokeya":["social","Rangpur","Born in Pairaband, Rangpur, she learned to read secretly and later founded the Sakhawat Memorial Girls' School in Kolkata in 1911.","রংপুরের পায়রাবন্দে জন্ম; লুকিয়ে পড়তে শেখেন এবং ১৯১১ সালে কলকাতায় সাখাওয়াত মেমোরিয়াল গার্লস স্কুল প্রতিষ্ঠা করেন।","women"],
 "Zainul Abedin":["arts","Mymensingh","Born in Mymensingh, he also founded the folk museum at Sonargaon and the Zainul Abedin Sangrahashala in his home town.","ময়মনসিংহে জন্ম; সোনারগাঁয়ে লোকশিল্প জাদুঘর ও নিজ শহরে জয়নুল আবেদিন সংগ্রহশালা প্রতিষ্ঠা করেন।",""],
 "Jahanara Imam":["social","Murshidabad","Her 'Ekattorer Dinguli' is among the most read Liberation War memoirs; she led the Ghatak Dalal Nirmul Committee in the 1990s.","তাঁর 'একাত্তরের দিনগুলি' মুক্তিযুদ্ধের সবচেয়ে পঠিত স্মৃতিকথার একটি; ১৯৯০-এর দশকে ঘাতক দালাল নির্মূল কমিটির নেতৃত্ব দেন।","women"],
 "Muhammad Yunus":["social","Chattogram","Born in Chattogram, he taught economics at Chittagong University, where experiments lending tiny sums to poor women led to Grameen Bank in 1983.","চট্টগ্রামে জন্ম; চট্টগ্রাম বিশ্ববিদ্যালয়ে অর্থনীতি পড়াতেন, সেখানে দরিদ্র নারীদের ক্ষুদ্র ঋণের পরীক্ষা থেকে ১৯৮৩ সালে গ্রামীণ ব্যাংক হয়।",""],
 "Fazle Hasan Abed":["social","Habiganj","From Habiganj, he left a corporate job to start BRAC in 1972; BRAC's schools, health workers and microfinance now reach millions.","হবিগঞ্জের সন্তান; চাকরি ছেড়ে ১৯৭২ সালে ব্র্যাক শুরু করেন; ব্র্যাকের স্কুল, স্বাস্থ্যকর্মী ও ক্ষুদ্রঋণ এখন কোটি মানুষের কাছে পৌঁছায়।",""],
 "Humayun Ahmed":["literature","Netrokona","Born in Netrokona, he taught chemistry at Dhaka University before becoming a full-time writer; his Eid TV dramas were national events.","নেত্রকোণায় জন্ম; ঢাকা বিশ্ববিদ্যালয়ে রসায়ন পড়িয়ে পরে পূর্ণকালীন লেখক হন; তাঁর ঈদের টিভি নাটক ছিল জাতীয় আয়োজন।",""],
 "Shamsur Rahman":["literature","Dhaka","Born in Dhaka, he edited the daily Dainik Bangla and wrote over sixty poetry collections.","ঢাকায় জন্ম; দৈনিক বাংলার সম্পাদক ছিলেন এবং ষাটের বেশি কাব্যগ্রন্থ লিখেছেন।",""],
 "Sheikh Hasina":["politics","Gopalganj","Born in Tungipara, Gopalganj, she survived the 1975 killings as she was abroad, returned in 1981 to lead the Awami League, and governed for over two decades in total.","গোপালগঞ্জের টুঙ্গিপাড়ায় জন্ম; বিদেশে থাকায় ১৯৭৫ সালের হত্যাকাণ্ড থেকে বেঁচে যান, ১৯৮১ সালে ফিরে আওয়ামী লীগের নেতৃত্ব নেন এবং মোট দুই দশকের বেশি শাসন করেন।","women"],
 "A. K. Fazlul Huq":["politics","Barishal","Born in Barishal, he was the first premier of Bengal (1937–1943) and later governor of East Pakistan.","বরিশালে জন্ম; বাংলার প্রথম প্রধানমন্ত্রী (১৯৩৭–১৯৪৩) এবং পরে পূর্ব পাকিস্তানের গভর্নর ছিলেন।",""],
 "Abdul Hamid Khan Bhashani":["politics","Sirajganj","Born in Sirajganj, he led peasant movements in Assam and Bengal and the 1952 language movement's early phase; his tomb is at Santosh, Tangail.","সিরাজগঞ্জে জন্ম; আসাম ও বাংলায় কৃষক আন্দোলন এবং ভাষা আন্দোলনের প্রাথমিক পর্বে নেতৃত্ব দেন; টাঙ্গাইলের সন্তোষে তাঁর মাজার।",""],
 "Tajuddin Ahmad":["politics","Gazipur","From Gazipur, he was a close associate of Sheikh Mujibur Rahman and finance minister after independence.","গাজীপুরের সন্তান; শেখ মুজিবুর রহমানের ঘনিষ্ঠ সহযোগী এবং স্বাধীনতার পর অর্থমন্ত্রী ছিলেন।",""],
 "Syed Nazrul Islam":["politics","Kishoreganj","From Kishoreganj, he was a lawyer and Awami League vice-president who held the presidency in Mujib's absence in 1971.","কিশোরগঞ্জের সন্তান; আইনজীবী ও আওয়ামী লীগের সহসভাপতি, ১৯৭১ সালে মুজিবের অনুপস্থিতিতে রাষ্ট্রপতির দায়িত্ব পালন করেন।",""],
 "Mohiuddin Jahangir":["politics","Barishal","From Barishal, he escaped from Pakistan to join the war and commanded a sub-sector in the northwest.","বরিশালের সন্তান; পাকিস্তান থেকে পালিয়ে যুদ্ধে যোগ দেন এবং উত্তর-পশ্চিমে একটি সাব-সেক্টরের নেতৃত্ব দেন।",""],
 "Jasimuddin":["literature","Faridpur","From Faridpur, he collected folk songs and tales across Bengal; his village home and grave are at Ambikapur.","ফরিদপুরের সন্তান; সারা বাংলায় লোকগান ও লোককথা সংগ্রহ করেন; আম্বিকাপুরে তাঁর বাড়ি ও কবর।",""],
 "Sukanta Bhattacharya":["literature","Kolkata","Born in Kolkata, he edited the daily Swadhinata's Kishore Sabha page and died of tuberculosis at twenty.","কলকাতায় জন্ম; দৈনিক স্বাধীনতার কিশোর সভা পাতা সম্পাদনা করতেন, বিশ বছর বয়সে যক্ষ্মায় মারা যান।",""],
 "Satyajit Ray":["arts","Kishoreganj","His grandfather Upendrakishore and father Sukumar Ray were from Masua, Kishoreganj; the family home there is preserved.","তাঁর দাদা উপেন্দ্রকিশোর ও বাবা সুকুমার রায় কিশোরগঞ্জের মসুয়ার; সেখানে পারিবারিক বাড়ি সংরক্ষিত আছে।",""],
 "Ritwik Ghatak":["arts","Dhaka","Born in Dhaka, he studied at Rajshahi and worked in theatre with the IPTA before making films.","ঢাকায় জন্ম; রাজশাহীতে পড়াশোনা করে চলচ্চিত্রের আগে আইপিটিএ-র সঙ্গে নাটকে কাজ করেন।",""],
 "Qudrat-i-Khuda":["science","Birbhum","A chemist trained in London, he directed the science laboratory in Dhaka and chaired the 1974 education commission.","লন্ডনে প্রশিক্ষিত রসায়নবিদ; ঢাকার বিজ্ঞান গবেষণাগারের পরিচালক ছিলেন এবং ১৯৭৪ সালের শিক্ষা কমিশনের সভাপতি হন।",""],
 "Jagadish Chandra Bose":["science","Munshiganj","Born in Bikrampur, Munshiganj, he founded the Bose Institute in Kolkata in 1917.","মুন্সীগঞ্জের বিক্রমপুরে জন্ম; ১৯১৭ সালে কলকাতায় বসু বিজ্ঞান মন্দির প্রতিষ্ঠা করেন।",""],
 "Satyendra Nath Bose":["science","Dhaka","He taught at Dhaka University from 1921 to 1945; his 1924 paper, translated by Einstein, founded quantum statistics.","১৯২১ থেকে ১৯৪৫ সাল পর্যন্ত ঢাকা বিশ্ববিদ্যালয়ে পড়ান; আইনস্টাইনের অনুবাদ করা তাঁর ১৯২৪ সালের গবেষণাপত্র কোয়ান্টাম পরিসংখ্যানের ভিত্তি।",""],
 "Fazlur Rahman Khan":["science","Dhaka","Born in Dhaka, he studied in the USA and joined Skidmore, Owings & Merrill in Chicago; his tubular design made supertall buildings economical.","ঢাকায় জন্ম; আমেরিকায় পড়ে শিকাগোর স্কিডমোর, ওউইংস অ্যান্ড মেরিলে যোগ দেন; তাঁর টিউবুলার নকশা অতি উঁচু ভবনকে সাশ্রয়ী করে।",""],
 "Anisuzzaman":["literature","Dhaka","A language-movement veteran and Dhaka University professor, he researched old Bangla manuscripts and received the Padma Bhushan from India.","ভাষা আন্দোলনের কর্মী ও ঢাকা বিশ্ববিদ্যালয়ের অধ্যাপক; প্রাচীন বাংলা পাণ্ডুলিপি নিয়ে গবেষণা করেন এবং ভারতের পদ্মভূষণ পান।",""]
};
PEOPLE.forEach(p => { const m = PEOPLE_META[p.en]; if (m) { p.cat = m[0]; p.from = m[1]; p.longEn = m[2]; p.longBn = m[3]; p.tags = m[4] ? m[4].split(" ") : []; } });
[...PEOPLE_EXTRA, ...PEOPLE_EXTRA2].forEach(r => PEOPLE.push({
  en: r[0], bn: r[1], years: r[2], cat: r[3], img: r[4] || undefined, from: r[5],
  bioEn: r[6], bioBn: r[7], longEn: r[8], longBn: r[9], tags: r[10] ? r[10].split(" ") : []
}));
PEOPLE.push({ en: "Tarique Rahman", bn: "তারেক রহমান", years: "1967–", cat: "politics", from: "Bogura",
  bioEn: "Eldest son of President Ziaur Rahman and Prime Minister Khaleda Zia. After 17 years in exile in London he returned to Bangladesh on 25 December 2025, became BNP chairman in January 2026, and Prime Minister on 17 February 2026 after the BNP won the parliamentary election.",
  bioBn: "রাষ্ট্রপতি জিয়াউর রহমান ও প্রধানমন্ত্রী খালেদা জিয়ার বড় ছেলে। লন্ডনে ১৭ বছর নির্বাসনের পর ২০২৫ সালের ২৫ ডিসেম্বর দেশে ফেরেন, ২০২৬ সালের জানুয়ারিতে বিএনপির চেয়ারম্যান হন এবং বিএনপি সংসদ নির্বাচনে জেতার পর ২০২৬ সালের ১৭ ফেব্রুয়ারি প্রধানমন্ত্রী হন।",
  longEn: "Born in Dhaka on 20 November 1967, he studied at Dhaka University and entered BNP politics in the 1990s, becoming senior joint secretary general in 2002. Arrested in 2007, he left for London in 2008 and led the party as acting chairman from exile from 2018. His mother Khaleda Zia died five days after his homecoming.",
  longBn: "১৯৬৭ সালের ২০ নভেম্বর ঢাকায় জন্ম। ঢাকা বিশ্ববিদ্যালয়ে পড়েন এবং ১৯৯০-এর দশকে বিএনপির রাজনীতিতে আসেন; ২০০২ সালে সিনিয়র যুগ্ম মহাসচিব হন। ২০০৭ সালে গ্রেপ্তার হন, ২০০৮ সালে লন্ডনে যান এবং ২০১৮ সাল থেকে নির্বাসন থেকে ভারপ্রাপ্ত চেয়ারম্যান হিসেবে দল পরিচালনা করেন। দেশে ফেরার পাঁচ দিন পর তাঁর মা খালেদা জিয়া মারা যান।",
  tags: [] });

/* Aliases / short names / known-as, so partial and nickname searches work.
   Keyed by English name. BN + EN. */
const PEOPLE_ALIASES = {
  "Sheikh Mujibur Rahman": ["বঙ্গবন্ধু","Bangabandhu","মুজিব","Mujib","জাতির পিতা","Father of the Nation","শেখ মুজিব"],
  "Ziaur Rahman": ["জিয়া","Zia","শহীদ জিয়া","Shaheed Zia","জিয়াউর"],
  "Khaleda Zia": ["খালেদা","Khaleda","বেগম জিয়া","Begum Zia","দেশনেত্রী","খালেদা জিয়ার"],
  "Tarique Rahman": ["তারেক","Tarique","তারেক জিয়া","Tarique Zia"],
  "Sheikh Hasina": ["হাসিনা","Hasina","শেখ হাসিনার"],
  "Rabindranath Tagore": ["রবীন্দ্রনাথ","কবিগুরু","Rabindranath","Kobiguru","বিশ্বকবি"],
  "Kazi Nazrul Islam": ["নজরুল","Nazrul","বিদ্রোহী কবি","জাতীয় কবি","national poet"],
  "Begum Rokeya": ["রোকেয়া","Rokeya"],
  "Shakib Al Hasan": ["সাকিব","Shakib"],
  "Muhammad Yunus": ["ইউনূস","Yunus","গ্রামীণ ব্যাংক","Grameen Bank founder","নোবেল বিজয়ী"],
  "Fazle Hasan Abed": ["ব্র্যাক প্রতিষ্ঠাতা","BRAC founder","আবেদ"],
  "Humayun Ahmed": ["হুমায়ূন","Humayun","হিমু"],
  "A. K. Fazlul Huq": ["শেরে বাংলা","Sher-e-Bangla","ফজলুল হক"],
  "Abdul Hamid Khan Bhashani": ["ভাসানী","Bhashani","মওলানা ভাসানী"],
  "Jasimuddin": ["পল্লীকবি","Palli Kabi"],
  "Satyajit Ray": ["সত্যজিৎ","Satyajit"],
  "Zainul Abedin": ["জয়নুল","শিল্পাচার্য"],
  "Lalon Shah": ["লালন","Lalon","ফকির লালন"],
  "Hasan Azizul Huq": ["হাসান আজিজুল"],
  "Tamim Iqbal": ["তামিম","Tamim"],
  "Mashrafe Mortaza": ["মাশরাফি","Mashrafe"],
  "Mushfiqur Rahim": ["মুশফিক","Mushfiq"],
  "Runa Laila": ["রুনা","Runa"],
  "Sabina Yasmin": ["সাবিনা","Sabina"],
  "Andrew Kishore": ["অ্যান্ড্রু","Andrew"],
  "Ayub Bachchu": ["আইয়ুব বাচ্চু","AB"],
  "James": ["জেমস","নগর বাউল","গুরু"],
  "Jahanara Imam": ["শহীদ জননী","Shaheed Janani"],
  "Sufia Kamal": ["সুফিয়া কামাল"],
  "Pritilata Waddedar": ["প্রীতিলতা","Pritilata"],
  "Ila Mitra": ["ইলা মিত্র","তেভাগা"],
  "Taramon Bibi": ["তারামন বিবি","বীর প্রতীক"]
};
PEOPLE.forEach(p => { p.aliases = PEOPLE_ALIASES[p.en] || []; });

/* Family relations between people on the site, for queries like
   "জিয়াউর রহমানের স্ত্রী" or "wife of Ziaur Rahman". Keyed by slug. */
const PEOPLE_RELATIONS = {
  "ziaur-rahman": { wife: "khaleda-zia", son: "tarique-rahman" },
  "khaleda-zia": { husband: "ziaur-rahman", son: "tarique-rahman" },
  "tarique-rahman": { father: "ziaur-rahman", mother: "khaleda-zia" },
  "sheikh-mujibur-rahman": { daughter: "sheikh-hasina" },
  "sheikh-hasina": { father: "sheikh-mujibur-rahman" }
};
const REL_WORDS_BN = { "স্ত্রী":"wife", "বউ":"wife", "স্বামী":"husband", "ছেলে":"son", "পুত্র":"son",
  "মেয়ে":"daughter", "কন্যা":"daughter", "বাবা":"father", "পিতা":"father", "মা":"mother", "মাতা":"mother" };

const TIMELINE = [
  ["c. 1200s–1700s","খ্রিস্টীয় ১২০০–১৭০০","Sultanate and Mughal Bengal","সুলতানি ও মুঘল বাংলা",
   "Bengal was a wealthy region of trade, rice and muslin cloth under the Bengal Sultanate and later the Mughal Empire. Dhaka grew as a major city in the 1600s.",
   "বাংলা সুলতানি ও পরে মুঘল আমলে বাণিজ্য, ধান ও মসলিন কাপড়ের জন্য ধনী অঞ্চল ছিল। ১৬০০-এর দশকে ঢাকা বড় শহর হয়ে ওঠে।","লাল_কেল্লার_মায়া.jpg"],
  ["1757","১৭৫৭","Battle of Plassey","পলাশীর যুদ্ধ",
   "The British East India Company defeated Nawab Siraj-ud-Daulah at Plassey, beginning British rule over Bengal.",
   "পলাশীতে ব্রিটিশ ইস্ট ইন্ডিয়া কোম্পানি নবাব সিরাজউদ্দৌলাকে পরাজিত করে; বাংলায় ব্রিটিশ শাসন শুরু হয়।"],
  ["1905 / 1911","১৯০৫ / ১৯১১","Partition of Bengal","বঙ্গভঙ্গ",
   "Bengal was partitioned in 1905, creating East Bengal with Dhaka as capital; the partition was annulled in 1911 after protests.",
   "১৯০৫ সালে বঙ্গভঙ্গ হয়ে ঢাকাকে রাজধানী করে পূর্ববঙ্গ গঠিত হয়; প্রতিবাদের মুখে ১৯১১ সালে তা বাতিল হয়।"],
  ["1947","১৯৪৭","Partition of India","ভারত বিভাজন",
   "British India was divided into India and Pakistan. Muslim-majority East Bengal became East Pakistan, separated from West Pakistan by about 1,600 km of Indian territory.",
   "ব্রিটিশ ভারত ভাগ হয়ে ভারত ও পাকিস্তান হয়। মুসলিম-সংখ্যাগরিষ্ঠ পূর্ব বাংলা হয় পূর্ব পাকিস্তান — পশ্চিম পাকিস্তান থেকে প্রায় ১,৬০০ কিমি ভারতীয় ভূখণ্ড দিয়ে আলাদা।"],
  ["21 Feb 1952","২১ ফেব্রুয়ারি ১৯৫২","Language Movement","ভাষা আন্দোলন",
   "Students in Dhaka protested against imposing Urdu as the only state language; police firing killed several, including Salam, Barkat, Rafiq and Jabbar. 21 February is now International Mother Language Day (UNESCO, 1999).",
   "একমাত্র রাষ্ট্রভাষা উর্দু চাপিয়ে দেওয়ার বিরুদ্ধে ঢাকার ছাত্ররা আন্দোলন করেন; পুলিশের গুলিতে সালাম, বরকত, রফিক, জব্বারসহ কয়েকজন শহীদ হন। ২১ ফেব্রুয়ারি এখন আন্তর্জাতিক মাতৃভাষা দিবস (ইউনেস্কো, ১৯৯৯)।","Shaheed_Minar,_Dhaka,_Bangladesh.jpg"],
  ["1969–1970","১৯৬৯–১৯৭০","Mass uprising and election","গণঅভ্যুত্থান ও নির্বাচন",
   "A mass uprising forced Ayub Khan from power in 1969. In the 1970 election, the Awami League won a clear majority, but power was not handed over.",
   "১৯৬৯ সালের গণঅভ্যুত্থানে আইয়ুব খান ক্ষমতা ছাড়েন। ১৯৭০ সালের নির্বাচনে আওয়ামী লীগ স্পষ্ট সংখ্যাগরিষ্ঠতা পেলেও ক্ষমতা হস্তান্তর হয়নি।"],
  ["26 Mar 1971","২৬ মার্চ ১৯৭১","Independence declared","স্বাধীনতার ঘোষণা",
   "After the Pakistani military crackdown on the night of 25 March, Bangladesh's independence was declared on 26 March 1971. A nine-month Liberation War followed.",
   "২৫ মার্চ রাতে পাকিস্তানি সেনাবাহিনীর আক্রমণের পর ২৬ মার্চ ১৯৭১ বাংলাদেশের স্বাধীনতা ঘোষণা করা হয়। এরপর নয় মাসের মুক্তিযুদ্ধ চলে।"],
  ["16 Dec 1971","১৬ ডিসেম্বর ১৯৭১","Victory Day","বিজয় দিবস",
   "Pakistani forces surrendered in Dhaka on 16 December 1971, and Bangladesh became an independent country.",
   "১৯৭১ সালের ১৬ ডিসেম্বর ঢাকায় পাকিস্তানি বাহিনী আত্মসমর্পণ করে; বাংলাদেশ স্বাধীন দেশ হয়।","National Martyrs’ Memorial 08.jpg"],
  ["1972","১৯৭২","Constitution","সংবিধান",
   "Bangladesh adopted its constitution in 1972, based on nationalism, socialism, democracy and secularism.",
   "১৯৭২ সালে বাংলাদেশের সংবিধান গৃহীত হয় — জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতার ভিত্তিতে।","National_Assembly_of_Bangladesh_(10).jpg"],
  ["1990–1991","১৯৯০–১৯৯১","Return to democracy","গণতন্ত্রে প্রত্যাবর্তন",
   "A mass movement ended Ershad's military-backed rule in 1990; parliamentary democracy returned with the 1991 election.",
   "১৯৯০ সালের গণআন্দোলনে এরশাদের শাসনের অবসান হয়; ১৯৯১ সালের নির্বাচনের মাধ্যমে সংসদীয় গণতন্ত্র ফিরে আসে।"]
];

const FACTS = [
  ["Capital","রাজধানী","Dhaka — one of the world's largest and most densely populated cities.","ঢাকা — বিশ্বের অন্যতম বড় ও ঘনবসতিপূর্ণ শহর।","Drone_view_from_Kamal_Atatürk_Avenue.jpg"],
  ["Area","আয়তন","About 147,570 sq km.","প্রায় ১,৪৭,৫৭০ বর্গ কিমি।"],
  ["Divisions & districts","বিভাগ ও জেলা","8 divisions, 64 districts and about 495 upazilas.","৮টি বিভাগ, ৬৪টি জেলা ও প্রায় ৪৯৫টি উপজেলা।"],
  ["Rivers","নদী","A riverine country: the Padma, Jamuna (Brahmaputra) and Meghna meet here and flow to the Bay of Bengal, forming the world's largest delta.","নদীমাতৃক দেশ: পদ্মা, যমুনা (ব্রহ্মপুত্র) ও মেঘনা মিলে বঙ্গোপসাগরে পড়েছে — বিশ্বের বৃহত্তম বদ্বীপ।","Padma_River,_Bangladesh.jpg"],
  ["Highest point","সর্বোচ্চ চূড়া","Saka Haphong in Bandarban (about 1,064 m) is generally cited as the highest peak; Keokradong is also well known.","বান্দরবানের সাকা হাফং (প্রায় ১,০৬৪ মি) সাধারণত সর্বোচ্চ চূড়া হিসেবে উল্লেখ করা হয়; কেওক্রাডংও পরিচিত।"],
  ["Currency","মুদ্রা","Taka (৳), issued by Bangladesh Bank.","টাকা (৳), বাংলাদেশ ব্যাংক ইস্যু করে।"],
  ["National anthem","জাতীয় সংগীত","'Amar Sonar Bangla' by Rabindranath Tagore.","রবীন্দ্রনাথ ঠাকুরের 'আমার সোনার বাংলা'।"],
  ["National fruit","জাতীয় ফল","Jackfruit (kathal).","কাঁঠাল।","The_jackfruit_is_holding_on_to_the_tree.jpg"],
  ["National flower","জাতীয় ফুল","Water lily (shapla).","শাপলা।","South_Vietnam's_Water_Lily.JPG"],
  ["National animal","জাতীয় পশু","Royal Bengal tiger, found in the Sundarbans.","রয়েল বেঙ্গল টাইগার, সুন্দরবনে পাওয়া যায়।","Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg"],
  ["National bird","জাতীয় পাখি","Doyel (oriental magpie-robin).","দোয়েল।","Oriental_magpie-robin_(Copsychus_saularis_ceylonensis)_male.jpg"],
  ["National fish","জাতীয় মাছ","Hilsa (ilish).","ইলিশ।","Hilsa_Fish_in_Dhaka-9_(cropped).jpg"],
  ["National tree","জাতীয় বৃক্ষ","Mango tree.","আম গাছ।","Mangos_-_single_and_halved.jpg"],
  ["Language","ভাষা","Bangla (Bengali) is the state language, spoken by the vast majority.","বাংলা রাষ্ট্রভাষা; অধিকাংশ মানুষের মাতৃভাষা।"],
  ["Climate","জলবায়ু","Tropical monsoon: hot humid summers, heavy monsoon rain (June–September) and mild winters.","ক্রান্তীয় মৌসুমি: গরম আর্দ্র গ্রীষ্ম, বর্ষায় (জুন–সেপ্টেম্বর) ভারী বৃষ্টি ও হালকা শীত।"],
  ["Neighbours","প্রতিবেশী দেশ","India on three sides, Myanmar to the southeast, and the Bay of Bengal to the south.","তিন দিকে ভারত, দক্ষিণ-পূর্বে মিয়ানমার, দক্ষিণে বঙ্গোপসাগর।"]
];

const CULTURE = [
  ["Pohela Boishakh","পহেলা বৈশাখ","Bengali New Year (14 April) is celebrated with processions, fairs and traditional food such as panta ilish.","বাংলা নববর্ষ (১৪ এপ্রিল) মঙ্গল শোভাযাত্রা, মেলা ও পান্তা-ইলিশসহ ঐতিহ্যবাহী খাবারে উদ্‌যাপিত হয়।","Mangal_Shobhajatra_in_Dhaka.jpg"],
  ["Eid and Puja","ঈদ ও পূজা","Eid-ul-Fitr and Eid-ul-Adha are the biggest Muslim festivals; Durga Puja is the biggest Hindu festival. Christmas and Buddha Purnima are also observed.","ঈদুল ফিতর ও ঈদুল আজহা মুসলমানদের বড় উৎসব; দুর্গাপূজা হিন্দুদের বড় উৎসব। বড়দিন ও বুদ্ধ পূর্ণিমাও পালিত হয়।","Durga_Puja_2013_at_Ramakrishna_Mission_in_Dhaka_005.jpg"],
  ["Food","খাবার","Rice and fish are staples; ilish, biryani, pitha (rice cakes), mishti (sweets) and tea are beloved. 'Mache-bhate Bangali' — Bengalis are made of fish and rice.","ভাত ও মাছ প্রধান খাবার; ইলিশ, বিরিয়ানি, পিঠা, মিষ্টি ও চা প্রিয়। 'মাছে-ভাতে বাঙালি' প্রবাদটি পরিচিত।","Pitha_for_Wedding-_Pakan,_Patishapta,_Bharandash.jpg"],
  ["Clothing","পোশাক","Women commonly wear saree or salwar kameez; men wear panjabi, shirt, lungi. Jamdani saree is a UNESCO-recognised heritage weave.","নারীরা সাধারণত শাড়ি বা সালোয়ার কামিজ, পুরুষরা পাঞ্জাবি, শার্ট, লুঙ্গি পরেন। জামদানি শাড়ি ইউনেস্কো স্বীকৃত ঐতিহ্য।","জামদানি_শাড়ি.jpg"],
  ["Music and literature","সংগীত ও সাহিত্য","Baul songs, Rabindra Sangeet, Nazrul Sangeet and folk music are central. The Ekushey Book Fair each February is a major literary event.","বাউল গান, রবীন্দ্রসংগীত, নজরুল সংগীত ও লোকগান গুরুত্বপূর্ণ। প্রতি ফেব্রুয়ারিতে অমর একুশে বইমেলা বড় সাহিত্য আয়োজন।","Ektara_player.jpg"],
  ["Rickshaw art","রিকশা চিত্র","Colourful rickshaw paintings of Dhaka are recognised by UNESCO as intangible cultural heritage (2023).","ঢাকার রঙিন রিকশা চিত্র ইউনেস্কোর অধরা সাংস্কৃতিক ঐতিহ্য হিসেবে স্বীকৃত (২০২৩)।","Cycle_Rickshaws_-_High_Court_Street_-_Dhaka_2015-05-31_2094.JPG"],
  ["Sports","খেলাধুলা","Cricket is the most popular sport; football and kabaddi (the national game) are also loved.","ক্রিকেট সবচেয়ে জনপ্রিয় খেলা; ফুটবল ও জাতীয় খেলা কাবাডিও প্রিয়।","Sher-e-Bangla_National_Cricket_Stadium,_Dhaka.jpg"],
  ["Hospitality","আতিথেয়তা","Guests are warmly welcomed with tea and sweets; family and community bonds are strong in Bangladeshi life.","অতিথিকে চা ও মিষ্টি দিয়ে আন্তরিকভাবে স্বাগত জানানো হয়; পারিবারিক ও সামাজিক বন্ধন শক্তিশালী।","Tea stall in Bangladesh.JPG"]
];

const TOURISM = [
  ["Cox's Bazar","কক্সবাজার","Chattogram","চট্টগ্রাম","One of the world's longest natural sea beaches, stretching about 120 km along the Bay of Bengal.","বিশ্বের অন্যতম দীর্ঘ প্রাকৃতিক সমুদ্রসৈকত, বঙ্গোপসাগর ধরে প্রায় ১২০ কিমি।","A_dusk_at_Cox's_Bazar_sea_beach.jpg"],
  ["Sundarbans","সুন্দরবন","Khulna","খুলনা","The world's largest mangrove forest, a UNESCO World Heritage site and home of the Royal Bengal tiger.","বিশ্বের বৃহত্তম ম্যানগ্রোভ বন, ইউনেস্কো বিশ্ব ঐতিহ্য ও রয়েল বেঙ্গল টাইগারের আবাস।","Save_the_sundarbans_20.jpg"],
  ["Saint Martin's Island","সেন্ট মার্টিন দ্বীপ","Cox's Bazar","কক্সবাজার","Bangladesh's only coral island, with clear blue water and coconut groves.","বাংলাদেশের একমাত্র প্রবাল দ্বীপ — স্বচ্ছ নীল পানি ও নারকেল বাগান।","Saint_Martins_Island_with_boats_in_foreground.jpg"],
  ["Sajek Valley","সাজেক ভ্যালি","Rangamati","রাঙ্গামাটি","Hill valley famous for clouds below the cottages at sunrise.","পাহাড়ি উপত্যকা; ভোরে কুটিরের নিচে মেঘের জন্য বিখ্যাত।","Sajek_Valley_2_(cropped).jpg"],
  ["Bandarban hills","বান্দরবান পাহাড়","Bandarban","বান্দরবান","Green hills, waterfalls such as Nafakhum, and indigenous cultures of the Chittagong Hill Tracts.","সবুজ পাহাড়, নাফাখুমের মতো ঝরনা ও পার্বত্য চট্টগ্রামের আদিবাসী সংস্কৃতি।","Buddha_Dhatu_Jadi_06.jpg"],
  ["Sreemangal","শ্রীমঙ্গল","Moulvibazar","মৌলভীবাজার","Tea gardens, Lawachara rainforest and the seven-layer tea.","চা বাগান, লাউয়াছড়া বন ও সাত রঙের চা।","Sreemangal_tea_garden_2017-08-20.jpg"],
  ["Ratargul","রাতারগুল","Sylhet","সিলেট","Bangladesh's freshwater swamp forest, explored by small boat.","বাংলাদেশের মিঠাপানির জলাবন; ছোট নৌকায় ঘোরা যায়।","Ratargul Swamp Forest Boat River Bangladesh.jpg"],
  ["Sixty Dome Mosque","ষাট গম্বুজ মসজিদ","Bagerhat","বাগেরহাট","15th-century mosque city of Khan Jahan Ali, a UNESCO World Heritage site.","খান জাহান আলীর ১৫শ শতকের মসজিদ নগরী, ইউনেস্কো বিশ্ব ঐতিহ্য।","Sixty_Dome_Mosque,Bagerhat.jpg"],
  ["Paharpur","পাহাড়পুর","Naogaon","নওগাঁ","Ruins of Somapura Mahavihara, once one of the largest Buddhist monasteries in the region.","সোমপুর মহাবিহারের ধ্বংসাবশেষ — একসময় অঞ্চলের অন্যতম বৃহৎ বৌদ্ধ বিহার।","Paharpur_Buddhist_Bihar.jpg"],
  ["Ahsan Manzil & Old Dhaka","আহসান মঞ্জিল ও পুরান ঢাকা","Dhaka","ঢাকা","The Pink Palace of the Nawabs, Lalbagh Fort, and the food streets of Old Dhaka.","নবাবদের গোলাপি প্রাসাদ, লালবাগ কেল্লা ও পুরান ঢাকার খাবারের গলি।","Ahsan_Manzil-Front_View.jpg"],
  ["Kuakata","কুয়াকাটা","Patuakhali","পটুয়াখালী","Beach where both sunrise and sunset can be seen over the sea.","যে সৈকত থেকে সমুদ্রের ওপর সূর্যোদয় ও সূর্যাস্ত দুটোই দেখা যায়।","Sunset!_Their_best_moment_together.jpg"],
  ["Tanguar Haor","টাঙ্গুয়ার হাওর","Sunamganj","সুনামগঞ্জ","Vast wetland of migratory birds and houseboat trips in monsoon.","পরিযায়ী পাখির বিশাল জলাভূমি; বর্ষায় হাউসবোট ভ্রমণ জনপ্রিয়।","Tanguar_Haor_1.jpg"]
];

const FAQ = [
  ["What is the capital of Bangladesh?","বাংলাদেশের রাজধানী কী?","Dhaka.","ঢাকা।"],
  ["When did Bangladesh become independent?","বাংলাদেশ কবে স্বাধীন হয়?","Independence was declared on 26 March 1971; Victory Day is 16 December 1971.","১৯৭১ সালের ২৬ মার্চ স্বাধীনতার ঘোষণা; বিজয় দিবস ১৬ ডিসেম্বর ১৯৭১।"],
  ["How many divisions and districts are there?","বাংলাদেশে কয়টি বিভাগ ও জেলা আছে?","8 divisions and 64 districts.","৮টি বিভাগ ও ৬৪টি জেলা।"],
  ["What is the national fruit / flower / animal / bird / fish?","জাতীয় ফল / ফুল / পশু / পাখি / মাছ কী?","Jackfruit, water lily (shapla), Royal Bengal tiger, doyel and ilish.","কাঁঠাল, শাপলা, রয়েল বেঙ্গল টাইগার, দোয়েল ও ইলিশ।"],
  ["What is the currency?","বাংলাদেশের মুদ্রা কী?","The taka (৳).","টাকা (৳)।"],
  ["Which is the longest sea beach?","সবচেয়ে দীর্ঘ সমুদ্রসৈকত কোনটি?","Cox's Bazar, about 120 km of natural sandy beach.","কক্সবাজার — প্রায় ১২০ কিমি প্রাকৃতিক বালুকাময় সৈকত।"],
  ["Why is 21 February special?","২১ ফেব্রুয়ারি কেন বিশেষ?","Language martyrs were killed in Dhaka in 1952 defending Bangla; the day is now International Mother Language Day.","১৯৫২ সালে বাংলার জন্য ঢাকায় ভাষা শহীদরা প্রাণ দেন; দিনটি এখন আন্তর্জাতিক মাতৃভাষা দিবস।"],
  ["What is the national anthem?","জাতীয় সংগীত কী?","'Amar Sonar Bangla' by Rabindranath Tagore.","রবীন্দ্রনাথ ঠাকুরের 'আমার সোনার বাংলা'।"]
];

/* ---------- Expanded content from Wikipedia / Banglapedia (CC BY-SA) ---------- */
TIMELINE.unshift(
  ["c. 300 BCE–600 CE","খ্রিস্টপূর্ব ৩০০–খ্রিস্টীয় ৬০০","Ancient Bengal: Pundra and Vanga","প্রাচীন বাংলা: পুণ্ড্র ও বঙ্গ",
   "Ancient kingdoms such as Pundravardhana (around Bogura) and Vanga flourished; Mahasthangarh near Bogura is among the oldest cities in Bengal, with an inscription from around the 3rd century BCE.",
   "পুণ্ড্রবর্ধন (বগুড়া অঞ্চল) ও বঙ্গের মতো প্রাচীন রাজ্য গড়ে ওঠে; বগুড়ার কাছে মহাস্থানগড় বাংলার প্রাচীনতম শহরগুলোর একটি, সেখানে খ্রিস্টপূর্ব তৃতীয় শতকের শিলালিপি পাওয়া গেছে।"],
  ["750–1200","৭৫০–১২০০","Pala and Sena empires","পাল ও সেন সাম্রাজ্য",
   "The Buddhist Pala Empire, founded by Gopala around 750, ruled much of northern India; the Somapura Mahavihara at Paharpur dates from this age. The Hindu Sena dynasty followed, with Lakshmana Sena as its famous king.",
   "গোপালের প্রতিষ্ঠিত বৌদ্ধ পাল সাম্রাজ্য (প্রায় ৭৫০) উত্তর ভারতের বড় অংশ শাসন করে; পাহাড়পুরের সোমপুর মহাবিহার এই যুগের। পরে হিন্দু সেন বংশ আসে, লক্ষ্মণ সেন যার বিখ্যাত রাজা।"],
  ["1204","১২০৪","Bakhtiar Khalji in Bengal","বাংলায় বখতিয়ার খলজি",
   "Bakhtiar Khalji defeated Lakshmana Sena and began Muslim rule in Bengal; a Bengal Sultanate later became independent under Shamsuddin Ilyas Shah in the 1300s.",
   "বখতিয়ার খলজি লক্ষ্মণ সেনকে পরাজিত করে বাংলায় মুসলিম শাসন শুরু করেন; ১৩০০-এর দশকে শামসুদ্দিন ইলিয়াস শাহের অধীনে স্বাধীন বাংলা সালতানাত গড়ে ওঠে।"],
  ["1857","১৮৫৭","Sepoy revolt","সিপাহি বিদ্রোহ",
   "The first shots of the 1857 revolt against British rule were fired at Barrackpore by Mangal Pandey; sepoys in Dhaka and Chattogram also rose and were suppressed.",
   "ব্রিটিশ শাসনের বিরুদ্ধে ১৮৫৭ সালের বিদ্রোহের প্রথম গুলি ব্যারাকপুরে মঙ্গল পাণ্ডে ছোড়েন; ঢাকা ও চট্টগ্রামের সিপাহিরাও বিদ্রোহ করে দমিত হন।"],
  ["1921","১৯২১","Dhaka University founded","ঢাকা বিশ্ববিদ্যালয় প্রতিষ্ঠা",
   "The University of Dhaka opened in 1921 and became the centre of Bengali intellectual and political life, including the language movement.",
   "১৯২১ সালে ঢাকা বিশ্ববিদ্যালয় চালু হয় এবং ভাষা আন্দোলনসহ বাঙালির বুদ্ধিবৃত্তিক ও রাজনৈতিক জীবনের কেন্দ্র হয়ে ওঠে।"],
  ["1940","১৯৪০","Lahore Resolution","লাহোর প্রস্তাব",
   "A. K. Fazlul Huq presented the Lahore Resolution demanding independent states for Muslim-majority regions of British India.",
   "এ কে ফজলুল হক লাহোর প্রস্তাব উত্থাপন করেন — ব্রিটিশ ভারতের মুসলিম-সংখ্যাগরিষ্ঠ অঞ্চলের জন্য স্বাধীন রাষ্ট্রের দাবি।"],
  ["1948","১৯৪৮","First language protest","প্রথম ভাষা প্রতিবাদ",
   "Students protested in Dhaka when Urdu was declared the only state language of Pakistan; a general strike followed on 11 March 1948.",
   "পাকিস্তানের একমাত্র রাষ্ট্রভাষা উর্দু ঘোষণার প্রতিবাদে ঢাকায় ছাত্ররা আন্দোলন করেন; ১৯৪৮ সালের ১১ মার্চ সাধারণ ধর্মঘট হয়।"],
  ["1954","১৯৫৪","United Front election","যুক্তফ্রন্ট নির্বাচন",
   "The United Front of Bengali parties swept the East Bengal election, showing Bengali political unity against the Muslim League.",
   "বাঙালি দলগুলোর যুক্তফ্রন্ট পূর্ববঙ্গের নির্বাচনে বিপুল জয় পায় — মুসলিম লীগের বিরুদ্ধে বাঙালির রাজনৈতিক ঐক্যের প্রমাণ।"],
  ["1966","১৯৬৬","Six-Point Movement","ছয় দফা আন্দোলন",
   "Sheikh Mujibur Rahman announced the Six Points demanding autonomy for East Pakistan; it became the charter of Bengali freedom.",
   "শেখ মুজিবুর রহমান পূর্ব পাকিস্তানের স্বায়ত্তশাসনের দাবিতে ছয় দফা ঘোষণা করেন; এটি বাঙালির মুক্তির সনদ হয়ে ওঠে।"]
);
TIMELINE.push(
  ["1975","১৯৭৫","15 August killings","১৫ আগস্ট হত্যাকাণ্ড",
   "Sheikh Mujibur Rahman and most of his family were killed in a military coup on 15 August 1975; four national leaders were killed in jail on 3 November.",
   "১৯৭৫ সালের ১৫ আগস্ট সামরিক অভ্যুত্থানে শেখ মুজিবুর রহমান ও তাঁর পরিবারের বেশিরভাগ সদস্য নিহত হন; ৩ নভেম্বর কারাগারে চার জাতীয় নেতা নিহত হন।"],
  ["1982–1990","১৯৮২–১৯৯০","Ershad era","এরশাদ আমল",
   "General H. M. Ershad took power in 1982; a mass movement forced him to resign in December 1990.",
   "১৯৮২ সালে জেনারেল এইচ এম এরশাদ ক্ষমতা নেন; ১৯৯০ সালের ডিসেম্বরে গণআন্দোলনে তিনি পদত্যাগে বাধ্য হন।"],
  ["2013","২০১৩","Rana Plaza and Shahbagh","রানা প্লাজা ও শাহবাগ",
   "The Rana Plaza garment factory collapse in Savar killed over 1,100 workers, changing global garment safety; the Shahbagh movement demanded maximum punishment for war criminals.",
   "সাভারে রানা প্লাজা পোশাক কারখানা ধসে ১,১০০-এর বেশি শ্রমিক মারা যান, যা বিশ্ব পোশাক নিরাপত্তা বদলে দেয়; শাহবাগ আন্দোলনে যুদ্ধাপরাধীদের সর্বোচ্চ শাস্তির দাবি ওঠে।"],
  ["2024","২০২৪","July uprising","জুলাই গণঅভ্যুত্থান",
   "A student-led movement in July–August 2024 ended Sheikh Hasina's government; an interim government led by Muhammad Yunus took office.",
   "২০২৪ সালের জুলাই–আগস্টে ছাত্র-নেতৃত্বাধীন আন্দোলনে শেখ হাসিনার সরকারের পতন হয়; মুহাম্মদ ইউনূসের নেতৃত্বে অন্তর্বর্তী সরকার দায়িত্ব নেয়।"]
);
FACTS.push(
  ["Population","জনসংখ্যা","About 170 million (2022 census: about 169.8 million) — one of the world's most densely populated countries.","প্রায় ১৭ কোটি (২০২২ আদমশুমারি: প্রায় ১৬.৯৮ কোটি) — বিশ্বের অন্যতম ঘনবসতিপূর্ণ দেশ।"],
  ["Coastline","উপকূল","About 580 km along the Bay of Bengal, with the Sundarbans mangrove forest in the southwest.","বঙ্গোপসাগর ধরে প্রায় ৫৮০ কিমি উপকূল; দক্ষিণ-পশ্চিমে সুন্দরবন ম্যানগ্রোভ বন।"],
  ["Major rivers","প্রধান নদী","Hundreds of rivers cross the country — Padma, Jamuna, Meghna, Brahmaputra, Surma, Karnaphuli and Teesta are among the largest.","শত শত নদী দেশজুড়ে — পদ্মা, যমুনা, মেঘনা, ব্রহ্মপুত্র, সুরমা, কর্ণফুলী ও তিস্তা বড় নদীগুলোর মধ্যে।"],
  ["Monsoon","বর্ষা","The southwest monsoon (June–September) brings most of the year's rain and seasonal flooding in lowlands.","দক্ষিণ-পশ্চিম মৌসুমি বায়ু (জুন–সেপ্টেম্বর) বছরের বেশিরভাগ বৃষ্টি আনে; নিম্নভূমিতে মৌসুমি বন্যা হয়।"],
  ["Seaports","সমুদ্রবন্দর","Chattogram is the main seaport; Mongla and Payra are the other major ports.","চট্টগ্রাম প্রধান সমুদ্রবন্দর; মোংলা ও পায়রা অন্য বড় বন্দর।"],
  ["National emblem","জাতীয় প্রতীক","The emblem shows a water lily on water, flanked by rice sheaves, with jute leaves and stars above.","প্রতীকে পানিতে শাপলা, দুই পাশে ধানের শীষ, ওপরে পাটপাতা ও তারকা।"],
  ["National sport","জাতীয় খেলা","Kabaddi.","কাবাডি।"],
  ["National poet","জাতীয় কবি","Kazi Nazrul Islam.","কাজী নজরুল ইসলাম।"],
  ["Time zone","সময় অঞ্চল","Bangladesh Standard Time is UTC+6.","বাংলাদেশ মান সময় UTC+6।"],
  ["Calling code","ডায়ালিং কোড","+880.","+৮৮০।"],
  ["Largest city","বৃহত্তম শহর","Dhaka, followed by Chattogram.","ঢাকা, তারপর চট্টগ্রাম।"],
  ["World heritage","বিশ্ব ঐতিহ্য","UNESCO sites include the Sundarbans, the Sixty Dome Mosque city of Bagerhat and Paharpur Buddhist vihara.","ইউনেস্কো তালিকায় সুন্দরবন, বাগেরহাটের ষাট গম্বুজ মসজিদ নগরী ও পাহাড়পুর বৌদ্ধ বিহার।"]
);
CULTURE.push(
  ["Language and literature","ভাষা ও সাহিত্য","Bangla has a thousand-year literary tradition; the Ekushey Book Fair in Dhaka is among the world's largest book fairs.","বাংলার হাজার বছরের সাহিত্য ঐতিহ্য; ঢাকার অমর একুশে বইমেলা বিশ্বের অন্যতম বড় বইমেলা।"],
  ["Folk music","লোকসংগীত","Baul, bhawaiya, bhatiali, murshidi and jari songs carry the stories of riverine Bengal; Baul songs are UNESCO-listed.","বাউল, ভাওয়াইয়া, ভাটিয়ালি, মুর্শিদি ও জারি গানে নদীমাতৃক বাংলার গল্প; বাউল গান ইউনেস্কো তালিকাভুক্ত।"],
  ["Nakshi kantha","নকশি কাঁথা","Embroidered quilts stitched by rural women, telling stories in thread; Jasimuddin's poem made the name famous.","গ্রামের নারীদের সেলাই করা নকশি কাঁথায় সুতোয় গল্প ফুটে ওঠে; জসীমউদ্দীনের কবিতায় নামটি বিখ্যাত।"],
  ["Tea culture","চা সংস্কৃতি","Tea stalls (cha-er dokan) are social hubs in every neighbourhood; Sylhet is the tea-growing region.","পাড়ায় পাড়ায় চায়ের দোকান সামাজিক আড্ডার কেন্দ্র; সিলেট চা উৎপাদনের অঞ্চল।","Tea stall in Bangladesh.JPG"],
  ["Weddings","বিয়ে","Weddings span days of rituals — gaye holud (turmeric ceremony), mehndi, and feasts with kacchi biryani.","বিয়েতে কয়েক দিনের আচার — গায়ে হলুদ, মেহেদি ও কাচ্চি বিরিয়ানির ভোজ।"],
  ["New Year and seasons","নববর্ষ ও ঋতু","The Bengali calendar has six seasons; Pohela Boishakh (14 April) begins the year with fairs and processions.","বাংলা পঞ্জিকায় ছয় ঋতু; পহেলা বৈশাখ (১৪ এপ্রিল) মেলা ও শোভাযাত্রায় বছর শুরু হয়।","Mangal_Shobhajatra_in_Dhaka.jpg"]
);
TOURISM.push(
  ["Jaflong","জাফলং","Sylhet","সিলেট","River and stone-collection valley at the foot of the Meghalaya hills.","মেঘালয় পাহাড়ের পাদদেশে নদী ও পাথর সংগ্রহের উপত্যকা।"],
  ["Lawachara rainforest","লাউয়াছড়া বন","Moulvibazar","মৌলভীবাজার","Tropical rainforest near Sreemangal, home of hoolock gibbons.","শ্রীমঙ্গলের কাছে ক্রান্তীয় বন; উল্লুকের আবাস।"],
  ["Mahasthangarh","মহাস্থানগড়","Bogura","বগুড়া","Ruins of ancient Pundravardhana, among Bengal's oldest cities.","প্রাচীন পুণ্ড্রবর্ধনের ধ্বংসাবশেষ; বাংলার প্রাচীনতম শহরগুলোর একটি।"],
  ["Mainamati","ময়নামতি","Cumilla","কুমিল্লা","Buddhist ruins of the 7th–12th centuries near Cumilla, including Shalban Vihara.","কুমিল্লার কাছে ৭ম–১২শ শতকের বৌদ্ধ ধ্বংসাবশেষ, শালবন বিহারসহ।"],
  ["Sonargaon","সোনারগাঁ","Narayanganj","নারায়ণগঞ্জ","Old capital of Isa Khan with the Folk Art and Crafts Museum and Panam Nagar street.","ঈশা খাঁর পুরনো রাজধানী; লোকশিল্প জাদুঘর ও পানাম নগর।"],
  ["Nafakhum waterfall","নাফাখুম ঝরনা","Bandarban","বান্দরবান","Wide waterfall on the Sangu river, reached by boat and trekking.","সাঙ্গু নদীর প্রশস্ত ঝরনা; নৌকা ও ট্রেকিং করে যেতে হয়।"],
  ["Srimangal tea gardens","শ্রীমঙ্গলের চা বাগান","Moulvibazar","মৌলভীবাজার","Rolling green tea estates — the tea capital of Bangladesh.","ঢেউ খেলানো সবুজ চা বাগান — বাংলাদেশের চায়ের রাজধানী।","Sreemangal_tea_garden_2017-08-20.jpg"],
  ["Liberation War Museum","মুক্তিযুদ্ধ জাদুঘর","Dhaka","ঢাকা","Museum in Agargaon preserving the history and memory of 1971.","আগারগাঁওয়ে ১৯৭১-এর ইতিহাস ও স্মৃতি সংরক্ষণকারী জাদুঘর।"]
);
FAQ.push(
  ["What is the national sport of Bangladesh?","বাংলাদেশের জাতীয় খেলা কী?","Kabaddi.","কাবাডি।"],
  ["Who is the national poet?","জাতীয় কবি কে?","Kazi Nazrul Islam.","কাজী নজরুল ইসলাম।"],
  ["How many people live in Bangladesh?","বাংলাদেশে কত মানুষ বাস করে?","About 170 million (2022 census).","প্রায় ১৭ কোটি (২০২২ আদমশুমারি)।"],
  ["What are the main rivers?","প্রধান নদীগুলো কী?","Padma, Jamuna, Meghna, Brahmaputra, Surma, Karnaphuli and Teesta.","পদ্মা, যমুনা, মেঘনা, ব্রহ্মপুত্র, সুরমা, কর্ণফুলী ও তিস্তা।"],
  ["When is Pohela Boishakh?","পহেলা বৈশাখ কবে?","14 April, the Bengali New Year.","১৪ এপ্রিল, বাংলা নববর্ষ।"],
  ["What is Bangladesh famous for exporting?","বাংলাদেশ কী রপ্তানির জন্য বিখ্যাত?","Ready-made garments are the largest export; also jute, leather, pharmaceuticals and frozen shrimp.","তৈরি পোশাক সবচেয়ে বড় রপ্তানি; এছাড়া পাট, চামড়া, ওষুধ ও হিমায়িত চিংড়ি।"],
  ["Which is the largest mangrove forest?","বৃহত্তম ম্যানগ্রোভ বন কোনটি?","The Sundarbans, shared by Bangladesh and India.","সুন্দরবন, বাংলাদেশ ও ভারতের যৌথ।"],
  ["Who won the Nobel Prize from Bangladesh?","বাংলাদেশ থেকে কে নোবেল পুরস্কার পেয়েছেন?","Muhammad Yunus won the Nobel Peace Prize in 2006 (with Grameen Bank).","মুহাম্মদ ইউনূস ২০০৬ সালে নোবেল শান্তি পুরস্কার পান (গ্রামীণ ব্যাংকের সঙ্গে)।"]
);

/* Keep timeline in chronological order regardless of insertion order. */
TIMELINE.sort((a, b) => {
  const yr = r => { const m = String(r[0]).match(/(\d{3,4})/); if (!m) return 0;
    return /BCE/.test(r[0]) ? -Number(m[1]) : Number(m[1]); };
  return yr(a) - yr(b);
});

/* Topic pages — each topic has its own page (#/topic/<slug>) with related
   links at the bottom. [titleEn, titleBn, introEn, introBn, pointsEn[], pointsBn[], related[]] */
const TOPICS = {
  history: ["History of Bangladesh","বাংলাদেশের ইতিহাস",
    "From ancient Pundra and Vanga through the Pala and Sena empires, the Bengal Sultanate, Mughal rule, British colonisation and the Pakistan period, to independence in 1971 and the republic that followed.",
    "প্রাচীন পুণ্ড্র ও বঙ্গ থেকে পাল ও সেন সাম্রাজ্য, বাংলা সালতানাত, মুঘল শাসন, ব্রিটিশ উপনিবেশ ও পাকিস্তান আমল হয়ে ১৯৭১ সালের স্বাধীনতা ও পরের প্রজাতন্ত্র পর্যন্ত।",
    ["Mahasthangarh (Bogura) is among Bengal's oldest cities.","The Pala Empire (c. 750–1161) built Somapura Mahavihara at Paharpur.","Bakhtiar Khalji began Muslim rule in 1204; the Bengal Sultanate followed.","Plassey (1757) began British rule; Dhaka University opened in 1921.","1947: East Bengal became East Pakistan. 1952: Language Movement. 1971: independence."],
    ["মহাস্থানগড় (বগুড়া) বাংলার প্রাচীনতম শহরগুলোর একটি।","পাল সাম্রাজ্য (প্রায় ৭৫০–১১৬১) পাহাড়পুরে সোমপুর মহাবিহার গড়ে।","১২০৪ সালে বখতিয়ার খলজি মুসলিম শাসন শুরু করেন; পরে বাংলা সালতানাত।","পলাশী (১৭৫৭) থেকে ব্রিটিশ শাসন; ১৯২১ সালে ঢাকা বিশ্ববিদ্যালয়।","১৯৪৭: পূর্ববঙ্গ হয় পূর্ব পাকিস্তান। ১৯৫২: ভাষা আন্দোলন। ১৯৭১: স্বাধীনতা।"],
    ["liberation-war","language-movement","government","culture"]],
  geography: ["Geography of Bangladesh","বাংলাদেশের ভূগোল",
    "Bangladesh is a low-lying delta country where the Ganges (Padma), Brahmaputra (Jamuna) and Meghna rivers meet and flow into the Bay of Bengal, forming the world's largest river delta.",
    "বাংলাদেশ নিম্নভূমির বদ্বীপ দেশ, যেখানে গঙ্গা (পদ্মা), ব্রহ্মপুত্র (যমুনা) ও মেঘনা মিলে বঙ্গোপসাগরে পড়েছে — বিশ্বের বৃহত্তম নদী বদ্বীপ।",
    ["Area about 147,570 sq km; coastline about 580 km.","8 divisions, 64 districts, about 495 upazilas.","Highest peak: Saka Haphong in Bandarban (about 1,064 m).","Tropical monsoon climate; heavy rain June–September.","The Sundarbans is the world's largest mangrove forest."],
    ["আয়তন প্রায় ১,৪৭,৫৭০ বর্গ কিমি; উপকূল প্রায় ৫৮০ কিমি।","৮ বিভাগ, ৬৪ জেলা, প্রায় ৪৯৫ উপজেলা।","সর্বোচ্চ চূড়া: বান্দরবানের সাকা হাফং (প্রায় ১,০৬৪ মি)।","ক্রান্তীয় মৌসুমি জলবায়ু; জুন–সেপ্টেম্বরে ভারী বৃষ্টি।","সুন্দরবন বিশ্বের বৃহত্তম ম্যানগ্রোভ বন।"],
    ["history","tourism","culture","economy"]],
  culture: ["Culture of Bangladesh","বাংলাদেশের সংস্কৃতি",
    "Bangladeshi culture blends Bangla language and literature, Baul and folk music, festivals such as Pohela Boishakh, Eid and Durga Puja, and a rich food tradition of rice, fish and pitha.",
    "বাংলাদেশি সংস্কৃতিতে মিশেছে বাংলা ভাষা ও সাহিত্য, বাউল ও লোকসংগীত, পহেলা বৈশাখ, ঈদ ও দুর্গাপূজার মতো উৎসব এবং ভাত, মাছ ও পিঠার সমৃদ্ধ খাবার ঐতিহ্য।",
    ["Jamdani weaving and Dhaka rickshaw painting are UNESCO-listed heritage.","The Ekushey Book Fair each February is a major literary festival.","Baul songs preach humanity beyond religion and caste.","Nakshi kantha embroidery tells stories in thread."],
    ["জামদানি বুনন ও ঢাকার রিকশা চিত্র ইউনেস্কো তালিকাভুক্ত ঐতিহ্য।","প্রতি ফেব্রুয়ারিতে অমর একুশে বইমেলা বড় সাহিত্য উৎসব।","বাউল গানে ধর্ম-বর্ণের ঊর্ধ্বে মানবতার কথা।","নকশি কাঁথার সেলাইয়ে সুতোয় গল্প ফুটে ওঠে।"],
    ["history","language-movement","tourism","sports"]],
  tourism: ["Tourism in Bangladesh","বাংলাদেশের পর্যটন",
    "From Cox's Bazar's long sea beach and the Sundarbans mangrove forest to Sajek's cloud hills, Sreemangal's tea gardens and ancient Paharpur, Bangladesh offers river, sea, hill and heritage travel.",
    "কক্সবাজারের দীর্ঘ সমুদ্রসৈকত ও সুন্দরবন থেকে সাজেকের মেঘের পাহাড়, শ্রীমঙ্গলের চা বাগান ও প্রাচীন পাহাড়পুর — বাংলাদেশে নদী, সমুদ্র, পাহাড় ও ঐতিহ্যের ভ্রমণ মেলে।",
    ["Cox's Bazar: about 120 km of natural sandy beach.","Sundarbans: UNESCO site, home of the Royal Bengal tiger.","Saint Martin's: Bangladesh's only coral island.","Sixty Dome Mosque (Bagerhat) and Paharpur are UNESCO heritage sites."],
    ["কক্সবাজার: প্রায় ১২০ কিমি প্রাকৃতিক বালুকাময় সৈকত।","সুন্দরবন: ইউনেস্কো ঐতিহ্য, রয়েল বেঙ্গল টাইগারের আবাস।","সেন্ট মার্টিন: বাংলাদেশের একমাত্র প্রবাল দ্বীপ।","ষাট গম্বুজ মসজিদ (বাগেরহাট) ও পাহাড়পুর ইউনেস্কো ঐতিহ্য।"],
    ["geography","culture","history","economy"]],
  economy: ["Economy of Bangladesh","বাংলাদেশের অর্থনীতি",
    "Bangladesh's economy is led by ready-made garments, agriculture, remittances from migrant workers, and growing pharmaceutical, leather and IT sectors.",
    "বাংলাদেশের অর্থনীতির নেতৃত্বে তৈরি পোশাক, কৃষি, প্রবাসী শ্রমিকদের রেমিট্যান্স এবং বাড়তে থাকা ওষুধ, চামড়া ও তথ্যপ্রযুক্তি খাত।",
    ["Garments are the largest export, sold worldwide.","Rice is the main crop; Bangladesh is among the world's top rice producers.","Remittances from expatriate Bangladeshis are a major source of foreign currency.","Jute, once called the golden fibre, remains a historic export.","Grameen Bank's microcredit model, pioneered by Muhammad Yunus, spread worldwide."],
    ["তৈরি পোশাক সবচেয়ে বড় রপ্তানি, সারা বিশ্বে বিক্রি হয়।","ধান প্রধান ফসল; বাংলাদেশ বিশ্বের শীর্ষ ধান উৎপাদকদের একটি।","প্রবাসী বাংলাদেশিদের রেমিট্যান্স বৈদেশিক মুদ্রার বড় উৎস।","পাট, একসময়ের সোনালি আঁশ, ঐতিহাসিক রপ্তানি।","মুহাম্মদ ইউনূসের গ্রামীণ ব্যাংকের ক্ষুদ্রঋণ মডেল সারা বিশ্বে ছড়িয়েছে।"],
    ["geography","education","government","tourism"]],
  education: ["Education in Bangladesh","বাংলাদেশের শিক্ষা",
    "Bangladesh has primary, secondary (SSC), higher secondary (HSC) and university education in Bangla and English mediums, alongside madrasa education. Dhaka University, founded in 1921, is the oldest university.",
    "বাংলাদেশে প্রাথমিক, মাধ্যমিক (এসএসসি), উচ্চ মাধ্যমিক (এইচএসসি) ও বিশ্ববিদ্যালয় শিক্ষা বাংলা ও ইংরেজি মাধ্যমে চলে, পাশাপাশি মাদ্রাসা শিক্ষা। ১৯২১ সালে প্রতিষ্ঠিত ঢাকা বিশ্ববিদ্যালয় প্রাচীনতম।",
    ["Primary education is free and compulsory in government schools.","Public exams: SSC after class 10 and HSC after class 12.","Famous institutions: Dhaka University, BUET, Rajshahi, Chattogram and Jahangirnagar universities.","BRAC's non-formal schools brought education to millions of poor children."],
    ["সরকারি বিদ্যালয়ে প্রাথমিক শিক্ষা অবৈতনিক ও বাধ্যতামূলক।","পাবলিক পরীক্ষা: দশম শ্রেণির পর এসএসসি, দ্বাদশের পর এইচএসসি।","বিখ্যাত প্রতিষ্ঠান: ঢাকা বিশ্ববিদ্যালয়, বুয়েট, রাজশাহী, চট্টগ্রাম ও জাহাঙ্গীরনগর বিশ্ববিদ্যালয়।","ব্র্যাকের উপানুষ্ঠানিক স্কুল কোটি দরিদ্র শিশুর কাছে শিক্ষা পৌঁছে দিয়েছে।"],
    ["language-movement","economy","culture","government"]],
  sports: ["Sports in Bangladesh","বাংলাদেশের খেলাধুলা",
    "Cricket is Bangladesh's most loved sport, followed by football; kabaddi is the national game. Bangladesh also competes in hockey, chess, golf, archery and shooting.",
    "ক্রিকেট বাংলাদেশের সবচেয়ে প্রিয় খেলা, তারপর ফুটবল; কাবাডি জাতীয় খেলা। হকি, দাবা, গলফ, তীরন্দাজি ও শুটিংয়েও বাংলাদেশ অংশ নেয়।",
    ["Bangladesh won the ICC Trophy in 1997 and gained Test status in 2000.","Shakib Al Hasan is regarded as the country's greatest cricketer.","Niaz Murshed became South Asia's first chess grandmaster in 1987.","Ruman Shana won World Archery bronze in 2019."],
    ["বাংলাদেশ ১৯৯৭ সালে আইসিসি ট্রফি জেতে এবং ২০০০ সালে টেস্ট মর্যাদা পায়।","সাকিব আল হাসান দেশের সর্বকালের সেরা ক্রিকেটার হিসেবে বিবেচিত।","নিয়াজ মোরশেদ ১৯৮৭ সালে দক্ষিণ এশিয়ার প্রথম দাবা গ্র্যান্ডমাস্টার হন।","রোমান সানা ২০১৯ সালে বিশ্ব তীরন্দাজে ব্রোঞ্জ জেতেন।"],
    ["culture","education","history","tourism"]],
  government: ["Government & Constitution","সরকার ও সংবিধান",
    "Bangladesh is a parliamentary republic. The constitution, adopted in 1972, rests on nationalism, socialism, democracy and secularism. The Jatiya Sangsad (parliament) has 350 seats, including 50 reserved for women.",
    "বাংলাদেশ সংসদীয় প্রজাতন্ত্র। ১৯৭২ সালে গৃহীত সংবিধানের ভিত্তি জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতা। জাতীয় সংসদে ৩৫০টি আসন, যার ৫০টি নারীদের জন্য সংরক্ষিত।",
    ["The President is head of state; the Prime Minister leads the government.","The Supreme Court heads the judiciary.","Local government runs through divisions, districts, upazilas and union parishads.","The Jatiya Sangsad Bhaban in Dhaka was designed by Louis Kahn."],
    ["রাষ্ট্রপতি রাষ্ট্রপ্রধান; প্রধানমন্ত্রী সরকারের নেতৃত্ব দেন।","সুপ্রিম কোর্ট বিচার বিভাগের শীর্ষে।","স্থানীয় সরকার চলে বিভাগ, জেলা, উপজেলা ও ইউনিয়ন পরিষদের মাধ্যমে।","ঢাকার জাতীয় সংসদ ভবনের নকশা করেন লুই কান।"],
    ["history","liberation-war","economy","education"]],
  "liberation-war": ["Liberation War 1971","মুক্তিযুদ্ধ ১৯৭১",
    "After the Pakistani military crackdown on 25 March 1971, Bangladesh declared independence on 26 March. In nine months of war, the Mukti Bahini, led by M. A. G. Osmani and organised in eleven sectors, fought alongside Indian forces; Pakistan surrendered in Dhaka on 16 December 1971.",
    "১৯৭১ সালের ২৫ মার্চ পাকিস্তানি সেনাবাহিনীর আক্রমণের পর ২৬ মার্চ বাংলাদেশ স্বাধীনতা ঘোষণা করে। নয় মাসের যুদ্ধে এম এ জি ওসমানীর নেতৃত্বে এগারো সেক্টরে সংগঠিত মুক্তিবাহিনী ভারতীয় বাহিনীর সঙ্গে লড়ে; ১৬ ডিসেম্বর ১৯৭১ ঢাকায় পাকিস্তান আত্মসমর্পণ করে।",
    ["The Mujibnagar government, led by Tajuddin Ahmad, directed the war.","Seven freedom fighters received the Bir Sreshtho, the highest gallantry award.","14 December is Martyred Intellectuals Day.","26 March is Independence Day; 16 December is Victory Day."],
    ["তাজউদ্দীন আহমদের নেতৃত্বে মুজিবনগর সরকার যুদ্ধ পরিচালনা করে।","সাত মুক্তিযোদ্ধা সর্বোচ্চ বীরত্বের খেতাব বীরশ্রেষ্ঠ পেয়েছেন।","১৪ ডিসেম্বর শহীদ বুদ্ধিজীবী দিবস।","২৬ মার্চ স্বাধীনতা দিবস; ১৬ ডিসেম্বর বিজয় দিবস।"],
    ["history","language-movement","government","culture"]],
  "language-movement": ["Language Movement 1952","ভাষা আন্দোলন ১৯৫২",
    "When Pakistan tried to impose Urdu as the only state language, Bengali students protested. On 21 February 1952 police fired on demonstrators in Dhaka, killing Salam, Barkat, Rafiq, Jabbar and others. Bangla was recognised as a state language in 1956, and UNESCO declared 21 February International Mother Language Day in 1999.",
    "পাকিস্তান একমাত্র রাষ্ট্রভাষা হিসেবে উর্দু চাপিয়ে দিতে চাইলে বাঙালি ছাত্ররা প্রতিবাদ করেন। ১৯৫২ সালের ২১ ফেব্রুয়ারি ঢাকায় পুলিশের গুলিতে সালাম, বরকত, রফিক, জব্বারসহ কয়েকজন শহীদ হন। ১৯৫৬ সালে বাংলা রাষ্ট্রভাষার স্বীকৃতি পায় এবং ১৯৯৯ সালে ইউনেস্কো ২১ ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা করে।",
    ["The Shaheed Minar in Dhaka commemorates the language martyrs.","The movement began in 1948 with protests and a general strike.","It inspired Bengali nationalism that led to independence in 1971."],
    ["ঢাকার শহীদ মিনার ভাষা শহীদদের স্মরণে নির্মিত।","আন্দোলন শুরু ১৯৪৮ সালে প্রতিবাদ ও সাধারণ ধর্মঘট দিয়ে।","এটি বাঙালি জাতীয়তাবাদকে অনুপ্রাণিত করে, যা ১৯৭১ সালের স্বাধীনতায় পৌঁছায়।"],
    ["history","liberation-war","education","culture"]],
  symbols: ["National Symbols","জাতীয় প্রতীক",
    "Bangladesh's flag is a red disc on green — the sun rising over the green land, and the blood of martyrs. The anthem 'Amar Sonar Bangla' is by Rabindranath Tagore.",
    "বাংলাদেশের পতাকায় সবুজের ওপর লাল বৃত্ত — সবুজ ভূমির ওপর ওঠা সূর্য ও শহীদদের রক্ত। জাতীয় সংগীত রবীন্দ্রনাথ ঠাকুরের 'আমার সোনার বাংলা'।",
    ["National fruit: jackfruit. Flower: water lily (shapla).","National animal: Royal Bengal tiger. Bird: doyel. Fish: ilish.","National tree: mango. National sport: kabaddi.","National poet: Kazi Nazrul Islam."],
    ["জাতীয় ফল: কাঁঠাল। ফুল: শাপলা।","জাতীয় পশু: রয়েল বেঙ্গল টাইগার। পাখি: দোয়েল। মাছ: ইলিশ।","জাতীয় বৃক্ষ: আম। জাতীয় খেলা: কাবাডি।","জাতীয় কবি: কাজী নজরুল ইসলাম।"],
    ["geography","culture","history","tourism"]],
  rivers: ["Rivers of Bangladesh","বাংলাদেশের নদী",
    "Bangladesh is a riverine delta formed by the Ganges (Padma), Brahmaputra (Jamuna) and Meghna. Banglapedia counts about 700 rivers, streams and channels with a combined length of about 24,140 km; four major networks drain the country: Brahmaputra–Jamuna, Ganges–Padma, Surma–Meghna and the Chattogram region rivers.",
    "বাংলাদেশ গঙ্গা (পদ্মা), ব্রহ্মপুত্র (যমুনা) ও মেঘনার গড়া নদীমাতৃক বদ্বীপ। বাংলাপিডিয়া অনুযায়ী প্রায় ৭০০ নদী, খাল ও প্রবাহের মোট দৈর্ঘ্য প্রায় ২৪,১৪০ কিলোমিটার; চারটি প্রধান নদীব্যবস্থা দেশটিকে সিঞ্চিত করে: ব্রহ্মপুত্র–যমুনা, গঙ্গা–পদ্মা, সুরমা–মেঘনা ও চট্টগ্রাম অঞ্চলের নদী।",
    ["Padma: the main channel of the Ganges in Bangladesh; meets the Jamuna near Goalundo and the Meghna near Chandpur.","Jamuna: the main channel of the Brahmaputra; tributaries include the Tista, Dharla and Dudhkumar.","Meghna: formed by the Surma and Kushiyara; the Surma–Meghna system is about 669 km within Bangladesh (Banglapedia) and the widest river system.","Karnaphuli (about 274 km) flows through Rangamati and Chattogram to the Bay of Bengal; Chattogram region also has the Feni, Sangu, Matamuhuri and Naf.","Rivers carry monsoon water, silt for fertile land, fish, and boats — but also cause floods and erosion."],
    ["পদ্মা: বাংলাদেশে গঙ্গার প্রধান ধারা; গোয়ালন্দের কাছে যমুনা ও চাঁদপুরের কাছে মেঘনার সঙ্গে মেশে।","যমুনা: ব্রহ্মপুত্রের প্রধান ধারা; উপনদী তিস্তা, ধরলা ও দুধকুমার।","মেঘনা: সুরমা ও কুশিয়ারায় গঠিত; সুরমা–মেঘনা ব্যবস্থা বাংলাদেশের ভেতরে প্রায় ৬৬৯ কিলোমিটার (বাংলাপিডিয়া) ও সবচেয়ে প্রশস্ত।","কর্ণফুলী (প্রায় ২৭৪ কিলোমিটার) রাঙ্গামাটি ও চট্টগ্রাম হয়ে বঙ্গোপসাগরে পড়ে; চট্টগ্রাম অঞ্চলে আরও ফেনী, সাঙ্গু, মাতামুহুরী ও নাফ।","নদী বর্ষার পানি, উর্বর পলি, মাছ ও নৌকা বহন করে — আবার বন্যা ও ভাঙনের কারণও হয়।"],
    ["geography","environment","agriculture","transport"]],
  festivals: ["Festivals of Bangladesh","বাংলাদেশের উৎসব",
    "Bangladesh celebrates Muslim, Hindu, Buddhist and Christian festivals alongside Bengali cultural festivals. Eid-ul-Fitr (1 Shawwal) and Eid-ul-Adha (10 Dhu al-Hijjah) are the biggest Muslim festivals; Durga Puja is the biggest Hindu festival; Buddha Purnima marks the Buddha's birth; Christmas (Boro Din) is on 25 December.",
    "বাংলাদেশে মুসলিম, হিন্দু, বৌদ্ধ ও খ্রিস্টান উৎসবের পাশাপাশি বাঙালি সাংস্কৃতিক উৎসব পালিত হয়। ঈদুল ফিতর (১ শাওয়াল) ও ঈদুল আজহা (১০ জিলহজ) মুসলমানদের সবচেয়ে বড় উৎসব; দুর্গাপূজা হিন্দুদের সবচেয়ে বড়; বুদ্ধ পূর্ণিমা বুদ্ধের জন্মদিন; বড়দিন ২৫ ডিসেম্বর।",
    ["Pohela Boishakh (14 April): Bengali New Year, Mangal Shobhajatra processions in Dhaka.","Pohela Falgun (mid-February): first day of spring, yellow clothing.","Ekushey Book Fair: month-long book fair at Bangla Academy in February.","Nabanna: harvest festival of new rice in late autumn.","Shakrain (mid-January): kite festival on Old Dhaka rooftops.","National days: 21 February (Language), 26 March (Independence), 16 December (Victory)."],
    ["পহেলা বৈশাখ (১৪ এপ্রিল): বাংলা নববর্ষ, ঢাকায় মঙ্গল শোভাযাত্রা।","পহেলা ফাল্গুন (ফেব্রুয়ারির মাঝামাঝি): বসন্তের প্রথম দিন, হলুদ পোশাক।","একুশে বইমেলা: ফেব্রুয়ারিতে বাংলা একাডেমিতে মাসব্যাপী বইমেলা।","নবান্ন: হেমন্তের শেষে নতুন ধানের উৎসব।","সাকরাইন (জানুয়ারির মাঝামাঝি): পুরান ঢাকার ছাদে ঘুড়ি উৎসব।","জাতীয় দিবস: ২১ ফেব্রুয়ারি (ভাষা), ২৬ মার্চ (স্বাধীনতা), ১৬ ডিসেম্বর (বিজয়)।"],
    ["culture","food","history","language-movement"]],
  food: ["Food of Bangladesh","বাংলাদেশের খাবার",
    "Rice and fish define Bangladeshi food — the saying goes 'machhe-bhate Bangali' (Bengali by fish and rice). Hilsa (ilish) is the national fish; panta bhat (soaked rice) with fried hilsa is eaten on Pohela Boishakh.",
    "ভাত ও মাছই বাংলাদেশের খাবারের পরিচয় — প্রবাদ আছে 'মাছে-ভাতে বাঙালি'। ইলিশ জাতীয় মাছ; পহেলা বৈশাখে পান্তা ভাত ও ভাজা ইলিশ খাওয়া হয়।",
    ["Famous dishes: kacchi biryani (Old Dhaka), bhuna khichuri, beef kala bhuna (Chattogram), shorshe ilish (mustard hilsa), chingri malai curry, shutki (dried fish).","Sweets: roshogolla, mishti doi (Bogura), chamcham (Tangail), roshmalai (Cumilla).","Pitha: winter rice cakes — bhapa, chitoi, patishapta.","Tea is the everyday drink; Bangladesh grows tea in Sylhet and Chattogram.","Jackfruit is the national fruit; mango (Rajshahi, Chapainawabganj) and litchi (Dinajpur) are famous."],
    ["বিখ্যাত খাবার: কাচ্চি বিরিয়ানি (পুরান ঢাকা), ভুনা খিচুড়ি, গরুর কালা ভুনা (চট্টগ্রাম), সরষে ইলিশ, চিংড়ি মালাই কারি, শুঁটকি।","মিষ্টি: রসগোল্লা, মিষ্টি দই (বগুড়া), চমচম (টাঙ্গাইল), রসমালাই (কুমিল্লা)।","পিঠা: শীতের চালের পিঠা — ভাপা, চিতই, পাটিসাপটা।","চা প্রতিদিনের পানীয়; সিলেট ও চট্টগ্রামে চা চাষ হয়।","কাঁঠাল জাতীয় ফল; আম (রাজশাহী, চাঁপাইনবাবগঞ্জ) ও লিচু (দিনাজপুর) বিখ্যাত।"],
    ["culture","festivals","agriculture","tourism"]],
  transport: ["Transport in Bangladesh","বাংলাদেশের পরিবহন",
    "Roads carry most travel; rivers carry boats and launches; Bangladesh Railway runs intercity trains from Dhaka to Chattogram, Sylhet, Rajshahi, Khulna and other cities. Hazrat Shahjalal International Airport in Dhaka is the main gateway; Chattogram and Sylhet also have international airports.",
    "বেশিরভাগ যাতায়াত সড়কপথে; নদীতে নৌকা ও লঞ্চ; বাংলাদেশ রেলওয়ে ঢাকা থেকে চট্টগ্রাম, সিলেট, রাজশাহী, খুলনাসহ বিভিন্ন শহরে আন্তঃনগর ট্রেন চালায়। ঢাকার হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর প্রধান প্রবেশদ্বার; চট্টগ্রাম ও সিলেটেও আন্তর্জাতিক বিমানবন্দর আছে।",
    ["Padma Bridge (opened 2022) connects the south-west to Dhaka by road and rail.","Jamuna Bridge (Bangabandhu Bridge, 1998) links the north-west across the Jamuna.","Dhaka Metro Rail (MRT Line-6) began service in December 2022.","Rickshaws, CNG auto-rickshaws, buses and ride-sharing apps move city people; rickshaw art is UNESCO-listed heritage.","Chattogram is the main seaport; Mongla and Payra are other major ports."],
    ["পদ্মা সেতু (২০২২ সালে চালু) দক্ষিণ-পশ্চিমাঞ্চলকে সড়ক ও রেলপথে ঢাকার সঙ্গে যুক্ত করেছে।","যমুনা সেতু (বঙ্গবন্ধু সেতু, ১৯৯৮) যমুনা পেরিয়ে উত্তর-পশ্চিমকে যুক্ত করে।","ঢাকা মেট্রোরেল (এমআরটি লাইন-৬) ২০২২ সালের ডিসেম্বরে চালু হয়।","রিকশা, সিএনজি, বাস ও রাইড-শেয়ারিং অ্যাপে শহরের মানুষ চলাচল করে; রিকশা শিল্প ইউনেস্কো ঐতিহ্য তালিকাভুক্ত।","চট্টগ্রাম প্রধান সমুদ্রবন্দর; মোংলা ও পায়রা অন্য বড় বন্দর।"],
    ["economy","rivers","geography","tourism"]],
  agriculture: ["Agriculture of Bangladesh","বাংলাদেশের কৃষি",
    "Agriculture employs a large share of Bangladesh's people. Rice is the main crop (Aus, Aman and Boro seasons); jute was once called the 'golden fibre'; tea, potatoes, vegetables, fish and livestock are also important.",
    "বাংলাদেশের বড় অংশের মানুষ কৃষিতে কাজ করেন। ধান প্রধান ফসল (আউশ, আমন ও বোরো মৌসুম); পাট একসময় 'সোনালি আঁশ' নামে পরিচিত ছিল; চা, আলু, সবজি, মাছ ও পশুপালনও গুরুত্বপূর্ণ।",
    ["Bangladesh is among the world's largest rice producers and a top fish-producing country.","Hilsa, rohu, catla and shrimp are major fishery products; shrimp is exported.","Tea gardens cover Sylhet and Chattogram hills; Sreemangal is the tea capital.","Floods, river erosion and salinity threaten coastal farming; farmers grow saline-tolerant rice varieties.","Mango, jackfruit, banana, litchi and pineapple are major fruits."],
    ["বাংলাদেশ বিশ্বের অন্যতম বড় ধান উৎপাদনকারী ও শীর্ষ মাছ উৎপাদনকারী দেশ।","ইলিশ, রুই, কাতলা ও চিংড়ি প্রধান মৎস্য পণ্য; চিংড়ি রপ্তানি হয়।","সিলেট ও চট্টগ্রামের পাহাড়ে চা বাগান; শ্রীমঙ্গল চায়ের রাজধানী।","বন্যা, নদীভাঙন ও লবণাক্ততা উপকূলের কৃষিকে হুমকি দেয়; কৃষকরা লবণসহিষ্ণু ধান চাষ করেন।","আম, কাঁঠাল, কলা, লিচু ও আনারস প্রধান ফল।"],
    ["economy","rivers","food","environment"]],
  environment: ["Environment & Climate","পরিবেশ ও জলবায়ু",
    "Bangladesh has a tropical monsoon climate: hot humid summers, heavy June–September rains, and mild winters. As a low-lying delta it faces floods, cyclones and sea-level rise, and is among the countries most vulnerable to climate change.",
    "বাংলাদেশের জলবায়ু গ্রীষ্মমণ্ডলীয় মৌসুমি: গরম আর্দ্র গ্রীষ্ম, জুন–সেপ্টেম্বরে ভারী বৃষ্টি, মৃদু শীত। নিম্নভূমির বদ্বীপ হিসেবে বন্যা, ঘূর্ণিঝড় ও সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধির ঝুঁকিতে আছে এবং জলবায়ু পরিবর্তনে সবচেয়ে ঝুঁকিপূর্ণ দেশগুলোর একটি।",
    ["The Sundarbans, the world's largest mangrove forest, protects the coast and shelters Royal Bengal tigers.","Cyclones such as Sidr (2007) and Amphan (2020) struck the coast; cyclone shelters save lives.","Air pollution in Dhaka is a serious health problem in winter.","Haors (wetlands) in the north-east and chars (river islands) shape farming life.","Bangladesh promotes solar power, tree planting and climate adaptation."],
    ["সুন্দরবন, বিশ্বের সবচেয়ে বড় ম্যানগ্রোভ বন, উপকূল রক্ষা করে ও রয়েল বেঙ্গল টাইগারের আবাস।","সিডর (২০০৭) ও আম্পান (২০২০)-এর মতো ঘূর্ণিঝড় উপকূলে আঘাত হেনেছে; আশ্রয়কেন্দ্র প্রাণ বাঁচায়।","শীতে ঢাকার বায়ুদূষণ গুরুতর স্বাস্থ্য সমস্যা।","উত্তর-পূর্বের হাওর ও নদীর চর কৃষিজীবন গড়ে তোলে।","বাংলাদেশ সৌরবিদ্যুৎ, বৃক্ষরোপণ ও জলবায়ু অভিযোজন এগিয়ে নিচ্ছে।"],
    ["geography","rivers","agriculture","tourism"]],
  people: ["People & Ethnic Groups","জনগোষ্ঠী ও জাতিসত্তা",
    "About 170 million people live in Bangladesh (2022 census: 169.8 million). Most are Bengali Muslims; Hindus are the largest minority, with Buddhists, Christians and others. Ethnic minority communities include Chakma, Marma, Tripura, Santal, Garo, Hajong and Manipuri people.",
    "বাংলাদেশে প্রায় ১৭ কোটি মানুষ বাস করেন (২০২২ সালের আদমশুমারি: ১৬.৯৮ কোটি)। বেশিরভাগ বাঙালি মুসলিম; হিন্দু সবচেয়ে বড় সংখ্যালঘু, সঙ্গে বৌদ্ধ, খ্রিস্টান ও অন্যরা। জাতিগত সংখ্যালঘু সম্প্রদায়ের মধ্যে চাকমা, মারমা, ত্রিপুরা, সাঁওতাল, গারো, হাজং ও মণিপুরি জনগোষ্ঠী রয়েছে।",
    ["Bengali is the mother tongue of about 98% of people; ethnic groups speak their own languages too.","Chattogram Hill Tracts (Rangamati, Khagrachhari, Bandarban) are home to many ethnic communities.","Dhaka is the capital and largest city; Chattogram is the port city.","People work in farming, garments, services, business and abroad as migrant workers.","Remittances from expatriate Bangladeshis are a major source of foreign currency."],
    ["প্রায় ৯৮% মানুষের মাতৃভাষা বাংলা; জাতিগোষ্ঠীগুলো নিজেদের ভাষাতেও কথা বলেন।","পার্বত্য চট্টগ্রাম (রাঙ্গামাটি, খাগড়াছড়ি, বান্দরবান) অনেক জাতিগোষ্ঠীর আবাস।","ঢাকা রাজধানী ও সবচেয়ে বড় শহর; চট্টগ্রাম বন্দর নগরী।","মানুষ কৃষি, পোশাক শিল্প, সেবা, ব্যবসা ও প্রবাসে কাজ করেন।","প্রবাসী বাংলাদেশিদের পাঠানো রেমিট্যান্স বৈদেশিক মুদ্রার বড় উৎস।"],
    ["culture","festivals","economy","geography"]],
  language: ["Bangla Language & Literature","বাংলা ভাষা ও সাহিত্য",
    "Bangla is one of the world's most spoken languages. Rabindranath Tagore won the Nobel Prize in Literature in 1913; Kazi Nazrul Islam is the national poet. The 1952 Language Movement made Bangla a state language and inspired UNESCO's International Mother Language Day (21 February).",
    "বাংলা বিশ্বের অন্যতম বেশি কথিত ভাষা। রবীন্দ্রনাথ ঠাকুর ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার পান; কাজী নজরুল ইসলাম জাতীয় কবি। ১৯৫২ সালের ভাষা আন্দোলন বাংলাকে রাষ্ট্রভাষা করে এবং ইউনেস্কোর আন্তর্জাতিক মাতৃভাষা দিবসের (২১ ফেব্রুয়ারি) অনুপ্রেরণা হয়।",
    ["Great writers: Bankim Chandra, Michael Madhusudan Dutt, Sarat Chandra, Jasimuddin, Humayun Ahmed.","Bangla Academy (1955) promotes Bangla language and literature; it hosts the Ekushey Book Fair.","Baul songs of Lalon Shah are UNESCO-listed intangible heritage.","Bangla uses its own script, developed from the Brahmi family.","Modern Bangla cinema, drama and music reach audiences worldwide."],
    ["মহান লেখক: বঙ্কিমচন্দ্র, মাইকেল মধুসূদন দত্ত, শরৎচন্দ্র, জসীমউদ্দীন, হুমায়ূন আহমেদ।","বাংলা একাডেমি (১৯৫৫) বাংলা ভাষা ও সাহিত্য এগিয়ে নেয়; একুশে বইমেলার আয়োজক।","লালন শাহের বাউল গান ইউনেস্কোর অধরা ঐতিহ্য তালিকাভুক্ত।","বাংলা নিজস্ব লিপি ব্যবহার করে, যা ব্রাহ্মী লিপি পরিবার থেকে এসেছে।","আধুনিক বাংলা চলচ্চিত্র, নাটক ও সংগীত বিশ্বজুড়ে দর্শক পায়।"],
    ["language-movement","culture","education","history"]],

};

const I18N = {
  bn: { brandSub:"আমাদের বাংলাদেশ", navHome:"হোম", navHistory:"ইতিহাস", navGeography:"ভূগোল", navMap:"ম্যাপ",
    navDistricts:"জেলা", navCulture:"সংস্কৃতি", navTourism:"পর্যটন", navPeople:"বিখ্যাত মানুষ", navNews:"খবর", navQa:"প্রশ্নোত্তর",
    heroKicker:"জানুন · খুঁজুন · আবিষ্কার করুন", heroTitle:"আমাদের বাংলাদেশ",
    heroSub:"ইতিহাস, ভূগোল, সংস্কৃতি ও মানুষের গল্প — এক ঠিকানায়",
    searchLabel:"বাংলাদেশ সম্পর্কে প্রশ্ন করুন", searchPlaceholder:"বাংলাদেশ সম্পর্কে প্রশ্ন করুন...", searchBtn:"খুঁজুন",
    popular:"জনপ্রিয়:", heroCaption:"রাতারগুল জলাবন, সিলেট",
    statDivisions:"বিভাগ", statDistricts:"জেলা", statUpazilas:"উপজেলা", statArea:"বর্গ কিমি আয়তন", statIndependence:"স্বাধীনতা",
    mapTag:"ইন্টারঅ্যাক্টিভ ম্যাপ", mapTitle:"বাংলাদেশের ম্যাপ",
    mapLead:"আপনার বিভাগ, জেলা ও উপজেলা খুঁজে বের করুন — zoom করে কাছ থেকে দেখুন।",
    tabDivision:"বিভাগ", tabDistrict:"জেলা", tabUpazila:"উপজেলা",
    mapSearchLabel:"জায়গা খুঁজুন", mapSearchPlaceholder:"বিভাগ / জেলা / উপজেলা খুঁজুন...",
    catTitle:"বিষয় অনুযায়ী খুঁজুন", catLead:"বাংলাদেশ সম্পর্কে সব তথ্য এখন আপনার হাতের মুঠোয়",
    catHistory:"ইতিহাস", catGeography:"ভূগোল", catDistricts:"৬৪ জেলা", catCulture:"সংস্কৃতি",
    catTourism:"পর্যটন", catPeople:"বিখ্যাত মানুষ", catQa:"প্রশ্নোত্তর",
    historyTitle:"ইতিহাস", historyLead:"প্রাচীন বঙ্গ থেকে স্বাধীন বাংলাদেশ — গুরুত্বপূর্ণ মুহূর্তগুলো।",
    geoTitle:"ভূগোল ও জাতীয় পরিচয়", geoLead:"নদীমাতৃক বাংলাদেশের ভূমি, নদী, প্রকৃতি ও জাতীয় প্রতীক।",
    districtsTitle:"৬৪ জেলা", districtsLead:"বিভাগ অনুযায়ী সব জেলা। জেলায় চাপ দিলে বিস্তারিত তথ্য দেখা যাবে।",
    districtFilterLabel:"জেলা খুঁজুন", districtFilterPlaceholder:"জেলার নাম লিখুন...",
    cultureTitle:"সংস্কৃতি", cultureLead:"ভাষা, উৎসব, খাবার, পোশাক ও লোকসংস্কৃতি।",
    tourismTitle:"পর্যটন", tourismLead:"বাংলাদেশের বিখ্যাত দর্শনীয় স্থান।",
    peopleTitle:"বিখ্যাত মানুষ", peopleLead:"বাংলাদেশের বিখ্যাত ব্যক্তিদের সংক্ষিপ্ত জীবনী।",
    peopleFilterLabel:"বিখ্যাত মানুষ খুঁজুন", peopleFilterPlaceholder:"নাম লিখুন...",
    qaTitle:"প্রশ্নোত্তর", qaLead:"বাংলাদেশ সম্পর্কে যেকোনো প্রশ্ন করুন — উত্তর এখানেই পাবেন।",
    qaLabel:"আপনার প্রশ্ন", qaPlaceholder:"যেমন: বাংলাদেশের জাতীয় ফল কী?", qaBtn:"উত্তর খুঁজুন",
    faqTitle:"সাধারণ প্রশ্ন", footerText:"বাংলাদেশ সম্পর্কে জানার এক ঠিকানা — ourbangladesh.cv",
    footerCredit:"ম্যাপ: OpenStreetMap · সব ছবি রিয়েল, ট্রাস্টেড সোর্স Wikimedia Commons থেকে · তথ্য: Wikipedia (CC BY-SA) ও বাংলাদেশ পরিসংখ্যান ব্যুরো · আবহাওয়া: Open-Meteo · নামাজ: Aladhan",
    divisionsList:"৮টি বিভাগ", districtsList:"৬৪টি জেলা", upazilasList:"উপজেলা",
    population:"জনসংখ্যা (আনুমানিক, ২০২২ আদমশুমারি)", divisionWord:"বিভাগ", districtWord:"জেলা", upazilaWord:"উপজেলা",
    inDivision:"বিভাগে", inDistrict:"জেলায়", districtsIn:"এই বিভাগের জেলা", upazilasIn:"এই জেলার উপজেলা",
    mapLoading:"সব উপজেলার তথ্য লোড হচ্ছে...", mapLoaded:"সব বিভাগ, জেলা ও উপজেলা লোড হয়েছে।",
    mapOffline:"অফলাইন তথ্য দেখানো হচ্ছে; ইন্টারনেট থাকলে সব উপজেলা লোড হবে।",
    mapPick:"তালিকা থেকে একটি জায়গা বেছে নিন, অথবা ম্যাপে চিহ্নে চাপ দিন।",
    localAnswer:"এই ওয়েবসাইট থেকে", aiAnswer:"AI উত্তর", thinking:"উত্তর খোঁজা হচ্ছে...",
    aiFail:"AI উত্তর এখন পাওয়া যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।", retry:"আবার চেষ্টা করুন",
    noLocal:"এই প্রশ্নের সরাসরি উত্তর সাইটে নেই — AI উত্তর নিচে দেওয়া হলো।",
    todayTitle:"আজকের বাংলাদেশ", todayLead:"আপনার এলাকার আবহাওয়া ও নামাজের সময়, আর সামনের সরকারি ছুটি।",
    weatherTitle:"আবহাওয়া", prayerTitle:"নামাজের সময়", holidayTitle:"ছুটির দিন",
    humidity:"আর্দ্রতা", wind:"বাতাস", maxMin:"সর্বোচ্চ / সর্বনিম্ন", sunrise:"সূর্যোদয়", sunset:"সূর্যাস্ত",
    nextWord:"পরবর্তী", nextPrayer:"পরবর্তী নামাজ", approxWord:"সম্ভাব্য", govHoliday:"সরকারি ছুটি",
    holidayNote:"চাঁদ দেখার ওপর নির্ভরশীল ছুটির তারিখ একদিন এদিক-ওদিক হতে পারে।", holidayNone:"এই বছরের ছুটির তালিকা শেষ; নতুন বছরের তালিকা শীঘ্রই যোগ হবে।",
    loading:"লোড হচ্ছে...", sourceWord:"সূত্র", yourArea:"আপনার এলাকা অনুযায়ী", fallbackLoc:"ডিফল্ট", lastSaved:"শেষ সেভ করা তথ্য", weatherLoading:"আবহাওয়া লোড হচ্ছে...", prayerLoading:"নামাজের সময় লোড হচ্ছে...",
    weatherFail:"আবহাওয়ার তথ্য এখন পাওয়া যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",
    prayerFail:"নামাজের সময় এখন পাওয়া যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",
    areaWord:"আয়তন", sqKm:"বর্গ কিমি", detailsWord:"বিস্তারিত জানুন", seeOnMap:"ম্যাপে দেখুন", closeWord:"বন্ধ করুন",
    notFound:"কিছু পাওয়া যায়নি।", askFirst:"আগে একটি প্রশ্ন লিখুন।",
    readBio:"জীবনী পড়ুন", peopleWord:"জন", backWord:"পেছনে", homeWord:"হোম", similarWord:"একই রকম আরও",
    peopleFromHere:"এই এলাকার বিখ্যাত মানুষ", topicWord:"বিষয়", photoWord:"ছবি", viewAllPeople:"সব বিখ্যাত মানুষ দেখুন", viewAllNews:"সব খবর দেখুন",
    moreTitle:"আরও জানুন", moreLead:"অর্থনীতি, শিক্ষা, খেলা, সরকারসহ বাংলাদেশের সব বিষয় — প্রতিটি বিষয়ের আলাদা পেজ।",
    searchPages:"পেজে যান", newsTag:"সর্বশেষ হালনাগাদ", newsTitle:"বাংলাদেশের নতুন খবর",
    newsLead:"গুরুত্বপূর্ণ নতুন খবর ও তথ্য — বিশ্বস্ত সূত্র থেকে, সূত্রের লিংকসহ।", readSource:"সূত্রে পড়ুন", readFull:"পুরো খবর পড়ুন", allNews:"সব খবর", newsDetailNote:"এই পোস্টের সব বিস্তারিত এখানে দেওয়া হলো। আরও তথ্যের জন্য সূত্রের লিংকে যান।", notFoundTitle:"পেজটি পাওয়া যায়নি", notFoundText:"এই লিংকের পেজটি নেই। হোম পেজে ফিরে যান, অথবা ওপরে সার্চ করে খুঁজুন।", goHome:"হোম পেজে যান", readDetails:"বিস্তারিত পড়ুন", placeWord:"দর্শনীয় স্থান", cultureWord:"সংস্কৃতি", factWord:"তথ্য", eventWord:"ইতিহাসের ঘটনা", questionWord:"প্রশ্ন", footerAbout:"আমাদের সম্পর্কে", footerAboutText:"Our Bangladesh বাংলাদেশ সম্পর্কে জানার ওয়েবসাইট — ইতিহাস, ভূগোল, ৬৪ জেলা, বিখ্যাত মানুষ, সংস্কৃতি, পর্যটন আর প্রতিদিনের খবর, বাংলা ও ইংরেজিতে। প্রতিটি বিষয়ের আলাদা পেজ।", footerSources:"সূত্র ও কৃতজ্ঞতা", footerExplore:"ঘুরে দেখুন"
  },
  en: { brandSub:"Our Bangladesh", navHome:"Home", navHistory:"History", navGeography:"Geography", navMap:"Map",
    navDistricts:"Districts", navCulture:"Culture", navTourism:"Tourism", navPeople:"Famous People", navNews:"News", navQa:"Q&A",
    heroKicker:"Know · Search · Discover", heroTitle:"Our Bangladesh",
    heroSub:"History, geography, culture and people's stories — at one address",
    searchLabel:"Ask about Bangladesh", searchPlaceholder:"Ask a question about Bangladesh...", searchBtn:"Search",
    popular:"Popular:", heroCaption:"Ratargul Swamp Forest, Sylhet",
    statDivisions:"Divisions", statDistricts:"Districts", statUpazilas:"Upazilas", statArea:"sq km area", statIndependence:"Independence",
    mapTag:"Interactive map", mapTitle:"Map of Bangladesh",
    mapLead:"Find your division, district and upazila — zoom in to see closely.",
    tabDivision:"Division", tabDistrict:"District", tabUpazila:"Upazila",
    mapSearchLabel:"Search a place", mapSearchPlaceholder:"Search division / district / upazila...",
    catTitle:"Browse by topic", catLead:"Everything about Bangladesh, now in your hand",
    catHistory:"History", catGeography:"Geography", catDistricts:"64 Districts", catCulture:"Culture",
    catTourism:"Tourism", catPeople:"Famous People", catQa:"Q&A",
    historyTitle:"History", historyLead:"From ancient Bengal to independent Bangladesh — the key moments.",
    geoTitle:"Geography & national identity", geoLead:"Land, rivers, nature and national symbols of riverine Bangladesh.",
    districtsTitle:"64 Districts", districtsLead:"All districts by division. Tap a district to see its details.",
    districtFilterLabel:"Search districts", districtFilterPlaceholder:"Type a district name...",
    cultureTitle:"Culture", cultureLead:"Language, festivals, food, clothing and folk culture.",
    tourismTitle:"Tourism", tourismLead:"Famous places to visit in Bangladesh.",
    peopleTitle:"Famous People", peopleLead:"Short biographies of famous people of Bangladesh.",
    peopleFilterLabel:"Search famous people", peopleFilterPlaceholder:"Type a name...",
    qaTitle:"Q&A", qaLead:"Ask any question about Bangladesh — find the answer here.",
    qaLabel:"Your question", qaPlaceholder:"e.g. What is the national fruit of Bangladesh?", qaBtn:"Find answer",
    faqTitle:"Common questions", footerText:"One address to know Bangladesh — ourbangladesh.cv",
    footerCredit:"Map: OpenStreetMap · All photos are real, from the trusted source Wikimedia Commons · Facts: Wikipedia (CC BY-SA) & Bangladesh Bureau of Statistics · Weather: Open-Meteo · Prayer: Aladhan",
    divisionsList:"8 divisions", districtsList:"64 districts", upazilasList:"Upazilas",
    population:"Population (approx., 2022 census)", divisionWord:"Division", districtWord:"District", upazilaWord:"Upazila",
    inDivision:"division", inDistrict:"district", districtsIn:"Districts in this division", upazilasIn:"Upazilas in this district",
    mapLoading:"Loading all upazila data...", mapLoaded:"All divisions, districts and upazilas loaded.",
    mapOffline:"Showing offline data; with internet, all upazilas will load.",
    mapPick:"Choose a place from the list, or tap a marker on the map.",
    localAnswer:"From this website", aiAnswer:"AI answer", thinking:"Searching for an answer...",
    aiFail:"The AI answer is not available right now. Check your internet and try again.", retry:"Try again",
    noLocal:"No direct answer on this site — the AI answer is below.",
    todayTitle:"Today in Bangladesh", todayLead:"Weather and prayer times for your area, and upcoming public holidays.",
    weatherTitle:"Weather", prayerTitle:"Prayer Times", holidayTitle:"Public Holidays",
    humidity:"Humidity", wind:"Wind", maxMin:"Max / Min", sunrise:"Sunrise", sunset:"Sunset",
    nextWord:"next", nextPrayer:"Next prayer", approxWord:"approx.", govHoliday:"Government holiday",
    holidayNote:"Moon-dependent holiday dates may shift by a day with moon sighting.", holidayNone:"This year's holiday list has ended; the new year's list will be added soon.",
    loading:"Loading...", sourceWord:"Source", yourArea:"for your area", fallbackLoc:"default", lastSaved:"Last saved info", weatherLoading:"Loading weather...", prayerLoading:"Loading prayer times...",
    weatherFail:"Weather is not available right now. Check your internet and try again.",
    prayerFail:"Prayer times are not available right now. Check your internet and try again.",
    areaWord:"Area", sqKm:"sq km", detailsWord:"Details", seeOnMap:"See on map", closeWord:"Close",
    notFound:"Nothing found.", askFirst:"Please write a question first.",
    readBio:"Read biography", peopleWord:"people", backWord:"Back", homeWord:"Home", similarWord:"Similar / Related",
    peopleFromHere:"Famous people from here", topicWord:"Topic", photoWord:"Photo", viewAllPeople:"See all famous people", viewAllNews:"See all news",
    moreTitle:"Know More", moreLead:"Economy, education, sports, government and more — every topic has its own page.",
    searchPages:"Go to page", newsTag:"Latest updates", newsTitle:"Latest Bangladesh News",
    newsLead:"Important new news and information — from trusted sources, with source links.", readSource:"Read at source", readFull:"Read the full post", allNews:"All news", newsDetailNote:"All the details of this post are given here. For more, follow the source link.", notFoundTitle:"Page not found", notFoundText:"This link has no page. Go back home, or search above.", goHome:"Go to home page", readDetails:"Read details", placeWord:"Place to visit", cultureWord:"Culture", factWord:"Fact", eventWord:"History event", questionWord:"Question", footerAbout:"About us", footerAboutText:"Our Bangladesh is a website to know Bangladesh — history, geography, 64 districts, famous people, culture, tourism and daily news, in Bangla and English. Every topic has its own page.", footerSources:"Sources & credits", footerExplore:"Explore"
  }
};


/* ---------- Latest news / updates (trusted sources only) ---------- */
const NEWS = [
  { dateBn:"২ জানুয়ারি ২০২৭", dateEn:"2 January 2027",
    titleBn:"তেঁতুলিয়া সীমান্তে আটক বিএসএফ সদস্যকে ফেরত দিল বিজিবি",
    titleEn:"BGB hands back detained BSF member at Tetulia border",
    bodyBn:"পঞ্চগড়ের তেঁতুলিয়া সীমান্ত দিয়ে বাংলাদেশে ঢুকে পড়ায় আটক ভারতীয় সীমান্তরক্ষী বাহিনী বিএসএফের সদস্য শ্রী রাজনকে (৪০) আটকের প্রায় নয় ঘণ্টা পর ফেরত দিয়েছে বর্ডার গার্ড বাংলাদেশ (বিজিবি)। শুক্রবার সন্ধ্যা ৭টায় দুই বাহিনীর অধিনায়ক পর্যায়ের পতাকা বৈঠকের মাধ্যমে তাঁকে হস্তান্তর করা হয়। ঘটনার পর ওই সীমান্তে বিজিবির টহল আরও জোরদার করা হয়েছে।",
    bodyEn:"Border Guard Bangladesh (BGB) has handed back Shri Rajan, 40, a member of India's Border Security Force (BSF) who was detained after crossing into Bangladesh through the Tetulia border in Panchagarh, about nine hours after he was held. He was transferred on Friday evening through a commander-level flag meeting between the two forces. BGB patrols along that stretch of the border have been stepped up since the incident.",
    source:"Jamuna TV", tags:["border","panchagarh","bsf","bgb"],
    url:"https://www.jamuna.tv/all-bangladesh/670752" },
  { dateBn:"২ জানুয়ারি ২০২৭", dateEn:"2 January 2027",
    titleBn:"আজ ও কাল দেশব্যাপী ৪৮ ঘণ্টার হরতালের ডাক আওয়ামী লীগের",
    titleEn:"Awami League calls 48-hour nationwide hartal for today and tomorrow",
    bodyBn:"কার্যক্রম-নিষিদ্ধ আওয়ামী লীগ শনিবার ও রোববার (২ ও ৩ জানুয়ারি) সারা দেশে ৪৮ ঘণ্টার সর্বাত্মক হরতালের ডাক দিয়েছে। শুক্রবার রাতে দলের প্রেসিডিয়াম সদস্য জাহাঙ্গীর কবির নানক ভিডিও বার্তায় এবং শনিবার ভোরে দলের সামাজিক যোগাযোগমাধ্যমের পোস্টে এই কর্মসূচি ঘোষণা করা হয়; সরকারের পতনের এক দফা দাবি ও গোপালগঞ্জসহ বিভিন্ন জায়গায় হত্যাকাণ্ডের প্রতিবাদে এই হরতাল ডাকা হয়েছে বলে জানিয়েছে দলটি। হরতালে বাস, ট্রাক, ট্রেন ও লঞ্চ চলাচল এবং দোকানপাট, শিল্পকারখানা, সরকারি-বেসরকারি অফিস, আদালত, ব্যাংক ও শিক্ষাপ্রতিষ্ঠান বন্ধ রাখার আহ্বান জানানো হয়েছে; প্রতিদিন বিক্ষোভ ও মশাল মিছিলের কথাও বলা হয়েছে। অ্যাম্বুলেন্স, হাসপাতাল, ফার্মেসি, ফায়ার সার্ভিস ও সংবাদমাধ্যমসহ জরুরি সেবা হরতালের আওতার বাইরে থাকবে বলে জানিয়েছে দলটি। হরতালের ডাক নিয়ে সরকারের তাৎক্ষণিক প্রতিক্রিয়া পাওয়া যায়নি।",
    bodyEn:"The activities-banned Awami League has called a 48-hour nationwide hartal (general strike) for Saturday and Sunday, 2 and 3 January. The programme was announced by presidium member Jahangir Kabir Nanak in a video message on Friday night and in a party post on social media early on Saturday; the party said the hartal presses its one-point demand for the fall of the government and protests killings in Gopalganj and elsewhere. It called for buses, trucks, trains and launches to stay off the roads and waterways, and for shops, industries, government and private offices, courts, banks and educational institutions to remain closed, with demonstrations and torch processions every day. Emergency services — ambulances, hospitals, pharmacies, the fire service and news media — will remain outside the hartal, the party said. No immediate government reaction to the hartal call was available.",
    source:"ANI",
    url:"https://www.odishapost.news/news/bangladesh-awami-league-announces-48-hour-hartal-amid-gopalganj-violence-demands-pm-tarique-rahmans-resignation20270102024637/" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"স্বরাষ্ট্রমন্ত্রীর পদত্যাগ আবারও চাইল জামায়াত",
    titleEn:"Jamaat again demands home minister's resignation",
    bodyBn:"গত এক মাসে ‘পতিত ফ্যাসিস্ট শক্তির অপতৎপরতা’ ঠেকাতে ব্যর্থ হওয়ার অভিযোগ তুলে স্বরাষ্ট্রমন্ত্রী সালাহউদ্দিন আহমদের পদত্যাগ আবারও দাবি করেছেন জামায়াতে ইসলামীর আমির ডা. শফিকুর রহমান। শুক্রবার দুপুরে রাজধানীর মিরপুর ১৩ নম্বরে এক নাগরিক সমাবেশে তিনি এ দাবি জানান।",
    bodyEn:"Jamaat-e-Islami Ameer Dr Shafiqur Rahman has again demanded the resignation of Home Minister Salahuddin Ahmed, accusing him of failing to stop the activities of what he called the fallen fascist forces over the past month. He made the demand at a citizens' rally in Mirpur 13 of the capital on Friday noon.",
    source:"Jamuna TV", tags:["politics","jamaat","dhaka"],
    url:"https://www.jamuna.tv/politics/670739" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"৫ জানুয়ারি দিবাগত রাতে পবিত্র শবে মেরাজ",
    titleEn:"Holy Shab-e-Meraj to be observed on the night of 5 January",
    bodyBn:"আগামী মঙ্গলবার ৫ জানুয়ারি দিবাগত রাতে সারা দেশে যথাযোগ্য ধর্মীয় মর্যাদায় পালিত হবে পবিত্র শবে মেরাজ। হিজরি সনের রজব মাসের ২৬ তারিখ দিবাগত রাতে মুসলিমরা এই রাতটি পালন করেন।",
    bodyEn:"The holy Shab-e-Meraj will be observed across the country with due religious solemnity on the night of Tuesday, 5 January. Muslims observe the night on the 26th of the Hijri month of Rajab.",
    source:"Jamuna TV", tags:["religion","shab-e-meraj"],
    url:"https://www.jamuna.tv/misc/670748" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"ছাত্রশিবিরের নতুন সভাপতি সিবগাতুল্লাহ, সেক্রেটারি আজাদ",
    titleEn:"Sibgatullah new Shibir president, Azad secretary",
    bodyBn:"বাংলাদেশ ইসলামী ছাত্রশিবিরের ২০২৭ সেশনের কেন্দ্রীয় সভাপতি নির্বাচিত হয়েছেন ঢাকা বিশ্ববিদ্যালয়ের শিক্ষার্থী সিবগাতুল্লাহ সিবগা; আগের সেশনে তিনি সংগঠনটির সেক্রেটারি ছিলেন। সাধারণ সম্পাদক হয়েছেন রাজশাহী বিশ্ববিদ্যালয়ের শিক্ষার্থী আজিজুর রহমান আজাদ। শুক্রবার জাতীয় সংসদ ভবনের এলডি হলসংলগ্ন মাঠে কেন্দ্রীয় সদস্য সম্মেলনে তাঁদের নির্বাচিত করা হয়।",
    bodyEn:"Sibgatullah Sibga, a Dhaka University student, has been elected central president of Bangladesh Islami Chhatra Shibir for the 2027 session; he served as the organisation's secretary in the previous session. Azizur Rahman Azad, a Rajshahi University student, has been made general secretary. They were elected at the central members' conference on the field beside the LD Hall of the Jatiya Sangsad Bhaban on Friday.",
    source:"Jamuna TV", tags:["politics","shibir","students"],
    url:"https://www.jamuna.tv/politics/670735" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"ছাত্রদলের প্রতিষ্ঠাবার্ষিকী সমাবেশে প্রধানমন্ত্রী তারেক রহমান",
    titleEn:"PM Tarique Rahman joins Chhatra Dal founding anniversary rally",
    bodyBn:"বাংলাদেশ জাতীয়তাবাদী ছাত্রদলের ৪৮তম প্রতিষ্ঠাবার্ষিকী উপলক্ষে রাজধানীর কেন্দ্রীয় শহীদ মিনারে আয়োজিত ছাত্রসমাবেশে প্রধান অতিথি হিসেবে যোগ দিয়েছেন প্রধানমন্ত্রী ও বিএনপির চেয়ারম্যান তারেক রহমান। শুক্রবার দুপুর আড়াইটার পর তিনি মঞ্চে উপস্থিত হন; সমাবেশ শেষে সন্ধ্যায় সাংস্কৃতিক অনুষ্ঠানের আয়োজন রাখা হয়। ১৯৭৯ সালের ১ জানুয়ারি বিএনপির প্রতিষ্ঠাতা জিয়াউর রহমান ছাত্রদল প্রতিষ্ঠা করেন; প্রতিষ্ঠাবার্ষিকীতে তিন দিনের কেন্দ্রীয় কর্মসূচি নিয়েছে সংগঠনটি, যার অংশ হিসেবে শনিবার ও রোববার দেশের সব শিক্ষাপ্রতিষ্ঠানে শোভাযাত্রা হবে।",
    bodyEn:"Prime Minister and BNP Chairman Tarique Rahman joined the student rally at the Central Shaheed Minar in the capital as chief guest on the 48th founding anniversary of Bangladesh Jatiyatabadi Chhatra Dal. He arrived on stage after 2:30pm on Friday; a cultural programme was arranged for the evening after the rally. BNP founder Ziaur Rahman founded Chhatra Dal on 1 January 1979; the organisation has taken a three-day central programme for the anniversary, including processions at educational institutions across the country on Saturday and Sunday.",
    source:"Jamuna TV", tags:["politics","bnp","chhatra-dal","dhaka"],
    url:"https://www.jamuna.tv/politics/670728" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"ঢাকা আন্তর্জাতিক বাণিজ্য মেলার ৩১তম আসর শুরু",
    titleEn:"31st Dhaka International Trade Fair begins",
    bodyBn:"ঢাকা আন্তর্জাতিক বাণিজ্য মেলার ৩১তম আসর শুরু হয়েছে শুক্রবার বিকেলে; নারায়ণগঞ্জের রূপগঞ্জের পূর্বাচলে বাংলাদেশ-চায়না ফ্রেন্ডশিপ এক্সিবিশন সেন্টারে মেলার উদ্বোধন করেন রাষ্ট্রপতি মির্জা ফখরুল ইসলাম আলমগীর। এবারের মেলায় রয়েছে ৩৩০টি স্টল ও প্যাভিলিয়ন, অংশ নিচ্ছে ছয়টি দেশের ১৩টি প্রতিষ্ঠান।",
    bodyEn:"The 31st Dhaka International Trade Fair began on Friday afternoon; President Mirza Fakhrul Islam Alamgir inaugurated the fair at the Bangladesh-China Friendship Exhibition Centre in Purbachal, Rupganj of Narayanganj. This year's fair has 330 stalls and pavilions, with 13 companies from six countries taking part.",
    source:"Jamuna TV", tags:["economy","trade-fair","dhaka"],
    url:"https://www.jamuna.tv/economy/670715" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"টুঙ্গিপাড়ায় সংঘর্ষে নিহত ৬, আহত অন্তত ২০; গোপালগঞ্জে ১৪৪ ধারা",
    titleEn:"Six killed, at least 20 injured in Tungipara clash; Section 144 imposed across Gopalganj",
    bodyBn:"শুক্রবার সন্ধ্যায় গোপালগঞ্জের টুঙ্গিপাড়া উপজেলার পাটগাতী এলাকায় কার্যক্রম-নিষিদ্ধ আওয়ামী লীগের নেতাকর্মীদের সঙ্গে আইনশৃঙ্খলা বাহিনীর সংঘর্ষে ছয়জন নিহত ও অন্তত ২০ জন আহত হয়েছেন। গোপালগঞ্জ মেডিকেল কলেজ হাসপাতালের সহকারী পরিচালক ডা. হাবিবুর রহমান জানিয়েছেন, হাসপাতালে মোট ২৬ জনকে আনা হয়েছিল; ছয়জনের মৃত্যু হয়েছে, বাকি ২০ জন চিকিৎসাধীন, নিহতদের সবার শরীরে গুলির চিহ্ন ছিল। নিহতদের মধ্যে পাটগাতী গ্রামের আলিম শেখের (৩০) পরিচয় নিশ্চিত হয়েছে। প্রত্যক্ষদর্শীদের ভাষ্য, নেতাকর্মীদের গ্রেপ্তারের প্রতিবাদে মিছিল বের হলে তা থামাতে গেলে সংঘর্ষ বাধে। ঘটনার পর জেলা প্রশাসন পরবর্তী নির্দেশ না দেওয়া পর্যন্ত পুরো গোপালগঞ্জ জেলায় ফৌজদারি কার্যবিধির ১৪৪ ধারা জারি করেছে।",
    bodyEn:"Six people were killed and at least 20 others injured in a clash between law enforcement agencies and activists of the activities-banned Awami League in the Patgati area of Tungipara upazila, Gopalganj, on Friday evening. Dr Habibur Rahman, assistant director of Gopalganj Medical College Hospital, said 26 people were brought to the hospital; six had died and 20 were still receiving treatment, and all six deceased had bullet wounds. One of the deceased was identified as Alim Sheikh, 30, of Patgati village. Witnesses said the clash broke out when law enforcers tried to stop a procession protesting the arrests of party leaders and activists. After the incident, the district administration imposed Section 144 of the Code of Criminal Procedure across the whole of Gopalganj district until further notice.",
    source:"The Business Standard (TBS) / Ajker Patrika",
    url:"https://www.tbsnews.net/bangladesh/death-toll-gopalganj-clash-rises-six-20-injured-1649086" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"১৭ দিন পর পদ্মা সেতু রুটে আবার ট্রেন চলাচল শুরু",
    titleEn:"Train services via Padma Bridge resume after 17 days",
    bodyBn:"সহিংসতা ও নিরাপত্তা উদ্বেগে ১৭ দিন বন্ধ থাকার পর শুক্রবার পদ্মা সেতু রুটে ট্রেন চলাচল আবার শুরু হয়েছে; ঢাকা–বেনাপোল রুটের আন্তনগর রূপসী বাংলা এক্সপ্রেস চলাচল শুরু করেছে। তবে নিরাপত্তার কারণে আপাতত ফরিদপুরের ভাঙ্গা জংশন এবং গোপালগঞ্জের মুকসুদপুর ও কাশিয়ানী স্টেশনে ট্রেন থামবে না। ঢাকা–গোপালগঞ্জ রুটের অভিযাত্রী কমিউটার ট্রেন পরে চালু হবে, আর রাজশাহী–টুঙ্গিপাড়া রুটের টুঙ্গিপাড়া এক্সপ্রেস আপাতত রাজশাহী–রাজবাড়ী পর্যন্ত চলবে বলে জানিয়েছে বাংলাদেশ রেলওয়ে।",
    bodyEn:"Train services on the Padma Bridge route resumed on Friday after a 17-day suspension due to violence and security concerns, with the intercity Ruposhi Bangla Express on the Dhaka–Benapole route restarting operations. For security reasons, trains will not stop for the time being at Bhanga Junction in Faridpur and at Muksudpur and Kashiani stations in Gopalganj. Bangladesh Railway said the Abhijatri commuter train on the Dhaka–Gopalganj route will resume later, and the Tungipara Express will run only between Rajshahi and Rajbari for now.",
    source:"The Business Standard (TBS) / Bangladesh Railway",
    url:"https://www.tbsnews.net/bangladesh/train-services-resume-through-gopalganj-after-17-day-suspension-1649061" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"তেঁতুলিয়া সীমান্তে বাংলাদেশে ঢুকে পড়া বিএসএফ সদস্য আটক",
    titleEn:"BSF member detained after crossing into Bangladesh at Tetulia border",
    bodyBn:"পঞ্চগড়ের তেঁতুলিয়া উপজেলার দর্জিপাড়া-চিমনজোট সীমান্ত দিয়ে শুক্রবার সকালে বাংলাদেশে ঢুকে পড়া ভারতের সীমান্তরক্ষী বাহিনী বিএসএফের এক সদস্যকে স্থানীয়রা আটক করে বিজিবির হাতে তুলে দিয়েছেন। বিজিবির পঞ্চগড়-১৮ ব্যাটালিয়নের অধিনায়ক লেফটেন্যান্ট কর্নেল আব্দুল্লাহ মোহাম্মদ কায়েস জানিয়েছেন, আটক সদস্যকে শরিয়ালজোট বিওপিতে রাখা হয়েছে এবং বিএসএফের সঙ্গে পতাকা বৈঠকের ব্যবস্থা চলছে। এর আগের রাতে সিলেটের তামাবিল সীমান্ত দিয়েও আরেক বিএসএফ সদস্য ঢুকে পড়েছিলেন; পতাকা বৈঠকের পর তাঁকে ফেরত দেওয়া হয়।",
    bodyEn:"Local residents detained a member of India's Border Security Force (BSF) who crossed into Bangladesh through the Darzipara-Chimanjot border in Tetulia upazila of Panchagarh on Friday morning, and handed him over to Border Guard Bangladesh (BGB). Lt Col Abdullah Mohammad Kayes, commander of BGB-18 Battalion in Panchagarh, said the detained member is being held at the Sharialjot Border Outpost and arrangements are under way for a flag meeting with the BSF. The night before, another BSF member had crossed through the Tamabil border in Sylhet; he was handed back after a flag meeting.",
    source:"The Business Standard (TBS)",
    url:"https://www.tbsnews.net/bangladesh/bsf-man-detained-after-crossing-border-panchagarh-1648986" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"চট্টগ্রামের ডিসি পার্কে নাগরদোলা ভেঙে আহত ১২",
    titleEn:"12 injured as giant wheel collapses at DC Park in Chattogram",
    bodyBn:"শুক্রবার বিকেলে চট্টগ্রামের সীতাকুণ্ড উপজেলার ফৌজদারহাট ডিসি পার্কে চলন্ত নাগরদোলা ভেঙে পড়ে অন্তত ১২ জন আহত হয়েছেন, তাঁদের মধ্যে আটজন নারী। আহতদের চট্টগ্রাম মেডিকেল কলেজ হাসপাতালে নেওয়া হয়েছে; কেউ নিহত হননি এবং কারও অবস্থা আশঙ্কাজনক নয় বলে জানিয়েছেন চিকিৎসকেরা। ধারণক্ষমতার বেশি যাত্রী তোলায় নাগরদোলাটি ভেঙে পড়েছে বলে প্রাথমিকভাবে ধারণা করছে জেলা প্রশাসন; রাইডটি বন্ধ করে দেওয়া হয়েছে।",
    bodyEn:"At least 12 people, including eight women, were injured when a giant wheel collapsed while in operation at DC Park in Fouzdarhat, Sitakunda upazila of Chattogram, on Friday afternoon. The injured were taken to Chattogram Medical College Hospital; no one was killed and doctors said none of them was in critical condition. The district administration initially suspects the ride collapsed because it was carrying more passengers than its capacity; the ride has been shut down.",
    source:"The Business Standard (TBS)",
    url:"https://www.tbsnews.net/bangladesh/12-injured-after-giant-wheel-collapses-dc-park-chattogram-1648966" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"বাংলাদেশ–ভারত সম্পর্কে ‘নতুন দিগন্তে reset’-এর আহ্বান প্রধানমন্ত্রীর",
    titleEn:"PM calls for a ‘reset into a new horizon’ in Bangladesh–India ties",
    bodyBn:"নববর্ষের বার্তায় প্রধানমন্ত্রী তারেক রহমান ভারতের প্রধানমন্ত্রী নরেন্দ্র মোদিকে ২০২৭ সালকে বাংলাদেশ–ভারত সম্পর্ক নতুন করে গড়ার বছর করার আহ্বান জানিয়েছেন; সঙ্গে উপহার পাঠিয়েছেন ঢাকাই জামদানি কুর্তা। একই সঙ্গে ভুটান, মালদ্বীপ, নেপাল, পাকিস্তান ও শ্রীলঙ্কার সরকারপ্রধানদেরও শুভেচ্ছা ও উপহার পাঠিয়েছেন তিনি।",
    bodyEn:"In a New Year message, Prime Minister Tarique Rahman urged Indian Prime Minister Narendra Modi to make 2027 the year to reset Bangladesh–India relations into a new horizon, sending a Dhakai jamdani kurta as a gift. He also sent greetings and gifts to the heads of government of Bhutan, the Maldives, Nepal, Pakistan and Sri Lanka.",
    source:"The Business Standard (TBS)",
    url:"https://www.tbsnews.net/foreign-policy/pm-tarique-calls-reset-bangladesh-india-ties-new-year-message-modi-1648931" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"গোপালগঞ্জে যৌথ বাহিনীর অভিযানে শেখ হাসিনার দুই চাচাসহ গ্রেপ্তার ২৮",
    titleEn:"28 arrested in Gopalganj joint-forces drive, including Sheikh Hasina's two uncles",
    bodyBn:"গোপালগঞ্জের পাঁচ উপজেলায় যৌথ বাহিনীর বিশেষ অভিযানে সাবেক প্রধানমন্ত্রী শেখ হাসিনার দুই চাচা ও এক ভাতিজাসহ ২৮ জনকে গ্রেপ্তার করা হয়েছে বলে শুক্রবার জানিয়েছে পুলিশ। গ্রেপ্তারদের মধ্যে রয়েছেন গোপালগঞ্জ পৌরসভার সাবেক মেয়র ও জেলা আওয়ামী লীগের সহসভাপতি শেখ রাকিব হোসেন, মিল্ক ভিটার সাবেক চেয়ারম্যান শেখ নাদির হোসেন লিপু এবং লিপুর ছেলে শেখ তাজুয়ার। বৃহস্পতিবার বিকেল থেকে শুক্রবার সকাল পর্যন্ত জেলা পুলিশ, সেনাবাহিনী, এসআরবি, বিজিবি, আনসার ও ঢাকা মহানগর পুলিশের ডিবি এই অভিযান চালায়। গোপালগঞ্জের পুলিশ সুপার প্রত্যুষ কুমার মজুমদার জানিয়েছেন, সহিংসতায় জড়িত ও অন্যান্য অভিযুক্তদের ধরতে অভিযান চলবে।",
    bodyEn:"Joint forces arrested 28 people, including two uncles and a nephew of former prime minister Sheikh Hasina, in a special drive across five upazilas of Gopalganj, police said on Friday. Those arrested include Sheikh Rakib Hossain, former mayor of Gopalganj municipality and vice-president of the district Awami League; Sheikh Nadir Hossain Lipu, former chairman of Milk Vita; and Lipu's son Sheikh Tazuwar. The district police, army, Special Response Battalion (SRB), Border Guard Bangladesh (BGB), Ansar and the Detective Branch of Dhaka Metropolitan Police carried out the drive from Thursday afternoon until Friday morning. Gopalganj Superintendent of Police Pratyush Kumar Majumder said the operation will continue to arrest those involved in violence and other accused persons.",
    source:"The Business Standard (TBS)",
    url:"https://www.tbsnews.net/bangladesh/hasinas-2-uncles-nephew-among-28-arrested-gopalganj-1648926" },
  { dateBn:"১ জানুয়ারি ২০২৭", dateEn:"1 January 2027",
    titleBn:"চট্টগ্রাম বন্দরে নতুন রেকর্ড: ২০২৬ সালে ৩৫ লাখ ছাড়াল কনটেইনার হ্যান্ডলিং",
    titleEn:"Chattogram Port sets new record: container handling crosses 3.5 million TEUs in 2026",
    bodyBn:"২০২৬ সালে চট্টগ্রাম বন্দর রেকর্ড ৩৫ লাখ ১ হাজার ২৫৯ টিইইউ (টুয়েন্টি-ফুট ইকুইভ্যালেন্ট ইউনিট) কনটেইনার হ্যান্ডলিং করেছে — এক পঞ্জিকা বছরে প্রথমবারের মতো ৩৫ লাখ ছাড়াল বন্দরটি, যা ২০২৫ সালের তুলনায় ২.৭০% বেশি। শুক্রবার চট্টগ্রাম বন্দর কর্তৃপক্ষের (সিপিএ) সংবাদ বিজ্ঞপ্তিতে জানানো হয়, সাধারণ পণ্য হ্যান্ডলিং বেড়ে ১৪.০৬ কোটি টন ও জাহাজ হ্যান্ডলিং বেড়ে ৪,৩৬৬টি হয়েছে; কর-পূর্ব রাজস্ব উদ্বৃত্ত ৬৭.১৫% বেড়ে দাঁড়িয়েছে ৫,২৫২.৯৬ কোটি টাকায়। গত ২৩ ডিসেম্বরই বন্দরটি আগের বার্ষিক রেকর্ড ছাড়িয়ে যায়, আর ৬ ডিসেম্বর এক দিনে ৫,৯৬৩ টিইইউ হ্যান্ডলিং করে গড়ে ওঠে ২৪ ঘণ্টার নতুন রেকর্ড।",
    bodyEn:"Chattogram Port handled a record 3,501,259 TEUs (twenty-foot equivalent units) of containers in 2026 — crossing 3.5 million in a calendar year for the first time, up 2.70% from 2025. According to a Chittagong Port Authority (CPA) press release on Friday, general cargo handling rose to 14.06 crore tonnes and vessel handling to 4,366, while the pre-tax revenue surplus jumped 67.15% to Tk 5,252.96 crore. The port had already surpassed its previous annual record on 23 December, and on 6 December it set a 24-hour record by handling 5,963 TEUs in a day.",
    source:"The Business Standard (TBS) / Chittagong Port Authority",
    url:"https://www.tbsnews.net/economy/ctg-port-handles-record-35m-teus-revenue-surplus-jumps-67-1648851" },
  { dateBn:"৩১ ডিসেম্বর ২০২৬", dateEn:"31 December 2026",
    titleBn:"জানুয়ারিতেও জ্বালানি তেলের দাম অপরিবর্তিত",
    titleEn:"Fuel prices unchanged in January too",
    bodyBn:"জানুয়ারি মাসেও সব ধরনের জ্বালানি তেলের দাম অপরিবর্তিত রেখেছে সরকার; বৃহস্পতিবার জ্বালানি ও খনিজ সম্পদ বিভাগ বাংলাদেশ পেট্রোলিয়াম করপোরেশনের চেয়ারম্যানকে এ বিষয়ে চিঠি পাঠিয়েছে। ফলে ভোক্তাপর্যায়ে প্রতি লিটার ডিজেল ১৩৫ টাকা, অকটেন ১৬৫ টাকা, পেট্রোল ১৬০ টাকা এবং কেরোসিন ১৫৫ টাকাই বহাল থাকছে।",
    bodyEn:"The government has kept the prices of all types of fuel unchanged for January as well; the Energy and Mineral Resources Division sent a letter to the chairman of Bangladesh Petroleum Corporation on Thursday. Consumer-level prices therefore remain Tk 135 per litre for diesel, Tk 165 for octane, Tk 160 for petrol and Tk 155 for kerosene.",
    source:"Jamuna TV", tags:["economy","fuel","prices"],
    url:"https://www.jamuna.tv/economy/670662" },
  { dateBn:"৩১ ডিসেম্বর ২০২৬", dateEn:"31 December 2026",
    titleBn:"পদ্মা ব্যাংক: ৩ জানুয়ারি থেকে ২ লাখ টাকা পর্যন্ত আমানত ফেরতের আবেদন",
    titleEn:"Padma Bank: apply from 3 January for deposits up to Tk 2 lakh back",
    bodyBn:"বাংলাদেশ ব্যাংক সংকটে থাকা পদ্মা ব্যাংক অবসায়নের (liquidation) সিদ্ধান্ত নিয়েছে — দেশের ইতিহাসে প্রথম কোনো ব্যাংক এভাবে বন্ধ হচ্ছে। সুরক্ষিত আমানতের ২ লাখ টাকা পর্যন্ত ফেরত পেতে আমানতকারীরা ৩ জানুয়ারি ২০২৭ থেকে নিজ নিজ শাখায় আবেদন করতে পারবেন; এতে প্রায় ৮৯% আমানতকারী পুরো টাকা ফেরত পাবেন বলে জানিয়েছে বাংলাদেশ ব্যাংক।",
    bodyEn:"Bangladesh Bank has decided to liquidate crisis-hit Padma Bank — the first bank closure of its kind in the country's history. Depositors can apply at their own branches from 3 January 2027 to get back protected deposits of up to Tk 2 lakh; Bangladesh Bank says nearly 89% of depositors will recover their full deposits this way.",
    source:"The Business Standard (TBS) / Bangladesh Bank",
    url:"https://www.tbsnews.net/bangladesh/89-padma-bank-depositors-get-full-deposits-back-january-bb-1648076" }
];
/* Every news post gets its own detail page (#/news/<slug>).
   Future hourly items only need the usual fields (dateBn/dateEn,
   titleBn/titleEn, bodyBn/bodyEn, source, url); slug and
   detail text are derived automatically. Optional richer fields:
   slug, detailBn/detailEn (full detail; falls back to body),
   tags: ["gopalganj", ...] for related-post matching. */
const newsSlugify = txt => String(txt || "").toLowerCase().replace(/['.]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/, "");
NEWS.forEach((n, i) => {
  if (!n.slug) n.slug = newsSlugify(n.titleEn) || ("post-" + (i + 1));
  if (!n.detailBn) n.detailBn = n.bodyBn;
  if (!n.detailEn) n.detailEn = n.bodyEn;
  if (!Array.isArray(n.tags)) n.tags = [];
});
const newsBySlug = slug => NEWS.find(n => n.slug === slug);
const newsTitle = n => lang === "bn" ? n.titleBn : n.titleEn;
const newsDate = n => lang === "bn" ? n.dateBn : n.dateEn;
/* List cards show ONLY the headline (plus date badge): Sajjad asked
   "শুধু শিরোনাম থাকবে এবং সব ডিটেইলস পরের পেজে থাকবে" — all details
   (body, source) live on the post's own detail page (#/news/<slug>). */
function newsCard(n) {
  return `<article class="news-card">
    <a class="news-card-link" href="#/news/${n.slug}" aria-label="${esc(newsTitle(n))}">
      <p class="news-date">${esc(newsDate(n))}</p>
      <h3>${esc(newsTitle(n))}</h3>
      <span class="read-more">${esc(t("readFull"))} →</span>
    </a>
  </article>`;
}
function renderNews() {
  const grid = $("newsGrid"); if (!grid) return;
  grid.innerHTML = NEWS.slice(0, 6).map(newsCard).join(""); // home: latest headlines only
}

let lang = localStorage.getItem("ob-lang") || "bn";
let upazilas = UPAZILAS_FALLBACK.map(u => ({ en: u[0], bn: u[1], district: u[2], lat: u[3], lon: u[4] }));
let apiDistricts = null; // full API data when loaded
const $ = id => document.getElementById(id);
const t = key => (I18N[lang] && I18N[lang][key]) || key;
const nameOf = item => lang === "bn" ? item.bn : item.en;
const otherName = item => lang === "bn" ? item.en : item.bn;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const bnNum = n => lang === "bn" ? String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]) : String(n);

function districtsData() {
  if (apiDistricts) return apiDistricts;
  return DISTRICTS.map(d => ({ en: d[0], bn: d[1], division: d[2], lat: d[3], lon: d[4] }));
}
function divisionByEn(en) { return DIVISIONS.find(d => d.en === en); }

/* ---------- Date bar: Bangla + English dates together ---------- */
/* Bangladesh revised calendar (2019): 1 Boishakh = 14 April; first 6
   months (Boishakh–Ashwin) 31 days, Kartik–Magh and Chaitro 30 days,
   Falgun 29 days (30 in a Gregorian leap year). Anchors: 16 Dec = 1 Poush,
   21 Feb = 8 Falgun, 26 Mar = 12 Chaitro. */
const BN_MONTHS = ["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
const BN_WEEKDAYS = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
const EN_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const EN_WEEKDAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const toBnDigits = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const isLeapYear = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function bengaliDate(date) {
  const gy = date.getFullYear();
  const newYear = new Date(gy, 3, 14); // 14 April
  const by = date >= newYear ? gy - 593 : gy - 594; // Bengali year (sal)
  const start = new Date(by + 593, 3, 14);
  const day = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - start) / 86400000);
  const lengths = [31,31,31,31,31,31,30,30,30,30, isLeapYear(by + 594) ? 30 : 29, 30];
  let rest = day, month = 0;
  while (rest >= lengths[month]) { rest -= lengths[month]; month++; }
  return { day: rest + 1, month, year: by };
}

function renderDateBar() {
  const now = new Date();
  const bd = bengaliDate(now);
  const bnText = `${BN_WEEKDAYS[now.getDay()]}, ${toBnDigits(bd.day)} ${BN_MONTHS[bd.month]} ${toBnDigits(bd.year)} বঙ্গাব্দ`;
  const enText = `${EN_WEEKDAYS[now.getDay()]}, ${now.getDate()} ${EN_MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  // Both dates always shown together; selected language comes first.
  $("dateBn").textContent = lang === "bn" ? bnText : enText;
  $("dateEn").textContent = lang === "bn" ? enText : bnText;
}
setInterval(renderDateBar, 60000); // keep correct across midnight

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $("langBn").classList.toggle("active", lang === "bn");
  $("langEn").classList.toggle("active", lang === "en");
  document.querySelectorAll(".chip").forEach(chip => {
    chip.textContent = lang === "bn" ? chip.dataset.queryBn.replace(/\s.*$/, "") : chip.dataset.queryEn.replace(/\s.*$/, "");
    if (chip.dataset.queryBn.startsWith("মুক্তিযুদ্ধ")) chip.textContent = lang === "bn" ? "মুক্তিযুদ্ধ" : "Liberation War";
    if (chip.dataset.queryBn === "কক্সবাজার" && lang === "en") chip.textContent = "Cox's Bazar";
  });
  $("statUpazilas").textContent = bnNum(upazilas.length >= 400 ? upazilas.length : 495);
  document.querySelectorAll("[data-stat-bn]").forEach(el => { el.textContent = lang === "bn" ? el.dataset.statBn : el.dataset.statEn; });
  renderDateBar();
  renderAll();
  if (location.hash.startsWith("#/") && location.hash !== "#/") route();
}
$("langBn").addEventListener("click", () => { lang = "bn"; localStorage.setItem("ob-lang", lang); applyLang(); });
$("langEn").addEventListener("click", () => { lang = "en"; localStorage.setItem("ob-lang", lang); applyLang(); });

/* ---------- Nav ---------- */
$("navToggle").addEventListener("click", () => {
  const nav = $("mainNav"), open = nav.classList.toggle("open");
  $("navToggle").setAttribute("aria-expanded", String(open));
});
$("mainNav").addEventListener("click", e => { if (e.target.tagName === "A") $("mainNav").classList.remove("open"); });

/* ---------- Content rendering ---------- */
function renderTimeline() {
  if (!$("timeline")) return;
  $("timeline").innerHTML = TIMELINE.map(row => {
    const year = lang === "bn" ? row[1] : row[0], title = lang === "bn" ? row[3] : row[2], body = lang === "bn" ? row[5] : row[4];
    const photo = row[6] ? `<img class="timeline-photo" src="${commonsImg(row[6], 640)}" alt="${esc(title)}" loading="lazy" decoding="async" onerror="this.remove()">` : "";
    return `<li><span class="year">${esc(year)}</span> — <strong>${esc(title)}</strong>${photo}<p>${esc(body)}</p></li>`;
  }).join("");
}
function renderFacts() {
  if (!$("factGrid")) return;
  $("factGrid").innerHTML = FACTS.map(f =>
    `<div class="fact">${f[4] ? `<img class="fact-photo" src="${commonsImg(f[4], 640)}" alt="${esc(lang === "bn" ? f[1] : f[0])}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}<strong>${esc(lang === "bn" ? f[1] : f[0])}</strong><span>${esc(lang === "bn" ? f[3] : f[2])}</span></div>`).join("");
}
function renderCulture() {
  if (!$("cultureGrid")) return;
  $("cultureGrid").innerHTML = CULTURE.map(c =>
    `<article class="info-card">${cardPhoto(c[4], lang === "bn" ? c[1] : c[0])}<h3>${esc(lang === "bn" ? c[1] : c[0])}</h3><p>${esc(lang === "bn" ? c[3] : c[2])}</p></article>`).join("");
}
function renderTourism() {
  if (!$("tourismGrid")) return;
  $("tourismGrid").innerHTML = TOURISM.map(c =>
    `<article class="info-card">${cardPhoto(c[6], lang === "bn" ? c[1] : c[0])}<span class="place">${esc(lang === "bn" ? c[3] : c[2])}</span><h3>${esc(lang === "bn" ? c[1] : c[0])}</h3><p>${esc(lang === "bn" ? c[5] : c[4])}</p></article>`).join("");
}
function renderDistricts(filter) {
  if (!$("districtGrid")) return;
  const q = (filter || "").trim().toLowerCase();
  const dists = districtsData().filter(d => !q || d.en.toLowerCase().includes(q) || d.bn.includes(q));
  $("districtGrid").innerHTML = DIVISIONS.map(div => {
    const inDiv = dists.filter(d => d.division === div.en);
    if (!inDiv.length) return "";
    return `<div class="division-block"><h3><span class="dot" style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${div.color};margin-right:.45rem"></span>${esc(nameOf(div))} ${esc(t("divisionWord"))} <small>(${bnNum(inDiv.length)})</small></h3>
      <div class="district-chips">${inDiv.map(d =>
        `<button type="button" class="district-chip" data-district="${esc(d.en)}">${esc(nameOf(d))}</button>`).join("")}</div></div>`;
  }).join("") || `<p>${esc(t("notFound"))}</p>`;
  $("districtGrid").querySelectorAll("[data-district]").forEach(btn =>
    btn.addEventListener("click", () => { location.hash = "#/district/" + slugify(btn.dataset.district); }));
}
function renderFaq() {
  if (!$("faqList")) return;
  $("faqList").innerHTML = ITEM_KINDS.question.items.map(x =>
    `<p class="faq-item"><a href="${x.href}">${esc(lang === "bn" ? x.titleBn : x.titleEn)}</a></p>`).join("");
}
$("districtFilter") && $("districtFilter").addEventListener("input", e => renderDistricts(e.target.value));
$("peopleFilter") && $("peopleFilter").addEventListener("input", e => { peopleQuery = e.target.value; renderPeople(); });


/* ---------- District facts: [area km2, population 2022 census] ----------
   Source: Bangladesh Bureau of Statistics, Population & Housing Census 2022
   (preliminary report), via the district table citing BBS. Labelled approx. */
const DISTRICT_INFO = {
  "Bagerhat":[3959,1613079], "Bandarban":[4479,481109], "Barguna":[1831,1010530], "Barishal":[2785,2570450],
  "Bhola":[3403,1932514], "Bogura":[2899,3734300], "Brahmanbaria":[1881,3306559], "Chandpur":[1645,2635748],
  "Chapainawabganj":[1703,1835527], "Chattogram":[5283,9169464], "Chuadanga":[1174,1234066], "Cox's Bazar":[2492,2823265],
  "Cumilla":[3146,6212216], "Dhaka":[1464,14734701], "Dinajpur":[3444,3315238], "Faridpur":[2053,2162876],
  "Feni":[990,1648896], "Gaibandha":[2115,2562232], "Gazipur":[1806,5263474], "Gopalganj":[1469,1295053],
  "Habiganj":[2637,2358886], "Jamalpur":[2115,2499737], "Jashore":[2607,3076849], "Jhalokati":[707,661161],
  "Jhenaidah":[1965,1771304], "Joypurhat":[1012,956430], "Khagrachhari":[2749,714119], "Khulna":[4394,2613385],
  "Kishoreganj":[2689,3267630], "Kurigram":[2245,2329161], "Kushtia":[1609,2149692], "Lakshmipur":[1440,1938111],
  "Lalmonirhat":[1247,1428406], "Madaripur":[1125,1293027], "Magura":[1039,1033115], "Manikganj":[1384,1558024],
  "Meherpur":[742,705356], "Moulvibazar":[2799,2123445], "Munshiganj":[1004,1625418], "Mymensingh":[4395,5899052],
  "Naogaon":[3436,2784598], "Narail":[968,788673], "Narayanganj":[684,3909138], "Narsingdi":[1150,2584452],
  "Natore":[1900,1859921], "Netrokona":[2794,2324856], "Nilphamari":[1547,3092567], "Noakhali":[3686,3625252],
  "Pabna":[2376,2909622], "Panchagarh":[1405,1179843], "Patuakhali":[3221,1727254], "Pirojpur":[1278,1198193],
  "Rajbari":[1092,1189821], "Rajshahi":[2425,2915013], "Rangamati":[6116,647587], "Rangpur":[2401,3169615],
  "Satkhira":[3817,2196581], "Shariatpur":[1174,1294561], "Sherpur":[1365,1501853], "Sirajganj":[2402,3357708],
  "Sunamganj":[3747,2695495], "Sylhet":[3452,3857037], "Tangail":[3414,4037608], "Thakurgaon":[1781,1533894]
};

/* Richer real notes + real Wikimedia photos for major districts */
const DISTRICT_NOTES = {
  "Dhaka": { img:"Drone_view_from_Kamal_Atatürk_Avenue.jpg",
    en:"Capital district. Famous: Lalbagh Fort, Ahsan Manzil, Jatiya Sangsad Bhaban, Old Dhaka food (biryani, bakarkhani).",
    bn:"রাজধানী জেলা। বিখ্যাত: লালবাগ কেল্লা, আহসান মঞ্জিল, জাতীয় সংসদ ভবন, পুরান ঢাকার খাবার (বিরিয়ানি, বাকরখানি)।" },
  "Chattogram": { img:"Shah_Amanat_763.jpg",
    en:"Main seaport city on the Karnaphuli river. Famous: Patenga beach, Foy's Lake, hill views; mejbani beef is a beloved dish.",
    bn:"কর্ণফুলী নদীর তীরে প্রধান সমুদ্রবন্দর শহর। বিখ্যাত: পতেঙ্গা সৈকত, ফয়েজ লেক, পাহাড়ি দৃশ্য; মেজবানি মাংস প্রিয় খাবার।" },
  "Khulna": { img:"Durbar_Bangla_at_kuet.jpg",
    en:"Gateway to the Sundarbans mangrove forest. Famous: Mongla port nearby, shrimp and fish trade.",
    bn:"সুন্দরবনের প্রবেশদ্বার। বিখ্যাত: কাছেই মোংলা বন্দর, চিংড়ি ও মাছের ব্যবসা।" },
  "Sylhet": { img:"Sylhet_city_02.jpg",
    en:"Tea country in the northeast. Famous: Ratargul swamp forest, Jaflong, shrine of Hazrat Shah Jalal; seven-layer tea is from nearby Sreemangal.",
    bn:"উত্তর-পূর্বের চায়ের দেশ। বিখ্যাত: রাতারগুল জলাবন, জাফলং, হযরত শাহজালালের মাজার; কাছের শ্রীমঙ্গলের সাত রঙের চা।" },
  "Rajshahi": { img:"Rajshahi_city_(3).jpg",
    en:"Silk and mango city on the Padma. Famous: Puthia temple complex, Varendra Museum; Fazli and Langra mangoes.",
    bn:"পদ্মার তীরে রেশম ও আমের শহর। বিখ্যাত: পুঠিয়া মন্দির কমপ্লেক্স, বরেন্দ্র জাদুঘর; ফজলি ও ল্যাংড়া আম।" },
  "Barishal": { img:"Barisal Skyline 2.jpg",
    en:"Riverine southern city, often called the Venice of Bengal. Famous: floating guava markets, Durga Sagar lake.",
    bn:"নদীমাতৃক দক্ষিণের শহর, বাংলার ভেনিস বলা হয়। বিখ্যাত: ভাসমান পেয়ারা বাজার, দুর্গা সাগর দিঘি।" },
  "Rangpur": { img:"Tajhat_Rajbari_-_Side_View_(cropped).jpg",
    en:"Northern city. Famous: Tajhat Palace, Carmichael College; rice and potato farming region.",
    bn:"উত্তরের শহর। বিখ্যাত: তাজহাট রাজবাড়ি, কারমাইকেল কলেজ; ধান ও আলুর অঞ্চল।" },
  "Mymensingh": { img:"Mym_cityscape.jpg",
    en:"City on the Brahmaputra. Famous: Bangladesh Agricultural University, Shilpacharya Zainul Abedin Museum; muktanagacha monda sweet.",
    bn:"ব্রহ্মপুত্রের তীরের শহর। বিখ্যাত: বাংলাদেশ কৃষি বিশ্ববিদ্যালয়, শিল্পাচার্য জয়নুল আবেদিন জাদুঘর; মুক্তাগাছার মণ্ডা।" },
  "Cox's Bazar": { img:"A_dusk_at_Cox's_Bazar_sea_beach.jpg",
    en:"Home to one of the world's longest natural sea beaches (about 120 km) and Saint Martin's coral island.",
    bn:"বিশ্বের অন্যতম দীর্ঘ প্রাকৃতিক সমুদ্রসৈকতের (প্রায় ১২০ কিমি) ও সেন্ট মার্টিন প্রবাল দ্বীপের জেলা।" },
  "Gazipur": { img:"IUT_Lake_Auditorium.jpg",
    en:"Industrial district north of Dhaka. Famous: Bhawal National Park, Bangabandhu Safari Park; garment factories.",
    bn:"ঢাকার উত্তরে শিল্প জেলা। বিখ্যাত: ভাওয়াল জাতীয় উদ্যান, বঙ্গবন্ধু সাফারি পার্ক; পোশাক কারখানা।" },
  "Narayanganj": { img:"Skyline_in_Narayanganj_(02).jpg",
    en:"Old river port and knitwear hub on the Shitalakshya. Famous: Sonargaon, the ancient capital nearby.",
    bn:"শীতলক্ষ্যার তীরে পুরনো নদীবন্দর ও নিটওয়্যার শিল্পের কেন্দ্র। বিখ্যাত: কাছেই প্রাচীন রাজধানী সোনারগাঁ।" },
  "Cumilla": { en:"Famous: Mainamati Buddhist ruins, Shalban Vihara; roshmalai sweet of Cumilla is well known.",
    bn:"বিখ্যাত: ময়নামতি বৌদ্ধ ধ্বংসাবশেষ, শালবন বিহার; কুমিল্লার রসমালাই পরিচিত।" },
  "Bogura": { en:"One of the oldest towns in Bengal. Famous: Mahasthangarh ancient city nearby; Bogura curd (doi) is famous.",
    bn:"বাংলার প্রাচীনতম শহরগুলোর একটি। বিখ্যাত: কাছেই মহাস্থানগড় প্রাচীন নগরী; বগুড়ার দই বিখ্যাত।" },
  "Jashore": { en:"Famous: flower gardens of Gadkhali, date-palm juice and gur in winter.",
    bn:"বিখ্যাত: গদখালির ফুলের বাগান, শীতে খেজুরের রস ও গুড়।" },
  "Dinajpur": { img:"Fishing_in_Ramsagor.jpg",
    en:"Famous: Kantajew Temple, Ramsagar lake; fine rice varieties such as Kataribhog.",
    bn:"বিখ্যাত: কান্তজিউ মন্দির, রামসাগর দিঘি; কাটারিভোগসহ উন্নত ধান।" },
  "Pabna": { img:"Tarash_Bhaban_Pabna.jpg",
    en:"Famous: Hardinge Bridge over the Padma nearby, Rooppur; ghee and sweets of Pabna.",
    bn:"বিখ্যাত: কাছেই পদ্মার ওপর হার্ডিঞ্জ ব্রিজ, রূপপুর; পাবনার ঘি ও মিষ্টি।" },
  "Bandarban": { img:"Buddha_Dhatu_Jadi_06.jpg",
    en:"Hill district of the Chittagong Hill Tracts. Famous: Nilgiri, Boga Lake, Nafakhum waterfall, Saka Haphong peak.",
    bn:"পার্বত্য চট্টগ্রামের পাহাড়ি জেলা। বিখ্যাত: নীলগিরি, বগা লেক, নাফাখুম ঝরনা, সাকা হাফং চূড়া।" },
  "Rangamati": { img:"Sajek_Valley_2_(cropped).jpg",
    en:"Largest district by area, on Kaptai Lake. Famous: Sajek Valley, Hanging Bridge, Shuvolong waterfall.",
    bn:"আয়তনে সবচেয়ে বড় জেলা, কাপ্তাই হ্রদের তীরে। বিখ্যাত: সাজেক ভ্যালি, ঝুলন্ত সেতু, শুভলং ঝরনা।" },
  "Bagerhat": { img:"Sixty_Dome_Mosque,Bagerhat.jpg",
    en:"Famous: Sixty Dome Mosque and the mosque city of Khan Jahan Ali, a UNESCO World Heritage site.",
    bn:"বিখ্যাত: ষাট গম্বুজ মসজিদ ও খান জাহান আলীর মসজিদ নগরী, ইউনেস্কো বিশ্ব ঐতিহ্য।" },
  "Moulvibazar": { img:"Sreemangal_tea_garden_2017-08-20.jpg",
    en:"Tea capital district. Famous: Sreemangal tea gardens, Lawachara rainforest, Madhabkunda waterfall.",
    bn:"চায়ের রাজধানী জেলা। বিখ্যাত: শ্রীমঙ্গলের চা বাগান, লাউয়াছড়া বন, মাধবকুণ্ড জলপ্রপাত।" },
  "Sunamganj": { img:"Tanguar_Haor_1.jpg",
    en:"Haor wetland district. Famous: Tanguar Haor, Jadukata river, migratory birds in winter.",
    bn:"হাওর অঞ্চলের জেলা। বিখ্যাত: টাঙ্গুয়ার হাওর, যাদুকাটা নদী, শীতে পরিযায়ী পাখি।" },
  "Patuakhali": { img:"Sunset!_Their_best_moment_together.jpg",
    en:"Coastal district. Famous: Kuakata beach, where sunrise and sunset are both seen over the sea.",
    bn:"উপকূলীয় জেলা। বিখ্যাত: কুয়াকাটা সৈকত, যেখান থেকে সূর্যোদয় ও সূর্যাস্ত দুটোই দেখা যায়।" },
  "Tangail": { en:"Famous: Tangail saree weaving, Atia Mosque, Madhupur sal forest; porabari chomchom sweet.",
    bn:"বিখ্যাত: টাঙ্গাইলের শাড়ি বুনন, আতিয়া মসজিদ, মধুপুর শালবন; পোড়াবাড়ির চমচম।" },
  "Kushtia": { en:"Famous: Lalon Shah's shrine at Chheuria, Shilaidaha Kuthibari of Rabindranath Tagore.",
    bn:"বিখ্যাত: ছেঁউড়িয়ায় লালন শাহের মাজার, রবীন্দ্রনাথের শিলাইদহ কুঠিবাড়ি।" }
};
const FEATURED_DISTRICTS = ["Dhaka","Chattogram","Khulna","Sylhet","Rajshahi","Barishal","Rangpur","Mymensingh"];

/* Bangladesh public holidays 2027. Fixed dates per government holiday list;
   moon-dependent religious dates are approximate (সম্ভাব্য) and may shift
   by a day with moon sighting. */
const HOLIDAYS_2027 = [
  ["2027-01-01","English New Year","ইংরেজি নববর্ষ",0],
  ["2027-02-21","Shaheed Day & International Mother Language Day","শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",0],
  ["2027-03-09","Eid-ul-Fitr","ঈদুল ফিতর",1],
  ["2027-03-26","Independence Day","স্বাধীনতা দিবস",0],
  ["2027-04-14","Pohela Boishakh (Bengali New Year)","পহেলা বৈশাখ (বাংলা নববর্ষ)",0],
  ["2027-05-01","May Day","মে দিবস",0],
  ["2027-05-16","Eid-ul-Adha","ঈদুল আজহা",1],
  ["2027-05-20","Buddha Purnima","বুদ্ধ পূর্ণিমা",1],
  ["2027-06-15","Ashura","আশুরা",1],
  ["2027-08-25","Janmashtami","জন্মাষ্টমী",1],
  ["2027-10-09","Durga Puja (Vijaya Dashami)","দুর্গাপূজা (বিজয়া দশমী)",1],
  ["2027-12-16","Victory Day","বিজয় দিবস",0],
  ["2027-12-25","Christmas Day","বড়দিন",0]
];

/* ---------- Today in Bangladesh: visitor-area weather + prayer ---------- */
/* Sajjad's rule: whoever enters, weather & prayer times are for the area
   of their IP. IP location: ipapi.co (fallback ipwho.is). Weather:
   Open-Meteo (fallback wttr.in). Prayer: Aladhan, method 1 (University of
   Islamic Sciences, Karachi — commonly used in Bangladesh), Hanafi school.
   All free, no key, trusted public APIs. Dhaka is the fallback location.
   Never fake data: if an API fails, say so plainly. */
let visitorLoc = null; // {city, country, lat, lon, fallback}
let weatherData = null, prayerData = null, todayError = { weather:false, prayer:false };

const WEATHER_CODES = {
  0:["Clear sky","পরিষ্কার আকাশ"],1:["Mainly clear","প্রায় পরিষ্কার"],2:["Partly cloudy","আংশিক মেঘলা"],
  3:["Overcast","মেঘলা"],45:["Fog","কুয়াশা"],48:["Fog","কুয়াশা"],
  51:["Light drizzle","হালকা গুঁড়ি বৃষ্টি"],53:["Drizzle","গুঁড়ি বৃষ্টি"],55:["Drizzle","গুঁড়ি বৃষ্টি"],
  61:["Light rain","হালকা বৃষ্টি"],63:["Rain","বৃষ্টি"],65:["Heavy rain","ভারী বৃষ্টি"],
  80:["Rain showers","বৃষ্টির ঝাপটা"],81:["Rain showers","বৃষ্টির ঝাপটা"],82:["Heavy showers","ভারী ঝাপটা"],
  56:["Freezing drizzle","জমাট গুঁড়ি বৃষ্টি"],57:["Freezing drizzle","জমাট গুঁড়ি বৃষ্টি"],
  66:["Freezing rain","জমাট বৃষ্টি"],67:["Freezing rain","জমাট বৃষ্টি"],71:["Snow","তুষার"],73:["Snow","তুষার"],
  75:["Heavy snow","ভারী তুষার"],77:["Snow grains","তুষারকণা"],85:["Snow showers","তুষার ঝাপটা"],86:["Snow showers","তুষার ঝাপটা"],
  95:["Thunderstorm","বজ্রঝড়"],96:["Thunderstorm","বজ্রঝড়"],99:["Thunderstorm","বজ্রঝড়"]
};
async function fetchJson(url, ms) {
  const c = new AbortController(); const timer = setTimeout(() => c.abort(), ms || 5000);
  try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(timer); }
}
async function detectLocation() {
  const DHAKA = { city: "Dhaka", country: "Bangladesh", lat: 23.81, lon: 90.41, fallback: true };
  const tries = [
    fetchJson("https://ipapi.co/json/", 3500).then(d => {
      if (d && !d.error && typeof d.latitude === "number")
        return { city: d.city || "", country: d.country_name || "", lat: d.latitude, lon: d.longitude, fallback: false };
      throw new Error("ipapi");
    }),
    fetchJson("https://ipwho.is/", 3500).then(d => {
      if (d && d.success && typeof d.latitude === "number")
        return { city: d.city || "", country: d.country || "", lat: d.latitude, lon: d.longitude, fallback: false };
      throw new Error("ipwho");
    })
  ];
  try { return await Promise.any(tries); } catch (_) { return DHAKA; }
}
async function loadWeather(loc) {
  try {
    const d = await fetchJson(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}` +
      `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
      `&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`);
    const c = d.current, day = d.daily || {};
    const cond = WEATHER_CODES[c.weather_code] || ["—","—"];
    return { source: "Open-Meteo", temp: Math.round(c.temperature_2m), humidity: c.relative_humidity_2m,
      wind: Math.round(c.wind_speed_10m), condEn: cond[0], condBn: cond[1],
      sunrise: (day.sunrise || [""])[0].slice(11, 16), sunset: (day.sunset || [""])[0].slice(11, 16),
      tMax: day.temperature_2m_max ? Math.round(day.temperature_2m_max[0]) : null,
      tMin: day.temperature_2m_min ? Math.round(day.temperature_2m_min[0]) : null };
  } catch (_) {
    const d = await fetchJson(`https://wttr.in/${loc.lat},${loc.lon}?format=j1`);
    const c = d.current_condition[0], astro = (d.weather[0] || {}).astronomy?.[0] || {};
    const desc = (c.weatherDesc[0] || {}).value || "—";
    return { source: "wttr.in", temp: Math.round(+c.temp_C), humidity: +c.humidity,
      wind: Math.round(+c.windspeedKmph), condEn: desc, condBn: desc,
      sunrise: astro.sunrise || "", sunset: astro.sunset || "",
      tMax: d.weather[0] ? Math.round(+d.weather[0].maxtempC) : null,
      tMin: d.weather[0] ? Math.round(+d.weather[0].mintempC) : null };
  }
}
async function loadPrayer(loc) {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0"), mm = String(now.getMonth() + 1).padStart(2, "0");
  const d = await fetchJson(`https://api.aladhan.com/v1/timings/${dd}-${mm}-${now.getFullYear()}` +
    `?latitude=${loc.lat}&longitude=${loc.lon}&method=1&school=1`);
  const tm = d.data.timings;
  return { Fajr: tm.Fajr, Dhuhr: tm.Dhuhr, Asr: tm.Asr, Maghrib: tm.Maghrib, Isha: tm.Isha, Sunrise: tm.Sunrise };
}
const TODAY_CACHE_KEY = "ob-today-cache";
let todayFromCache = false;
function readTodayCache() {
  try {
    const c = JSON.parse(localStorage.getItem(TODAY_CACHE_KEY) || "null");
    if (!c || !c.ts) return null;
    const todayStr = new Date().toDateString();
    // Weather: reuse up to 6 hours. Prayer: only same day.
    const weather = (c.weather && Date.now() - c.ts < 6 * 3600 * 1000) ? c.weather : null;
    const prayer = (c.prayer && c.day === todayStr) ? c.prayer : null;
    if (!weather && !prayer) return null;
    return { loc: c.loc || null, weather, prayer };
  } catch (_) { return null; }
}
function saveTodayCache() {
  try {
    localStorage.setItem(TODAY_CACHE_KEY, JSON.stringify({
      ts: Date.now(), day: new Date().toDateString(),
      loc: visitorLoc, weather: weatherData, prayer: prayerData
    }));
  } catch (_) { /* storage full/blocked: ignore */ }
}
async function loadToday() {
  todayError = { weather: false, prayer: false };
  // 1) Instant paint: holidays (local data) + cached weather/prayer if any,
  //    otherwise clear loading text. Never blank white boxes.
  const cache = readTodayCache();
  if (cache) {
    if (!weatherData && cache.weather) weatherData = cache.weather;
    if (!prayerData && cache.prayer) prayerData = cache.prayer;
    if (!visitorLoc && cache.loc) visitorLoc = cache.loc;
    todayFromCache = true;
  }
  renderToday();
  // 2) Visitor area by IP, capped at 3.5s, Dhaka fallback.
  const detected = await detectLocation();
  // If IP lookup failed but we have cached data for a known area, keep that
  // area label/coords instead of mislabelling cached data as Dhaka.
  visitorLoc = (detected.fallback && cache && cache.loc && (weatherData || prayerData)) ? cache.loc : detected;
  renderToday();
  // 3) Weather + prayer in parallel, 5s timeouts each.
  const DHAKA = { city: "Dhaka", country: "Bangladesh", lat: 23.81, lon: 90.41, fallback: true };
  await Promise.all([
    (async () => {
      try { weatherData = await loadWeather(visitorLoc); todayFromCache = false; }
      catch (_) { if (!weatherData) todayError.weather = true; }
      renderToday();
    })(),
    (async () => {
      try { prayerData = await loadPrayer(visitorLoc); todayFromCache = false; }
      catch (_) {
        // Prayer fallback: Dhaka times rather than an empty card.
        if (!visitorLoc.fallback) {
          try { prayerData = await loadPrayer(DHAKA); visitorLoc = DHAKA; todayFromCache = false; }
          catch (__) { if (!prayerData) todayError.prayer = true; }
        } else if (!prayerData) todayError.prayer = true;
      }
      renderToday();
    })()
  ]);
  if (weatherData || prayerData) saveTodayCache();
  renderToday();
}
function fmtTime(hhmm) {
  if (!hhmm) return "—";
  const m = String(hhmm).match(/(\d{1,2}):(\d{2})/); if (!m) return hhmm;
  let h = +m[1]; const ap = lang === "bn" ? (h >= 12 ? "অপরাহ্ণ" : "পূর্বাহ্ণ") : (h >= 12 ? "PM" : "AM"); h = h % 12 || 12;
  return bnNum(`${h}:${m[2]} ${ap}`);
}
function renderToday() {
  const locName = visitorLoc ? (visitorLoc.city || visitorLoc.country || "Dhaka") : "…";
  const locBadge = visitorLoc && visitorLoc.fallback ? `${locName} (${t("fallbackLoc")})` : locName;
  // Weather card
  let w = `<h3>${esc(t("weatherTitle"))} <span class="loc">${esc(locBadge)}</span></h3>`;
  if (weatherData) {
    w += `<div class="weather-main"><span class="weather-temp">${bnNum(weatherData.temp)}°C</span>
      <span class="weather-cond">${esc(lang === "bn" ? weatherData.condBn : weatherData.condEn)}</span></div>
      <ul class="weather-rows">
      <li><span>${esc(t("humidity"))}</span><strong>${bnNum(weatherData.humidity)}%</strong></li>
      <li><span>${esc(t("wind"))}</span><strong>${bnNum(weatherData.wind)} km/h</strong></li>
      ${weatherData.tMax !== null ? `<li><span>${esc(t("maxMin"))}</span><strong>${bnNum(weatherData.tMax)}° / ${bnNum(weatherData.tMin)}°</strong></li>` : ""}
      ${weatherData.sunrise ? `<li><span>${esc(t("sunrise"))} / ${esc(t("sunset"))}</span><strong>${fmtTime(weatherData.sunrise)} / ${fmtTime(weatherData.sunset)}</strong></li>` : ""}
      </ul><p class="src-note">${esc(t("sourceWord"))}: ${esc(weatherData.source)} · ${todayFromCache ? esc(t("lastSaved")) : esc(t("yourArea"))}</p>`;
  } else if (todayError.weather) {
    w += `<p>${esc(t("weatherFail"))}</p><button type="button" class="retry-btn" id="weatherRetry">${esc(t("retry"))}</button>`;
  } else w += `<p class="today-loading">${esc(t("weatherLoading"))}</p>`;
  if ($("weatherCard")) $("weatherCard").innerHTML = w;
  const wr = $("weatherRetry"); if (wr) wr.addEventListener("click", loadToday);
  // Prayer card
  let p = `<h3>${esc(t("prayerTitle"))} <span class="loc">${esc(locBadge)}</span></h3>`;
  if (prayerData) {
    const names = [["Fajr","ফজর"],["Dhuhr","যোহর"],["Asr","আসর"],["Maghrib","মাগরিব"],["Isha","ইশা"]];
    const now = new Date(); const nowMin = now.getHours() * 60 + now.getMinutes();
    let nextKey = null;
    for (const [k] of names) {
      const [h, m] = prayerData[k].split(":").map(Number);
      if (h * 60 + m > nowMin) { nextKey = k; break; }
    }
    p += `<ul class="prayer-rows">${names.map(([k, bn]) =>
      `<li class="${k === nextKey ? "next" : ""}"><span>${esc(lang === "bn" ? bn : k)}${k === nextKey ? " · " + esc(t("nextWord")) : ""}</span><strong>${fmtTime(prayerData[k])}</strong></li>`).join("")}</ul>`;
    if (nextKey) {
      const bnName = names.find(n => n[0] === nextKey)[1];
      p += `<div class="prayer-next">${esc(t("nextPrayer"))}: ${esc(lang === "bn" ? bnName : nextKey)} — ${fmtTime(prayerData[nextKey])}</div>`;
    }
    p += `<p class="src-note">${esc(t("sourceWord"))}: Aladhan · ${todayFromCache ? esc(t("lastSaved")) : esc(t("yourArea"))}</p>`;
  } else if (todayError.prayer) {
    p += `<p>${esc(t("prayerFail"))}</p><button type="button" class="retry-btn" id="prayerRetry">${esc(t("retry"))}</button>`;
  } else p += `<p class="today-loading">${esc(t("prayerLoading"))}</p>`;
  if ($("prayerCard")) $("prayerCard").innerHTML = p;
  const pr = $("prayerRetry"); if (pr) pr.addEventListener("click", loadToday);
  // Holidays card
  const _now = new Date(); const todayStr = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, "0")}-${String(_now.getDate()).padStart(2, "0")}`;
  const upcoming = HOLIDAYS_2027.filter(h => h[0] >= todayStr).slice(0, 5);
  const show = upcoming;
  if ($("holidayCard")) $("holidayCard").innerHTML = `<h3>${esc(t("holidayTitle"))}</h3>
    <ul class="holiday-rows">${show.map((h, i) => {
      const d = new Date(h[0] + "T00:00:00");
      return `<li><span class="holiday-date ${i % 2 ? "" : "red"}">${bnNum(d.getDate())}<br>${esc(lang === "bn" ? ["জানু","ফেব্রু","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে","অক্টো","নভে","ডিসে"][d.getMonth()] : EN_MONTHS[d.getMonth()].slice(0, 3))}</span>
      <span class="holiday-name">${esc(lang === "bn" ? h[2] : h[1])}${h[3] ? ` <span class="approx">(${esc(t("approxWord"))})</span>` : ""}
      <small>${bnNum(d.getFullYear())} · ${esc(t("govHoliday"))}</small></span></li>`;
    }).join("")}</ul>${show.length ? "" : `<p>${esc(t("holidayNone"))}</p>`}
    <p class="src-note">${esc(t("holidayNote"))}</p>`;
}

/* ---------- District detail ---------- */
let selectedDistrict = null;
function fmtPop(n) {
  if (lang === "bn") {
    if (n >= 10000000) return "প্রায় " + bnNum((n / 10000000).toFixed(2).replace(/\.?0+$/, "")) + " কোটি";
    return "প্রায় " + bnNum(Math.round(n / 100000)) + " লাখ";
  }
  return "approx. " + (n / 1000000).toFixed(1).replace(/\.0$/, "") + " million";
}
function districtDetailHtml(d) {
  const info = DISTRICT_INFO[d.en], note = DISTRICT_NOTES[d.en] || {};
  const div = divisionByEn(d.division);
  const ups = upazilas.filter(u => u.district === d.en);
  return `${note.img ? `<img class="dd-photo" src="${commonsImg(note.img, 1000)}" alt="${esc(nameOf(d))}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}
    <h3>${esc(nameOf(d))} ${esc(t("districtWord"))} <small>(${esc(otherName(d))})</small></h3>
    <ul>
      <li><small>${esc(t("divisionWord"))}</small><strong>${esc(div ? nameOf(div) : d.division)}</strong></li>
      ${info ? `<li><small>${esc(t("areaWord"))}</small><strong>${bnNum(info[0].toLocaleString("en-IN"))} ${esc(t("sqKm"))}</strong></li>
      <li><small>${esc(t("population"))}</small><strong>${esc(fmtPop(info[1]))}</strong></li>` : ""}
      <li><small>${esc(t("upazilasIn"))}</small><strong>${bnNum(ups.length)}</strong></li>
    </ul>
    ${note.en ? `<p>${esc(lang === "bn" ? note.bn : note.en)}</p>` : ""}
    ${ups.length ? `<p><strong>${esc(t("upazilaWord"))}:</strong> ${ups.map(nameOf).join(", ")}</p>` : ""}
    <div class="dd-actions">
      <button type="button" id="ddMapBtn">${esc(t("seeOnMap"))}</button>
      <button type="button" id="ddCloseBtn">${esc(t("closeWord"))}</button>
    </div>`;
}
function showDistrictDetail(enName, scroll) {
  const d = districtsData().find(x => x.en === enName);
  if (!d) return;
  selectedDistrict = enName;
  $("districtDetail").innerHTML = districtDetailHtml(d);
  $("ddMapBtn").addEventListener("click", () => {
    showOnMap("district", enName);
    location.hash = "#/map"; setTimeout(() => showOnMap("district", enName), 80);
  });
  $("ddCloseBtn").addEventListener("click", () => { selectedDistrict = null; $("districtDetail").innerHTML = ""; });
  if (scroll) $("districtDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function renderDistrictCards() {
  if (!$("districtCards")) return;
  $("districtCards").innerHTML = FEATURED_DISTRICTS.map(en => {
    const d = districtsData().find(x => x.en === en) || { en, bn: en, division: "" };
    const info = DISTRICT_INFO[en], note = DISTRICT_NOTES[en] || {};
    const div = divisionByEn(d.division);
    return `<button type="button" class="district-card" data-district-card="${esc(en)}">
      <span class="dc-img">${note.img ? `<img src="${commonsImg(note.img, 640)}" alt="${esc(nameOf(d))}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</span>
      <span class="dc-body"><strong>${esc(nameOf(d))}</strong>
      <span class="dc-meta">${esc(div ? nameOf(div) : "")} ${esc(t("divisionWord"))}${info ? ` · ${esc(fmtPop(info[1]))} · ${bnNum(info[0].toLocaleString("en-IN"))} ${esc(t("sqKm"))}` : ""}</span>
      <span class="dc-more">${esc(t("detailsWord"))} →</span></span></button>`;
  }).join("");
  $("districtCards").querySelectorAll("[data-district-card]").forEach(btn =>
    btn.addEventListener("click", () => { location.hash = "#/district/" + slugify(btn.dataset.districtCard); }));
}

/* ---------- Map ---------- */
let map = null, markerLayer = null, mapLevel = "division";
let leafletLoading = false;
function initMap() {
  if (!$("bdMap")) return;
  if (typeof L === "undefined") {
    if ($("mapStatus")) $("mapStatus").textContent = t("loading");
    if (!leafletLoading) {
      leafletLoading = true;
      const lc = document.createElement("link");
      lc.rel = "stylesheet"; lc.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(lc);
      const sc = document.createElement("script");
      sc.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      sc.onload = () => { leafletLoading = false; initMap(); };
      sc.onerror = () => { leafletLoading = false; if ($("mapStatus")) $("mapStatus").textContent = t("mapOffline"); };
      document.head.appendChild(sc);
    }
    return;
  }
  if (map) { map.remove(); map = null; }
  map = L.map("bdMap", { scrollWheelZoom: false }).setView([23.7, 90.4], 7);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  markerLayer = L.layerGroup().addTo(map);
  renderMap();
}
function placesFor(level) {
  if (level === "division") return DIVISIONS;
  if (level === "district") return districtsData();
  return upazilas;
}
function placeInfo(level, item) {
  if (level === "division") {
    const count = districtsData().filter(d => d.division === item.en).length;
    return `${t("population")}: ${lang === "bn" ? item.popBn : item.popEn} · ${t("districtsIn")}: ${bnNum(count)}`;
  }
  if (level === "district") {
    const div = divisionByEn(item.division);
    const ups = upazilas.filter(u => u.district === item.en);
    return `${div ? nameOf(div) : item.division} ${t("inDivision")} · ${t("upazilasIn")}: ${bnNum(ups.length)}${ups.length ? " — " + ups.slice(0, 8).map(nameOf).join(", ") + (ups.length > 8 ? "…" : "") : ""}`;
  }
  const dist = districtsData().find(d => d.en === item.district);
  return `${dist ? nameOf(dist) : item.district} ${t("inDistrict")}`;
}
function renderMap() {
  if (!map) return;
  markerLayer.clearLayers();
  const items = placesFor(mapLevel);
  const zoom = mapLevel === "division" ? 7 : mapLevel === "district" ? 8 : 9;
  items.forEach(item => {
    if (typeof item.lat !== "number" || typeof item.lon !== "number") return;
    const div = mapLevel === "division" ? item : divisionByEn(mapLevel === "district" ? item.division :
      (districtsData().find(d => d.en === item.district) || {}).division);
    const marker = L.circleMarker([item.lat, item.lon], {
      radius: mapLevel === "division" ? 13 : mapLevel === "district" ? 8 : 5,
      color: "#ffffff", weight: 2, fillColor: div ? div.color : "#006a4e", fillOpacity: .9
    }).addTo(markerLayer);
    marker.bindPopup(`<strong>${esc(nameOf(item))}</strong> (${esc(otherName(item))})<br>${esc(placeInfo(mapLevel, item))}`);
    marker.on("click", () => selectPlace(mapLevel, item, false));
    if (mapLevel === "division") marker.bindTooltip(nameOf(item), { permanent: true, direction: "center", className: "div-label", opacity: .95 });
  });
  map.setView([23.7, 90.4], zoom);
  renderMapList();
  buildPlaceList();
}
function renderMapList() {
  if (!$("mapList")) return;
  const items = [...placesFor(mapLevel)].sort((a, b) => a.en.localeCompare(b.en));
  $("mapListTitle").textContent = mapLevel === "division" ? t("divisionsList") :
    mapLevel === "district" ? t("districtsList") : `${t("upazilasList")} (${bnNum(items.length)})`;
  const shown = mapLevel === "upazila" ? items.slice(0, 120) : items;
  $("mapList").innerHTML = shown.map(item => {
    const div = mapLevel === "division" ? item : divisionByEn(mapLevel === "district" ? item.division :
      (districtsData().find(d => d.en === item.district) || {}).division);
    const right = mapLevel === "division" ? (lang === "bn" ? item.popBn : item.popEn) : otherName(item);
    return `<li><button type="button" data-place="${esc(item.en)}"><span><span class="dot" style="background:${div ? div.color : "#006a4e"}"></span>${esc(nameOf(item))}</span><span class="pop">${esc(right)}</span></button></li>`;
  }).join("");
  $("mapList").querySelectorAll("[data-place]").forEach(btn =>
    btn.addEventListener("click", () => showOnMap(mapLevel, btn.dataset.place)));
  if (!$("mapInfo").dataset.touched) $("mapInfo").textContent = t("mapPick");
}
function buildPlaceList() {
  const all = [
    ...DIVISIONS.map(d => ({ label: `${d.bn} / ${d.en}`, level: "division", en: d.en })),
    ...districtsData().map(d => ({ label: `${d.bn} / ${d.en}`, level: "district", en: d.en })),
    ...upazilas.map(u => ({ label: `${u.bn} / ${u.en}`, level: "upazila", en: u.en }))
  ];
  if (!$("placeList") || !$("mapSearch")) return;
  $("placeList").innerHTML = all.map(p => `<option value="${esc(p.label)}"></option>`).join("");
  $("mapSearch").dataset.places = JSON.stringify(all);
}
function selectPlace(level, item, fly) {
  if (!$("mapInfo")) return;
  $("mapInfo").dataset.touched = "1";
  $("mapInfo").innerHTML = `<strong>${esc(nameOf(item))}</strong> (${esc(otherName(item))})<br>${esc(placeInfo(level, item))}`;
  if (map && typeof item.lat === "number") {
    const zoom = level === "division" ? 8 : level === "district" ? 10 : 12;
    if (fly) map.flyTo([item.lat, item.lon], zoom, { duration: 1.2 });
    L.popup().setLatLng([item.lat, item.lon])
      .setContent(`<strong>${esc(nameOf(item))}</strong> (${esc(otherName(item))})<br>${esc(placeInfo(level, item))}`)
      .openOn(map);
  }
}
function showOnMap(level, enName) {
  if (level !== mapLevel) setMapLevel(level);
  const item = placesFor(level).find(p => p.en === enName);
  if (item) selectPlace(level, item, true);
}
function setMapLevel(level) {
  mapLevel = level;
  document.querySelectorAll(".map-tab").forEach(tab => {
    const active = tab.dataset.level === level;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  delete $("mapInfo").dataset.touched;
  renderMap();
}
function bindMapControls() {
document.querySelectorAll(".map-tab").forEach(tab =>
  tab.addEventListener("click", () => setMapLevel(tab.dataset.level)));
const ms = $("mapSearch"); if (!ms) return;
ms.addEventListener("change", e => {
  const value = e.target.value.trim();
  let places = [];
  try { places = JSON.parse(e.target.dataset.places || "[]"); } catch (_) { places = []; }
  const hit = places.find(p => p.label === value) ||
    places.find(p => p.label.toLowerCase().includes(value.toLowerCase()) && value.length > 1);
  if (hit) showOnMap(hit.level, hit.en);
});
}

/* Load full open geo data (all upazilas) when online */
async function loadGeoData() {
  if ($("mapStatus")) $("mapStatus").textContent = t("mapLoading");
  try {
    const [divRes, distRes, upaRes] = await Promise.all([
      fetch(`${GEO_API}/divisions.json`), fetch(`${GEO_API}/districts.json`), fetch(`${GEO_API}/upazilas.json`)
    ]);
    if (!divRes.ok || !distRes.ok || !upaRes.ok) throw new Error("geo fetch failed");
    const [divs, dists, upas] = await Promise.all([divRes.json(), distRes.json(), upaRes.json()]);
    const divName = id => { const d = divs.find(x => x.id === id); return d ? d.name : ""; };
    const distName = id => { const d = dists.find(x => x.id === id); return d ? d.name : ""; };
    if (Array.isArray(dists) && dists.length === 64) {
      apiDistricts = dists.map(d => ({ en: d.name === "Chapainababganj" ? "Chapainawabganj" : d.name, bn: d.bn_name, division: divName(d.division_id), lat: d.lat, lon: d.lon }));
    }
    if (Array.isArray(upas) && upas.length > 400) {
      upazilas = upas.map(u => ({ en: u.name, bn: u.bn_name, district: distName(u.district_id) === "Chapainababganj" ? "Chapainawabganj" : distName(u.district_id), lat: u.lat, lon: u.lon }));
    }
    if ($("mapStatus")) $("mapStatus").textContent = `${t("mapLoaded")} (${bnNum(upazilas.length)} ${t("tabUpazila")})`;
  } catch (_) {
    if ($("mapStatus")) $("mapStatus").textContent = t("mapOffline");
  }
  $("statUpazilas").textContent = bnNum(upazilas.length >= 400 ? upazilas.length : 495);
  renderMap(); renderDistrictCards(); renderDistricts($("districtFilter") ? $("districtFilter").value : ""); if (location.hash.startsWith("#/district/")) route();
}

function renderMore() {
  const grid = $("moreGrid"); if (!grid) return;
  grid.innerHTML = Object.keys(TOPICS).map(slug =>
    `<a class="topic-card" href="#/topic/${slug}"><strong>${esc(TOPICS[slug][lang === "bn" ? 1 : 0])}</strong><small>${esc(TOPICS[slug][lang === "bn" ? 0 : 1])}</small><span class="read-more">${esc(t("detailsWord"))} →</span></a>`).join("");
}

/* ---------- Multi-page navigation (hash routes, like Wikipedia) ----------
   Home: #/   People list: #/people   Person: #/person/<slug>
   Districts: #/districts   District: #/district/<slug>
   Division: #/division/<slug>   Topic: #/topic/<slug>
   News list: #/news   News post: #/news/<slug> (every post has
   its own detail page with full text, source and related posts)
   Every detail page ends with a Similar/Related section. Search results
   are links to these pages; an exact match navigates straight there. */
const slugify = s => s.toLowerCase().replace(/['.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
PEOPLE.forEach(p => { p.slug = slugify(p.en); });
const personBySlug = slug => PEOPLE.find(p => p.slug === slug);

/* Every card item has its own detail page: place / culture / fact / event / question */
const ITEM_KINDS = {
  place:   { rows: TOURISM,  parent: "#/topic/tourism",   parentKey: "tourismTitle",  wordKey: "placeWord" },
  culture: { rows: CULTURE,  parent: "#/topic/culture",   parentKey: "cultureTitle",  wordKey: "cultureWord" },
  fact:    { rows: FACTS,    parent: "#/topic/geography", parentKey: "geoTitle",      wordKey: "factWord" },
  event:   { rows: TIMELINE, parent: "#/topic/history",   parentKey: "historyTitle",  wordKey: "eventWord" },
  question:{ rows: FAQ,      parent: "#/qa",              parentKey: "qaTitle",       wordKey: "questionWord" }
};
function itemFields(kind, r) {
  if (kind === "place") return { titleEn: r[0], titleBn: r[1], subEn: r[2], subBn: r[3], bodyEn: r[4], bodyBn: r[5], img: r[6] };
  if (kind === "event") return { titleEn: r[2], titleBn: r[3], subEn: r[0], subBn: r[1], bodyEn: r[4], bodyBn: r[5], img: r[6] };
  return { titleEn: r[0], titleBn: r[1], subEn: "", subBn: "", bodyEn: r[2], bodyBn: r[3], img: r[4] };
}
Object.entries(ITEM_KINDS).forEach(([kind, cfg]) => {
  const seen = {};
  cfg.items = cfg.rows.map(r => {
    const f = itemFields(kind, r);
    let slug = slugify(f.titleEn) || "item";
    if (seen[slug]) slug = slug + "-" + (++seen[slug]); else seen[slug] = 1;
    return { kind, slug, href: `#/${kind}/${slug}`, ...f };
  });
});
const itemBySlug = (kind, slug) => (ITEM_KINDS[kind]?.items || []).find(x => x.slug === slug);
function itemCard(x) {
  const title = lang === "bn" ? x.titleBn : x.titleEn;
  const sub = lang === "bn" ? x.subBn : x.subEn;
  return `<article class="info-card item-card"><a class="item-card-link" href="${x.href}">
    ${x.img ? cardPhoto(x.img, title) : ""}
    ${sub ? `<span class="place">${esc(sub)}</span>` : ""}
    <h3>${esc(title)}</h3>
    <span class="read-more">${esc(t("readDetails"))} →</span></a></article>`;
}
function itemPage(x) {
  const cfg = ITEM_KINDS[x.kind];
  const title = lang === "bn" ? x.titleBn : x.titleEn;
  const other = lang === "bn" ? x.titleEn : x.titleBn;
  const sub = lang === "bn" ? x.subBn : x.subEn;
  const body = lang === "bn" ? x.bodyBn : x.bodyEn;
  setSeo(title, body, x.href);
  const similar = cfg.items.filter(y => y !== x).slice(0, 6).map(y => ({
    href: y.href, title: lang === "bn" ? y.titleBn : y.titleEn,
    sub: lang === "bn" ? y.subBn : y.subEn, img: y.img }));
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { href: cfg.parent, label: t(cfg.parentKey) }, { label: title }])}
    <article class="detail-page">
      <p class="section-tag">${esc(t(cfg.wordKey))}${sub ? " · " + esc(sub) : ""}</p>
      <h1>${esc(title)}</h1>
      <p class="detail-sub">${esc(other)}</p>
      ${x.img ? `<img class="detail-hero-photo" src="${commonsImg(x.img, 900)}" alt="${esc(title)}" decoding="async" onerror="this.remove()">` : ""}
      <p class="detail-lead">${esc(body)}</p>
      <p class="src-note">${esc(t("sourceWord"))}: Wikipedia / Banglapedia (CC BY-SA)${x.img ? ` · ${esc(t("photoWord"))}: Wikimedia Commons` : ""}</p>
    </article>
    ${relatedHtml(t("similarWord"), similar)}`);
}
function notFoundPage() {
  setSeo(t("notFoundTitle"), t("notFoundText"), "");
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("notFoundTitle") }])}
    <article class="detail-page center">
      <h1>404 — ${esc(t("notFoundTitle"))}</h1>
      <p class="detail-lead">${esc(t("notFoundText"))}</p>
      <p><a class="view-all-btn" href="#/">${esc(t("goHome"))}</a></p>
    </article>
    ${relatedHtml(t("similarWord"), [
      { href: "#/news", title: t("newsTitle") },
      { href: "#/people", title: t("peopleTitle") },
      { href: "#/districts", title: t("districtsTitle") },
      { href: "#/qa", title: t("qaTitle") }])}`);
}
const districtBySlug = slug => districtsData().find(d => slugify(d.en) === slug);
const divisionBySlug = slug => DIVISIONS.find(d => slugify(d.en) === slug);
const catLabel = cat => PEOPLE_CATS[cat] ? PEOPLE_CATS[cat][lang === "bn" ? 1 : 0] : cat;
let peopleCat = "all", peopleQuery = "";

function personCard(p) {
  return `<a class="person person-link" href="#/person/${p.slug}">
    <div class="avatar"><span aria-hidden="true">${esc((lang === "bn" ? p.bn : p.en).charAt(0))}</span>${p.img ? `<img src="${commonsImg(p.img, 400)}" alt="${esc(nameOf(p))}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</div>
    <h3>${esc(nameOf(p))}</h3>${p.years ? `<span class="years">${esc(bnNum(p.years))}</span>` : ""}
    <span class="person-cat">${esc(catLabel(p.cat))}</span>
    <p>${esc(lang === "bn" ? p.bioBn : p.bioEn)}</p>
    <span class="read-more">${esc(t("readBio"))} →</span></a>`;
}
function filteredPeople() {
  const q = peopleQuery.trim().toLowerCase();
  return PEOPLE.filter(p =>
    (peopleCat === "all" || p.cat === peopleCat || (p.tags || []).includes(peopleCat)) &&
    (!q || p.en.toLowerCase().includes(q) || p.bn.includes(q)));
}
function peopleChipsHtml() {
  return Object.keys(PEOPLE_CATS).map(cat => {
    const n = cat === "all" ? PEOPLE.length : PEOPLE.filter(p => p.cat === cat || (p.tags || []).includes(cat)).length;
    return `<button type="button" class="people-chip ${peopleCat === cat ? "active" : ""}" data-people-cat="${cat}">${esc(catLabel(cat))} (${bnNum(n)})</button>`;
  }).join("");
}
function renderPeople() {
  const chips = $("peopleChips"); if (chips) chips.innerHTML = peopleChipsHtml();
  const list = filteredPeople();
  const count = $("peopleCount");
  if (count) count.textContent = `${bnNum(list.length)} / ${bnNum(PEOPLE.length)} ${t("peopleWord")}`;
  const home = $("peopleGrid");
  if (home) home.innerHTML = PEOPLE.slice(0, 8).map(p => `<a class="person person-link person-mini" href="#/person/${p.slug}">
    <div class="avatar"><span aria-hidden="true">${esc((lang === "bn" ? p.bn : p.en).charAt(0))}</span>${p.img ? `<img src="${commonsImg(p.img, 400)}" alt="${esc(nameOf(p))}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</div>
    <h3>${esc(nameOf(p))}</h3>${p.years ? `<span class="years">${esc(bnNum(p.years))}</span>` : ""}</a>`).join("");
  const page = $("peoplePageGrid");
  if (page) page.innerHTML = list.map(personCard).join("") || `<p>${esc(t("notFound"))}</p>`;
  document.querySelectorAll("[data-people-cat]").forEach(btn =>
    btn.addEventListener("click", () => { peopleCat = btn.dataset.peopleCat; renderPeople(); syncPeoplePageChips(); }));
}
function syncPeoplePageChips() {
  const c = $("peoplePageChips"); if (c) { c.innerHTML = peopleChipsHtml(); bindPeopleChips(c); }
  const cnt = $("peoplePageCount");
  if (cnt) cnt.textContent = `${bnNum(filteredPeople().length)} / ${bnNum(PEOPLE.length)} ${t("peopleWord")}`;
}
function bindPeopleChips(root) {
  root.querySelectorAll("[data-people-cat]").forEach(btn =>
    btn.addEventListener("click", () => { peopleCat = btn.dataset.peopleCat; renderPeople(); syncPeoplePageChips(); }));
}

function relatedHtml(title, links) {
  if (!links.length) return "";
  return `<section class="related"><h2>${esc(title)}</h2><div class="related-grid">${links.map(l =>
    `<a class="related-card" href="${l.href}">${l.img ? `<img src="${commonsImg(l.img, 400)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}<strong>${esc(l.title)}</strong>${l.sub ? `<small>${esc(l.sub)}</small>` : ""}</a>`).join("")}</div></section>`;
}
function similarPeople(p) {
  const same = PEOPLE.filter(x => x !== p && (x.cat === p.cat || (p.from && x.from === p.from)));
  const rest = PEOPLE.filter(x => x !== p && !same.includes(x));
  return [...same, ...rest].slice(0, 6).map(x => ({
    href: `#/person/${x.slug}`, title: nameOf(x), sub: `${bnNum(x.years)} · ${catLabel(x.cat)}`, img: x.img
  }));
}
function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="breadcrumb">
    <button type="button" class="back-btn" onclick="history.back()">← ${esc(t("backWord"))}</button>
    ${items.map((it, i) => i === items.length - 1
      ? `<span aria-current="page">${esc(it.label)}</span>`
      : `<a href="${it.href}">${esc(it.label)}</a><span class="crumb-sep">›</span>`).join("")}</nav>`;
}
function showPage(html) {
  $("homeView").hidden = true;
  const pv = $("pageView");
  pv.hidden = false;
  pv.innerHTML = `<div class="wrap page-wrap">${html}</div>`;
  window.scrollTo({ top: 0 });
  const h = pv.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); }
  document.querySelectorAll("#mainNav a").forEach(a =>
    a.toggleAttribute("aria-current", a.getAttribute("href") === location.hash));
}

/* Per-view SEO: descriptive title/description/OG/canonical for each page
   (helps sharing and search snippets; hash pages share the homepage URL). */
function setSeo(title, desc, hash) {
  const full = title ? `${title} | Our Bangladesh` : "Our Bangladesh | আমাদের বাংলাদেশ";
  document.title = full;
  const url = "https://ourbangladesh.cv/" + (hash || "");
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); };
  if (desc) {
    const d = desc.replace(/\s+/g, " ").slice(0, 300);
    set('meta[name="description"]', "content", d);
    set('meta[property="og:description"]', "content", d);
    set('meta[name="twitter:description"]', "content", d);
  }
  set('meta[property="og:title"]', "content", full);
  set('meta[name="twitter:title"]', "content", full);
  set('meta[property="og:url"]', "content", url);
  set('link[rel="canonical"]', "href", "https://ourbangladesh.cv/");
}
function showHome(anchor) {
  setSeo("", "", "");
  $("pageView").hidden = true;
  $("homeView").hidden = false;
  if (anchor) {
    const el = document.getElementById(anchor);
    if (el) { el.scrollIntoView(); return; }
  }
  window.scrollTo({ top: 0 });
}
function personPage(p) {
  setSeo(`${nameOf(p)} (${bnNum(p.years)}) — ${t("peopleTitle")}`, lang === "bn" ? p.bioBn : p.bioEn, `#/person/${p.slug}`);
  const fromDist = p.from ? districtsData().find(d => d.en === p.from) : null;
  const wikiUrl = `https://${lang === "bn" ? "bn" : "en"}.wikipedia.org/wiki/${encodeURIComponent(p.en.replace(/ /g, "_"))}`;
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { href: "#/people", label: t("peopleTitle") }, { label: nameOf(p) }])}
    <article class="detail-page">
      <div class="detail-head">
        <div class="detail-photo"><span aria-hidden="true">${esc((lang === "bn" ? p.bn : p.en).charAt(0))}</span>${p.img ? `<img src="${commonsImg(p.img, 640)}" alt="${esc(nameOf(p))}" onerror="this.remove()">` : ""}</div>
        <div>
          <h1>${esc(nameOf(p))}</h1>
          <p class="detail-sub">${esc(otherName(p))}${p.years ? " · " + esc(bnNum(p.years)) : ""}</p>
          <p class="detail-meta"><a class="meta-chip" href="#/people">${esc(catLabel(p.cat))}</a>
          ${(p.tags || []).map(tag => `<a class="meta-chip" href="#/people">${esc(catLabel(tag))}</a>`).join("")}
          ${fromDist ? `<a class="meta-chip" href="#/district/${slugify(fromDist.en)}">${esc(nameOf(fromDist))} ${esc(t("districtWord"))}</a>` : ""}</p>
        </div>
      </div>
      <p class="detail-lead">${esc(lang === "bn" ? p.bioBn : p.bioEn)}</p>
      ${(lang === "bn" ? p.longBn : p.longEn) ? `<p>${esc(lang === "bn" ? p.longBn : p.longEn)}</p>` : ""}
      <p class="src-note">${esc(t("sourceWord"))}: <a href="${wikiUrl}" target="_blank" rel="noopener">Wikipedia</a> (CC BY-SA)${p.img ? ` · ${esc(t("photoWord"))}: Wikimedia Commons` : ""}</p>
    </article>
    ${relatedHtml(t("similarWord"), similarPeople(p))}`);
}
function peopleListPage() {
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("peopleTitle") }])}
    <h1 class="page-title">${esc(t("peopleTitle"))}</h1>
    <p class="section-lead">${esc(t("peopleLead"))}</p>
    <label class="sr-only" for="peoplePageFilter">${esc(t("peopleFilterLabel"))}</label>
    <input id="peoplePageFilter" class="filter-input" type="search" autocomplete="off" placeholder="${esc(t("peopleFilterPlaceholder"))}" value="${esc(peopleQuery)}">
    <div id="peoplePageChips" class="people-chips"></div>
    <p id="peoplePageCount" class="people-count"></p>
    <div id="peoplePageGrid" class="people-grid"></div>
    ${relatedHtml(t("similarWord"), Object.keys(TOPICS).slice(0, 4).map(slug => ({
      href: `#/topic/${slug}`, title: TOPICS[slug][lang === "bn" ? 1 : 0] })))}`);
  syncPeoplePageChips(); renderPeople();
  $("peoplePageFilter").addEventListener("input", e => {
    peopleQuery = e.target.value;
    const homeInput = $("peopleFilter"); if (homeInput) homeInput.value = peopleQuery;
    renderPeople(); syncPeoplePageChips();
  });
}
function districtPage(d) {
  setSeo(`${nameOf(d)} ${t("districtWord")}`, `${nameOf(d)} ${t("districtWord")} — ${t("districtsTitle")}, Our Bangladesh`, `#/district/${slugify(d.en)}`);
  const div = divisionByEn(d.division);
  const peopleHere = PEOPLE.filter(p => p.from === d.en);
  const siblingDistricts = districtsData().filter(x => x.division === d.division && x.en !== d.en).slice(0, 6);
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { href: "#/districts", label: t("districtsTitle") },
      ...(div ? [{ href: `#/division/${slugify(div.en)}`, label: `${nameOf(div)} ${t("divisionWord")}` }] : []),
      { label: `${nameOf(d)} ${t("districtWord")}` }])}
    <article class="detail-page district-detail-page">${districtDetailHtml(d)}</article>
    ${peopleHere.length ? relatedHtml(t("peopleFromHere"), peopleHere.map(p => ({
      href: `#/person/${p.slug}`, title: nameOf(p), sub: `${bnNum(p.years)} · ${catLabel(p.cat)}`, img: p.img }))) : ""}
    ${relatedHtml(t("similarWord"), siblingDistricts.map(x => ({
      href: `#/district/${slugify(x.en)}`, title: `${nameOf(x)} ${t("districtWord")}`,
      sub: div ? `${nameOf(div)} ${t("divisionWord")}` : "" })))}`);
  const mapBtn = $("ddMapBtn");
  if (mapBtn) mapBtn.addEventListener("click", () => {
    location.hash = "#/map";
    setTimeout(() => showOnMap("district", d.en), 60);
  });
  const closeBtn = $("ddCloseBtn");
  if (closeBtn) closeBtn.addEventListener("click", () => { location.hash = "#/districts"; });
}
function districtsListPage() {
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("districtsTitle") }])}
    <h1 class="page-title">${esc(t("districtsTitle"))}</h1>
    <p class="section-lead">${esc(t("districtsLead"))}</p>
    ${DIVISIONS.map(div => {
      const inDiv = districtsData().filter(d => d.division === div.en);
      return `<div class="division-block"><h3><a href="#/division/${slugify(div.en)}">${esc(nameOf(div))} ${esc(t("divisionWord"))}</a> <small>(${bnNum(inDiv.length)})</small></h3>
        <div class="district-chips">${inDiv.map(d =>
          `<a class="district-chip" href="#/district/${slugify(d.en)}">${esc(nameOf(d))}</a>`).join("")}</div></div>`;
    }).join("")}
    ${relatedHtml(t("similarWord"), DIVISIONS.map(div => ({
      href: `#/division/${slugify(div.en)}`, title: `${nameOf(div)} ${t("divisionWord")}`,
      sub: lang === "bn" ? div.popBn : div.popEn })))}`);
}
function divisionPage(div) {
  setSeo(`${nameOf(div)} ${t("divisionWord")}`, `${nameOf(div)} ${t("divisionWord")} — Our Bangladesh`, `#/division/${slugify(div.en)}`);
  const inDiv = districtsData().filter(d => d.division === div.en);
  const peopleHere = PEOPLE.filter(p => inDiv.some(d => d.en === p.from)).slice(0, 6);
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { href: "#/districts", label: t("districtsTitle") },
      { label: `${nameOf(div)} ${t("divisionWord")}` }])}
    <article class="detail-page">
      <h1>${esc(nameOf(div))} ${esc(t("divisionWord"))}</h1>
      <p class="detail-sub">${esc(otherName(div))}</p>
      <p class="detail-lead">${esc(t("population"))}: ${esc(lang === "bn" ? div.popBn : div.popEn)} · ${esc(t("districtsIn"))}: ${bnNum(inDiv.length)}</p>
      <div class="district-chips">${inDiv.map(d =>
        `<a class="district-chip" href="#/district/${slugify(d.en)}">${esc(nameOf(d))}</a>`).join("")}</div>
    </article>
    ${peopleHere.length ? relatedHtml(t("peopleFromHere"), peopleHere.map(p => ({
      href: `#/person/${p.slug}`, title: nameOf(p), sub: catLabel(p.cat), img: p.img }))) : ""}
    ${relatedHtml(t("similarWord"), DIVISIONS.filter(x => x.en !== div.en).map(x => ({
      href: `#/division/${slugify(x.en)}`, title: `${nameOf(x)} ${t("divisionWord")}`,
      sub: lang === "bn" ? x.popBn : x.popEn })))}`);
}
function topicPage(slug) {
  const topic = TOPICS[slug];
  if (topic) setSeo(topic[lang === "bn" ? 1 : 0], topic[lang === "bn" ? 3 : 2], `#/topic/${slug}`);
  if (!topic) { notFoundPage(); return; }
  const title = topic[lang === "bn" ? 1 : 0];
  const points = lang === "bn" ? topic[5] : topic[4];
  let extra = "";
  if (slug === "history" || slug === "liberation-war" || slug === "language-movement")
    extra = `<div class="card-grid">${ITEM_KINDS.event.items.map(itemCard).join("")}</div>`;
  if (slug === "geography" || slug === "symbols")
    extra = `<div class="card-grid">${ITEM_KINDS.fact.items.map(itemCard).join("")}</div>`;
  if (slug === "culture")
    extra = `<div class="card-grid">${ITEM_KINDS.culture.items.map(itemCard).join("")}</div>`;
  if (slug === "tourism")
    extra = `<div class="card-grid">${ITEM_KINDS.place.items.map(itemCard).join("")}</div>`;
  if (slug === "sports") {
    const athletes = PEOPLE.filter(p => p.cat === "sports");
    extra = `<div class="people-grid">${athletes.map(personCard).join("")}</div>`;
  }
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: title }])}
    <article class="detail-page">
      <h1>${esc(title)}</h1>
      <p class="detail-lead">${esc(lang === "bn" ? topic[3] : topic[2])}</p>
      <ul class="topic-points">${points.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul>
      ${extra}
      <p class="src-note">${esc(t("sourceWord"))}: Wikipedia / Banglapedia (CC BY-SA)</p>
    </article>
    ${relatedHtml(t("similarWord"), topic[6].map(s => ({
      href: `#/topic/${s}`, title: TOPICS[s][lang === "bn" ? 1 : 0] })))}`);
}
function similarNews(n) {
  const words = x => new Set((x.titleEn + " " + x.bodyEn).toLowerCase().match(/[a-z]{4,}/g) || []);
  const mine = words(n);
  return NEWS.filter(x => x !== n).map(x => {
    let score = 0;
    x.tags.forEach(tag => { if (n.tags.includes(tag)) score += 5; });
    words(x).forEach(w => { if (mine.has(w)) score += 1; });
    if (x.dateEn === n.dateEn) score += 2;
    return { x, score };
  }).sort((a, b) => b.score - a.score).slice(0, 6).map(({ x }) => ({
    href: `#/news/${x.slug}`, title: newsTitle(x), sub: newsDate(x)
  }));
}
function newsDetailHtml(n) {
  const detail = lang === "bn" ? n.detailBn : n.detailEn;
  const paras = detail.split(/\n+/).flatMap(part => {
    const sentences = part.match(/[^।.!?]+[।.!?]+/g) || [part];
    const out = [];
    for (let i = 0; i < sentences.length; i += 2) out.push(sentences.slice(i, i + 2).join(" ").trim());
    return out;
  }).filter(Boolean);
  return `<p class="news-date">${esc(newsDate(n))}</p>
      <h1>${esc(newsTitle(n))}</h1>
      <p class="detail-sub">${esc(lang === "bn" ? n.titleEn : n.titleBn)} · ${esc(lang === "bn" ? n.dateEn : n.dateBn)}</p>
      ${paras.map((para, i) => `<p class="${i === 0 ? "detail-lead" : "news-detail-para"}">${esc(para)}</p>`).join("")}
      <p class="news-detail-note">${esc(t("newsDetailNote"))}</p>
      <p class="src-note">${esc(t("sourceWord"))}: ${esc(n.source)} ·
        <a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">${esc(t("readSource"))}</a></p>`;
}
function newsPage(n) {
  setSeo(newsTitle(n), lang === "bn" ? n.bodyBn : n.bodyEn, `#/news/${n.slug}`);
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { href: "#/news", label: t("newsTitle") }, { label: newsTitle(n) }])}
    <article class="detail-page news-detail-page">${newsDetailHtml(n)}</article>
    ${relatedHtml(t("similarWord"), similarNews(n))}`);
}
function newsListPage() {
  setSeo(t("newsTitle"), t("newsLead"), "#/news");
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("newsTitle") }])}
    <h1 class="page-title">${esc(t("newsTitle"))}</h1>
    <p class="section-lead">${esc(t("newsLead"))}</p>
    <div class="news-grid">${NEWS.map(newsCard).join("")}</div>`);
}

function mapPage() {
  setSeo(t("mapTitle"), t("mapLead"), "#/map");
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("mapTitle") }])}
    <h1 class="page-title">${esc(t("mapTitle"))}</h1>
    <p class="section-lead">${esc(t("mapLead"))}</p>
    <div class="map-layout">
      <div class="map-box">
        <div id="bdMap" role="application" aria-label="Bangladesh map"></div>
        <p id="mapStatus" class="map-status" role="status"></p>
      </div>
      <aside class="map-panel">
        <div class="map-tabs" role="tablist" aria-label="Map level">
          <button type="button" class="map-tab ${mapLevel === "division" ? "active" : ""}" data-level="division" role="tab" data-i18n="tabDivision">${esc(t("tabDivision"))}</button>
          <button type="button" class="map-tab ${mapLevel === "district" ? "active" : ""}" data-level="district" role="tab" data-i18n="tabDistrict">${esc(t("tabDistrict"))}</button>
          <button type="button" class="map-tab ${mapLevel === "upazila" ? "active" : ""}" data-level="upazila" role="tab" data-i18n="tabUpazila">${esc(t("tabUpazila"))}</button>
        </div>
        <label class="sr-only" for="mapSearch">${esc(t("mapSearchLabel"))}</label>
        <input id="mapSearch" type="search" list="placeList" autocomplete="off" placeholder="${esc(t("mapSearchPlaceholder"))}">
        <datalist id="placeList"></datalist>
        <div id="mapInfo" class="map-info"></div>
        <h3 id="mapListTitle" class="map-list-title"></h3>
        <ul id="mapList" class="map-list"></ul>
      </aside>
    </div>
    ${relatedHtml(t("similarWord"), [
      { href: "#/districts", title: t("districtsTitle") },
      { href: "#/topic/geography", title: TOPICS.geography[lang === "bn" ? 1 : 0] },
      { href: "#/topic/rivers", title: TOPICS.rivers[lang === "bn" ? 1 : 0] }])}`);
  bindMapControls();
  initMap();
  setTimeout(() => { if (map) map.invalidateSize(); }, 80);
}
function qaPage() {
  setSeo(t("qaTitle"), t("qaLead"), "#/qa");
  showPage(`
    ${breadcrumb([{ href: "#/", label: t("homeWord") }, { label: t("qaTitle") }])}
    <h1 class="page-title">${esc(t("qaTitle"))}</h1>
    <p class="section-lead">${esc(t("qaLead"))}</p>
    <form id="qaForm" class="qa-form">
      <label class="sr-only" for="qaInput">${esc(t("qaLabel"))}</label>
      <input id="qaInput" type="text" autocomplete="off" placeholder="${esc(t("qaPlaceholder"))}">
      <button type="submit">${esc(t("qaBtn"))}</button>
    </form>
    <div id="qaResult" class="qa-result" aria-live="polite"></div>
    <h3>${esc(t("faqTitle"))}</h3>
    <div id="faqList" class="faq-list"></div>
    ${relatedHtml(t("similarWord"), Object.keys(TOPICS).slice(0, 4).map(slug => ({
      href: `#/topic/${slug}`, title: TOPICS[slug][lang === "bn" ? 1 : 0] })))}`);
  renderFaq();
  attachSuggestions($("qaInput"));
  $("qaForm").addEventListener("submit", e => { e.preventDefault(); askQuestion($("qaInput").value); });
}

function route() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/(person|district|division|topic|news|place|culture|fact|event|question)\/([a-z0-9-]+)$/);
  if (hash === "#/" || hash === "#" || hash === "") { showHome(); return; }
  if (hash === "#/people") { peopleListPage(); return; }
  if (hash === "#/districts") { districtsListPage(); return; }
  if (hash === "#/news") { newsListPage(); return; }
  if (hash === "#/map") { mapPage(); return; }
  if (hash === "#/qa") { qaPage(); return; }
  if (m) {
    const [, kind, slug] = m;
    if (kind === "person") { const p = personBySlug(slug); if (p) { personPage(p); return; } }
    if (kind === "district") { const d = districtBySlug(slug); if (d) { districtPage(d); return; } }
    if (kind === "division") { const d = divisionBySlug(slug); if (d) { divisionPage(d); return; } }
    if (kind === "topic") { topicPage(slug); return; }
    if (kind === "news") { const n = newsBySlug(slug); if (n) { newsPage(n); return; } }
    if (ITEM_KINDS[kind]) { const x = itemBySlug(kind, slug); if (x) { itemPage(x); return; } }
  }
  if (hash.startsWith("#/")) { notFoundPage(); return; }
  const legacy = { map: "#/map", qa: "#/qa", news: "#/news", people: "#/people", districts: "#/districts",
    history: "#/topic/history", geography: "#/topic/geography", culture: "#/topic/culture", tourism: "#/topic/tourism" };
  const anchor = hash.slice(1);
  if (legacy[anchor]) { location.hash = legacy[anchor]; return; }
  showHome(anchor);
}
window.addEventListener("hashchange", route);

/* Search: exact match goes straight to its page; otherwise results are
   clickable links to person/district/division/topic pages. */
function findPersonByName(name) {
  const q = name.trim().toLowerCase(), raw = name.trim();
  if (!q) return null;
  return PEOPLE.find(p => p.en.toLowerCase() === q || p.bn === raw ||
      p.aliases.some(a => a.toLowerCase() === q || a === raw)) ||
    PEOPLE.find(p => p.en.toLowerCase().includes(q) || p.bn.includes(raw) ||
      p.aliases.some(a => a.toLowerCase().includes(q) || a.includes(raw))) || null;
}
function relationTarget(query) {
  const raw = query.trim();
  let rel = null, who = null;
  const bn = raw.match(/^(.+?)(?:ের|র|এর)\s*(স্ত্রী|বউ|স্বামী|ছেলে|পুত্র|মেয়ে|কন্যা|বাবা|পিতা|মা|মাতা)\s*(?:কে|কার)?[?।]?$/);
  const en = raw.toLowerCase().match(/^(?:who is (?:the )?)?(wife|husband|son|daughter|father|mother) of (.+?)[?]?$/);
  if (bn) { who = bn[1].trim(); rel = REL_WORDS_BN[bn[2]]; }
  else if (en) { rel = en[1]; who = en[2].trim(); }
  if (!rel || !who) return null;
  const person = findPersonByName(who);
  if (!person) return null;
  const rels = PEOPLE_RELATIONS[slugify(person.en)];
  const targetSlug = rels && rels[rel];
  if (!targetSlug) return null;
  const target = PEOPLE.find(p => slugify(p.en) === targetSlug);
  if (!target) return null;
  return { href: `#/person/${slugify(target.en)}`, title: nameOf(target),
    sub: `${t("peopleTitle")} · ${bnNum(target.years)}`, exact: true, score: 100 };
}
function searchTargets(query) {
  const raw = query.trim(), q = raw.toLowerCase();
  if (!q) return [];
  const rel = relationTarget(raw);
  if (rel) return [rel];
  const targets = [];
  PEOPLE.forEach(p => {
    const aliasExact = p.aliases.some(a => a.toLowerCase() === q || a === raw);
    const aliasHit = p.aliases.some(a => a.toLowerCase().includes(q) || a.includes(raw));
    if (p.en.toLowerCase().includes(q) || p.bn.includes(raw) || aliasHit) {
      const exact = p.en.toLowerCase() === q || p.bn === raw || (aliasExact && q !== "জিয়া" && q !== "zia");
      const starts = p.en.toLowerCase().startsWith(q) || p.bn.startsWith(raw);
      targets.push({ href: `#/person/${p.slug}`, title: nameOf(p),
        sub: `${t("peopleTitle")} · ${bnNum(p.years)}`, exact,
        score: exact ? 90 : starts ? 60 : aliasHit ? 50 : 40 });
    }
  });
  districtsData().forEach(d => {
    if (d.en.toLowerCase().includes(q) || d.bn.includes(raw))
      targets.push({ href: `#/district/${slugify(d.en)}`, title: `${nameOf(d)} ${t("districtWord")}`, sub: t("districtsTitle"),
        exact: d.en.toLowerCase() === q || d.bn === raw, score: 30 });
  });
  DIVISIONS.forEach(d => {
    if (d.en.toLowerCase().includes(q) || d.bn.includes(raw))
      targets.push({ href: `#/division/${slugify(d.en)}`, title: `${nameOf(d)} ${t("divisionWord")}`, sub: t("districtsTitle"),
        exact: d.en.toLowerCase() === q || d.bn === raw, score: 30 });
  });
  Object.keys(TOPICS).forEach(slug => {
    const topic = TOPICS[slug];
    if (topic[0].toLowerCase().includes(q) || topic[1].includes(raw) || slug.includes(q.replace(/\s+/g, "-")))
      targets.push({ href: `#/topic/${slug}`, title: topic[lang === "bn" ? 1 : 0], sub: t("topicWord"),
        exact: topic[0].toLowerCase() === q || topic[1] === raw, score: 30 });
  });
  NEWS.forEach(n => {
    const titleHit = n.titleEn.toLowerCase().includes(q) || n.titleBn.includes(raw);
    if (titleHit || n.bodyEn.toLowerCase().includes(q) || n.bodyBn.includes(raw))
      targets.push({ href: `#/news/${n.slug}`, title: newsTitle(n),
        sub: `${t("newsTitle")} · ${newsDate(n)}`,
        exact: n.titleEn.toLowerCase() === q || n.titleBn === raw, score: titleHit ? 35 : 20 });
  });
  Object.values(ITEM_KINDS).forEach(cfg => cfg.items.forEach(x => {
    const titleHit = x.titleEn.toLowerCase().includes(q) || x.titleBn.includes(raw);
    if (titleHit || x.bodyEn.toLowerCase().includes(q) || x.bodyBn.includes(raw))
      targets.push({ href: x.href, title: lang === "bn" ? x.titleBn : x.titleEn,
        sub: t(cfg.wordKey), exact: x.titleEn.toLowerCase() === q || x.titleBn === raw, score: titleHit ? 32 : 18 });
  }));
  (typeof upazilas !== "undefined" ? upazilas : []).forEach(u => {
    if (u.en.toLowerCase().includes(q) || u.bn.includes(raw))
      targets.push({ href: `#/district/${slugify(u.district)}`, title: `${nameOf(u)} ${t("upazilaWord")}`,
        sub: `${u.district} ${t("districtWord")}`, exact: u.en.toLowerCase() === q || u.bn === raw, score: 28 });
  });
  const seenHref = new Set();
  return targets.sort((a, b) => (b.exact - a.exact) || (b.score - a.score))
    .filter(x => !seenHref.has(x.href) && seenHref.add(x.href)).slice(0, 8);
}

/* Live suggestion dropdown under the search boxes: typing a partial
   name (e.g. "জিয়া") lists matching pages to tap. */
function attachSuggestions(input) {
  if (!input) return;
  const wrap = input.parentElement;
  wrap.classList.add("suggest-wrap");
  const box = document.createElement("div");
  box.className = "suggest-box"; box.hidden = true;
  wrap.appendChild(box);
  const hide = () => { box.hidden = true; };
  input.addEventListener("input", () => {
    const v = input.value.trim();
    if (v.length < 2) { hide(); return; }
    const targets = searchTargets(v);
    if (!targets.length) { hide(); return; }
    box.innerHTML = targets.map(x =>
      `<a class="suggest-item" href="${x.href}"><strong>${esc(x.title)}</strong><small>${esc(x.sub)}</small></a>`).join("");
    box.hidden = false;
  });
  box.addEventListener("click", hide);
  input.addEventListener("blur", () => setTimeout(hide, 200));
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) hide(); });
}
attachSuggestions($("heroSearchInput"));
attachSuggestions($("qaInput"));

/* ---------- Q&A ---------- */
function localSearch(query) {
  const q = query.toLowerCase();
  const results = [];
  const hit = text => text && q.split(/\s+/).some(w => w.length > 2 && text.toLowerCase().includes(w)) ||
    (text && text.toLowerCase().includes(q));
  FAQ.forEach(f => { if (hit(f[0]) || hit(f[1])) results.push(lang === "bn" ? f[3] : f[2]); });
  FACTS.forEach(f => { if (hit(f[0]) || hit(f[1])) results.push(`${lang === "bn" ? f[1] : f[0]}: ${lang === "bn" ? f[3] : f[2]}`); });
  PEOPLE.forEach(p => {
    if (q.includes(p.en.toLowerCase()) || query.includes(p.bn) ||
        p.en.toLowerCase().split(" ").some(w => w.length > 3 && q.includes(w)))
      results.push(`${nameOf(p)} (${bnNum(p.years)}): ${lang === "bn" ? p.bioBn : p.bioEn}`);
  });
  districtsData().forEach(d => {
    if (q.includes(d.en.toLowerCase()) || query.includes(d.bn)) {
      const div = divisionByEn(d.division);
      const ups = upazilas.filter(u => u.district === d.en);
      results.push(`${nameOf(d)} ${t("districtWord")} — ${div ? nameOf(div) : d.division} ${t("inDivision")}. ${t("upazilasIn")}: ${bnNum(ups.length)}${ups.length ? " (" + ups.map(nameOf).join(", ") + ")" : ""}`);
    }
  });
  DIVISIONS.forEach(d => {
    if (q.includes(d.en.toLowerCase()) || query.includes(d.bn)) {
      const dists = districtsData().filter(x => x.division === d.en);
      results.push(`${nameOf(d)} ${t("divisionWord")} — ${t("population")}: ${lang === "bn" ? d.popBn : d.popEn}. ${t("districtsIn")}: ${dists.map(nameOf).join(", ")}`);
    }
  });
  TOURISM.forEach(c => { if (hit(c[0]) || hit(c[1])) results.push(`${lang === "bn" ? c[1] : c[0]}: ${lang === "bn" ? c[5] : c[4]}`); });
  return [...new Set(results)].slice(0, 4);
}

async function aiAnswer(question) {
  const system = lang === "bn"
    ? "তুমি 'Our Bangladesh' ওয়েবসাইটের সহকারী। শুধু বাংলাদেশ সম্পর্কে প্রশ্নের উত্তর দাও, বাংলায়, সঠিক তথ্য দিয়ে, সংক্ষেপে। নিশ্চিত না হলে বলো যে নিশ্চিত নও। বাংলাদেশের বাইরের প্রশ্ন হলে ভদ্রভাবে বলো তুমি শুধু বাংলাদেশ সম্পর্কে উত্তর দাও।"
    : "You are the assistant of the 'Our Bangladesh' website. Answer only questions about Bangladesh, in English, accurately and briefly. If unsure, say so. For questions not about Bangladesh, politely say you only answer about Bangladesh.";
  const prompt = `${system}\n\nQuestion: ${question}`;
  for (const model of ["openai-fast", "openai"]) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      const res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}?model=${model}`, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) continue;
      const text = (await res.text()).trim();
      if (text) return text;
    } catch (_) { /* try next model */ }
  }
  return null;
}

let lastQuestion = "";
async function askQuestion(question) {
  const q = (question || "").trim();
  const box = $("qaResult"); if (!box) return;
  if (!q) { box.innerHTML = `<div class="answer-box"><p>${esc(t("askFirst"))}</p></div>`; return; }
  lastQuestion = q;
  const targets = searchTargets(q);
  if (targets.length && targets[0].exact) { location.hash = targets[0].href; return; }
  const local = localSearch(q);
  box.innerHTML =
    (targets.length
      ? `<div class="answer-box"><span class="src">${esc(t("searchPages"))}</span><div class="search-links">${targets.map(x =>
          `<a class="search-link" href="${x.href}"><strong>${esc(x.title)}</strong><small>${esc(x.sub)}</small></a>`).join("")}</div></div>`
      : "") +
    (local.length
      ? local.map(r => `<div class="answer-box"><span class="src">${esc(t("localAnswer"))}</span><p>${esc(r)}</p></div>`).join("")
      : `<div class="answer-box"><p>${esc(t("noLocal"))}</p></div>`) +
    `<div class="answer-box ai" id="aiBox"><span class="src">${esc(t("aiAnswer"))}</span><p>${esc(t("thinking"))}</p></div>`;
  const answer = await aiAnswer(q);
  const aiBox = $("aiBox");
  if (!aiBox) return;
  if (answer) {
    aiBox.innerHTML = `<span class="src">${esc(t("aiAnswer"))}</span><p>${esc(answer)}</p>`;
  } else {
    aiBox.innerHTML = `<span class="src">${esc(t("aiAnswer"))}</span><p>${esc(t("aiFail"))}</p>
      <button type="button" class="retry-btn" id="qaRetry">${esc(t("retry"))}</button>`;
    $("qaRetry").addEventListener("click", () => askQuestion(lastQuestion));
  }
}
function goAsk(q) {
  const targets = searchTargets(q);
  if (targets.length && targets[0].exact) { location.hash = targets[0].href; return; }
  if (location.hash !== "#/qa") location.hash = "#/qa"; else qaPage();
  setTimeout(() => { const inp = $("qaInput"); if (inp) inp.value = q; askQuestion(q); }, 60);
}
$("heroSearchForm").addEventListener("submit", e => {
  e.preventDefault();
  goAsk($("heroSearchInput").value);
});
document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
  goAsk(lang === "bn" ? chip.dataset.queryBn : chip.dataset.queryEn);
}));

/* ---------- Boot ---------- */
function renderAll() {
  renderTimeline(); renderFacts(); renderCulture(); renderTourism();
  renderDistrictCards();
  renderDistricts($("districtFilter") ? $("districtFilter").value : ""); renderPeople(); renderFaq(); renderMore();
  renderToday(); renderNews();
  if (map) renderMap();
}
applyLang();
route();
const initialQuery = new URLSearchParams(location.search).get("q");
if (initialQuery) goAsk(initialQuery);
loadGeoData();
loadToday();
