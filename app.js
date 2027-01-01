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
  ? `<img class="card-photo" src="${commonsImg(file, 800)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : "";

const PEOPLE = [
  { en: "Sheikh Mujibur Rahman", img: "Official_Portrait_of_Bangabandhu_Sheikh_Mujibur_Rahman.jpg", bn: "শেখ মুজিবুর রহমান", years: "1920–1975",
    bioEn: "Founding leader of Bangladesh and its first President, later Prime Minister. He led the movement for Bengali autonomy; his 7 March 1971 speech is a landmark of the independence struggle. He was killed with most of his family on 15 August 1975.",
    bioBn: "বাংলাদেশের প্রতিষ্ঠাতা নেতা, প্রথম রাষ্ট্রপতি ও পরে প্রধানমন্ত্রী। বাঙালির স্বায়ত্তশাসনের আন্দোলনে নেতৃত্ব দেন; ১৯৭১ সালের ৭ মার্চের ভাষণ স্বাধীনতা সংগ্রামের মাইলফলক। ১৯৭৫ সালের ১৫ আগস্ট পরিবারের বেশিরভাগ সদস্যসহ নিহত হন।" },
  { en: "Ziaur Rahman", img: "Bangladeshi_president_Ziaur_Rahman,_Bir_Uttom.jpg", bn: "জিয়াউর রহমান", years: "1936–1981",
    bioEn: "Army officer and sector commander in the 1971 Liberation War who proclaimed independence on behalf of Sheikh Mujibur Rahman. He later became President of Bangladesh (1977–1981) and founded the Bangladesh Nationalist Party (BNP).",
    bioBn: "মুক্তিযুদ্ধের সেক্টর কমান্ডার সেনা কর্মকর্তা; শেখ মুজিবুর রহমানের পক্ষে স্বাধীনতার ঘোষণা পাঠ করেন। পরে বাংলাদেশের রাষ্ট্রপতি (১৯৭৭–১৯৮১) হন এবং বিএনপি প্রতিষ্ঠা করেন।" },
  { en: "Khaleda Zia", img: "Khaleda Zia former Prime Minister of Bangladesh cropped.jpg", bn: "খালেদা জিয়া", years: "1945–",
    bioEn: "Former Prime Minister of Bangladesh (1991–1996 and 2001–2006) and chairperson of the Bangladesh Nationalist Party (BNP). She was the country's first woman Prime Minister.",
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
    bioBn: "'শেরে বাংলা' নামে পরিচিত রাষ্ট্রনায়ক। বাংলার প্রধানমন্ত্রী হিসেবে কৃষকের অধিকার ও অবৈতনিক প্রাথমিক শিক্ষার পক্ষে কাজ করেন; ১৯৪০ সালে লাহোর প্রস্তাব উত্থাপন করেন।" }
];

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

const I18N = {
  bn: { brandSub:"আমাদের বাংলাদেশ", navHome:"Home", navHistory:"History", navGeography:"Geography", navMap:"Map",
    navDistricts:"Districts", navCulture:"Culture", navTourism:"Tourism", navPeople:"Famous People", navQa:"Q&A",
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
    districtsTitle:"৬৪ জেলা", districtsLead:"বিভাগ অনুযায়ী সব জেলা। জেলায় চাপ দিলে ম্যাপে দেখা যাবে।",
    districtFilterLabel:"জেলা খুঁজুন", districtFilterPlaceholder:"জেলার নাম লিখুন...",
    cultureTitle:"সংস্কৃতি", cultureLead:"ভাষা, উৎসব, খাবার, পোশাক ও লোকসংস্কৃতি।",
    tourismTitle:"পর্যটন", tourismLead:"বাংলাদেশের বিখ্যাত দর্শনীয় স্থান।",
    peopleTitle:"বিখ্যাত মানুষ", peopleLead:"বাংলাদেশের বিখ্যাত ব্যক্তিদের সংক্ষিপ্ত জীবনী।",
    peopleFilterLabel:"বিখ্যাত মানুষ খুঁজুন", peopleFilterPlaceholder:"নাম লিখুন...",
    qaTitle:"প্রশ্নোত্তর", qaLead:"বাংলাদেশ সম্পর্কে যেকোনো প্রশ্ন করুন — উত্তর এখানেই পাবেন।",
    qaLabel:"আপনার প্রশ্ন", qaPlaceholder:"যেমন: বাংলাদেশের জাতীয় ফল কী?", qaBtn:"উত্তর খুঁজুন",
    faqTitle:"সাধারণ প্রশ্ন", footerText:"বাংলাদেশ সম্পর্কে জানার এক ঠিকানা — ourbangladesh.cv",
    footerCredit:"ম্যাপ: OpenStreetMap · সব ছবি রিয়েল, ট্রাস্টেড সোর্স Wikimedia Commons থেকে · বিভাগ/জেলা/উপজেলা তথ্য: উন্মুক্ত বাংলাদেশ ভূ-তথ্য",
    divisionsList:"৮টি বিভাগ", districtsList:"৬৪টি জেলা", upazilasList:"উপজেলা",
    population:"জনসংখ্যা (আনুমানিক, ২০২২ আদমশুমারি)", divisionWord:"বিভাগ", districtWord:"জেলা", upazilaWord:"উপজেলা",
    inDivision:"বিভাগে", inDistrict:"জেলায়", districtsIn:"এই বিভাগের জেলা", upazilasIn:"এই জেলার উপজেলা",
    mapLoading:"সব উপজেলার তথ্য লোড হচ্ছে...", mapLoaded:"সব বিভাগ, জেলা ও উপজেলা লোড হয়েছে।",
    mapOffline:"অফলাইন তথ্য দেখানো হচ্ছে; ইন্টারনেট থাকলে সব উপজেলা লোড হবে।",
    mapPick:"তালিকা থেকে একটি জায়গা বেছে নিন, অথবা ম্যাপে চিহ্নে চাপ দিন।",
    localAnswer:"এই ওয়েবসাইট থেকে", aiAnswer:"AI উত্তর", thinking:"উত্তর খোঁজা হচ্ছে...",
    aiFail:"AI উত্তর এখন পাওয়া যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।", retry:"আবার চেষ্টা করুন",
    noLocal:"এই প্রশ্নের সরাসরি উত্তর সাইটে নেই — AI উত্তর নিচে দেওয়া হলো।",
    notFound:"কিছু পাওয়া যায়নি।", askFirst:"আগে একটি প্রশ্ন লিখুন।"
  },
  en: { brandSub:"Our Bangladesh", navHome:"Home", navHistory:"History", navGeography:"Geography", navMap:"Map",
    navDistricts:"Districts", navCulture:"Culture", navTourism:"Tourism", navPeople:"Famous People", navQa:"Q&A",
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
    districtsTitle:"64 Districts", districtsLead:"All districts by division. Tap a district to see it on the map.",
    districtFilterLabel:"Search districts", districtFilterPlaceholder:"Type a district name...",
    cultureTitle:"Culture", cultureLead:"Language, festivals, food, clothing and folk culture.",
    tourismTitle:"Tourism", tourismLead:"Famous places to visit in Bangladesh.",
    peopleTitle:"Famous People", peopleLead:"Short biographies of famous people of Bangladesh.",
    peopleFilterLabel:"Search famous people", peopleFilterPlaceholder:"Type a name...",
    qaTitle:"Q&A", qaLead:"Ask any question about Bangladesh — find the answer here.",
    qaLabel:"Your question", qaPlaceholder:"e.g. What is the national fruit of Bangladesh?", qaBtn:"Find answer",
    faqTitle:"Common questions", footerText:"One address to know Bangladesh — ourbangladesh.cv",
    footerCredit:"Map: OpenStreetMap · All photos are real, from the trusted source Wikimedia Commons · Division/district/upazila data: open Bangladesh geo data",
    divisionsList:"8 divisions", districtsList:"64 districts", upazilasList:"Upazilas",
    population:"Population (approx., 2022 census)", divisionWord:"Division", districtWord:"District", upazilaWord:"Upazila",
    inDivision:"division", inDistrict:"district", districtsIn:"Districts in this division", upazilasIn:"Upazilas in this district",
    mapLoading:"Loading all upazila data...", mapLoaded:"All divisions, districts and upazilas loaded.",
    mapOffline:"Showing offline data; with internet, all upazilas will load.",
    mapPick:"Choose a place from the list, or tap a marker on the map.",
    localAnswer:"From this website", aiAnswer:"AI answer", thinking:"Searching for an answer...",
    aiFail:"The AI answer is not available right now. Check your internet and try again.", retry:"Try again",
    noLocal:"No direct answer on this site — the AI answer is below.",
    notFound:"Nothing found.", askFirst:"Please write a question first."
  }
};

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
/* Bangladesh revised calendar: 1 Boishakh = 14 April; first 5 months
   (Boishakh–Bhadro) 31 days, next 7 months (Ashwin–Chaitro) 30 days,
   Falgun gets one extra day (31) in a Gregorian leap year. */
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
  const lengths = [31,31,31,31,31,30,30,30,30,30, isLeapYear(by + 594) ? 31 : 30, 30];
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
  renderDateBar();
  renderAll();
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
  $("timeline").innerHTML = TIMELINE.map(row => {
    const year = lang === "bn" ? row[1] : row[0], title = lang === "bn" ? row[3] : row[2], body = lang === "bn" ? row[5] : row[4];
    const photo = row[6] ? `<img class="timeline-photo" src="${commonsImg(row[6], 900)}" alt="${esc(title)}" loading="lazy" onerror="this.remove()">` : "";
    return `<li><span class="year">${esc(year)}</span> — <strong>${esc(title)}</strong>${photo}<p>${esc(body)}</p></li>`;
  }).join("");
}
function renderFacts() {
  $("factGrid").innerHTML = FACTS.map(f =>
    `<div class="fact">${f[4] ? `<img class="fact-photo" src="${commonsImg(f[4], 640)}" alt="${esc(lang === "bn" ? f[1] : f[0])}" loading="lazy" onerror="this.remove()">` : ""}<strong>${esc(lang === "bn" ? f[1] : f[0])}</strong><span>${esc(lang === "bn" ? f[3] : f[2])}</span></div>`).join("");
}
function renderCulture() {
  $("cultureGrid").innerHTML = CULTURE.map(c =>
    `<article class="info-card">${cardPhoto(c[4], lang === "bn" ? c[1] : c[0])}<h3>${esc(lang === "bn" ? c[1] : c[0])}</h3><p>${esc(lang === "bn" ? c[3] : c[2])}</p></article>`).join("");
}
function renderTourism() {
  $("tourismGrid").innerHTML = TOURISM.map(c =>
    `<article class="info-card">${cardPhoto(c[6], lang === "bn" ? c[1] : c[0])}<span class="place">${esc(lang === "bn" ? c[3] : c[2])}</span><h3>${esc(lang === "bn" ? c[1] : c[0])}</h3><p>${esc(lang === "bn" ? c[5] : c[4])}</p></article>`).join("");
}
function renderDistricts(filter) {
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
    btn.addEventListener("click", () => { showOnMap("district", btn.dataset.district); document.getElementById("map").scrollIntoView({ behavior: "smooth" }); }));
}
function renderPeople(filter) {
  const q = (filter || "").trim().toLowerCase();
  const list = PEOPLE.filter(p => !q || p.en.toLowerCase().includes(q) || p.bn.includes(q));
  $("peopleGrid").innerHTML = list.map(p =>
    `<article class="person"><div class="avatar"><span aria-hidden="true">${esc((lang === "bn" ? p.bn : p.en).charAt(0))}</span>${p.img ? `<img src="${commonsImg(p.img, 400)}" alt="${esc(nameOf(p))}" loading="lazy" onerror="this.remove()">` : ""}</div>
     <h3>${esc(nameOf(p))}</h3><span class="years">${esc(bnNum(p.years))}</span>
     <p>${esc(lang === "bn" ? p.bioBn : p.bioEn)}</p></article>`).join("") || `<p>${esc(t("notFound"))}</p>`;
}
function renderFaq() {
  $("faqList").innerHTML = FAQ.map(f =>
    `<details><summary>${esc(lang === "bn" ? f[1] : f[0])}</summary><p>${esc(lang === "bn" ? f[3] : f[2])}</p></details>`).join("");
}
$("districtFilter").addEventListener("input", e => renderDistricts(e.target.value));
$("peopleFilter").addEventListener("input", e => renderPeople(e.target.value));

/* ---------- Map ---------- */
let map = null, markerLayer = null, mapLevel = "division";
function initMap() {
  if (typeof L === "undefined") { $("mapStatus").textContent = t("mapOffline"); return; }
  map = L.map("bdMap", { scrollWheelZoom: true }).setView([23.7, 90.4], 7);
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
  $("placeList").innerHTML = all.map(p => `<option value="${esc(p.label)}"></option>`).join("");
  $("mapSearch").dataset.places = JSON.stringify(all);
}
function selectPlace(level, item, fly) {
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
document.querySelectorAll(".map-tab").forEach(tab =>
  tab.addEventListener("click", () => setMapLevel(tab.dataset.level)));
$("mapSearch").addEventListener("change", e => {
  const value = e.target.value.trim();
  let places = [];
  try { places = JSON.parse(e.target.dataset.places || "[]"); } catch (_) { places = []; }
  const hit = places.find(p => p.label === value) ||
    places.find(p => p.label.toLowerCase().includes(value.toLowerCase()) && value.length > 1);
  if (hit) showOnMap(hit.level, hit.en);
});

/* Load full open geo data (all upazilas) when online */
async function loadGeoData() {
  $("mapStatus").textContent = t("mapLoading");
  try {
    const [divRes, distRes, upaRes] = await Promise.all([
      fetch(`${GEO_API}/divisions.json`), fetch(`${GEO_API}/districts.json`), fetch(`${GEO_API}/upazilas.json`)
    ]);
    if (!divRes.ok || !distRes.ok || !upaRes.ok) throw new Error("geo fetch failed");
    const [divs, dists, upas] = await Promise.all([divRes.json(), distRes.json(), upaRes.json()]);
    const divName = id => { const d = divs.find(x => x.id === id); return d ? d.name : ""; };
    const distName = id => { const d = dists.find(x => x.id === id); return d ? d.name : ""; };
    if (Array.isArray(dists) && dists.length === 64) {
      apiDistricts = dists.map(d => ({ en: d.name, bn: d.bn_name, division: divName(d.division_id), lat: d.lat, lon: d.lon }));
    }
    if (Array.isArray(upas) && upas.length > 400) {
      upazilas = upas.map(u => ({ en: u.name, bn: u.bn_name, district: distName(u.district_id), lat: u.lat, lon: u.lon }));
    }
    $("mapStatus").textContent = `${t("mapLoaded")} (${bnNum(upazilas.length)} ${t("tabUpazila")})`;
  } catch (_) {
    $("mapStatus").textContent = t("mapOffline");
  }
  $("statUpazilas").textContent = bnNum(upazilas.length >= 400 ? upazilas.length : 495);
  renderMap(); renderDistricts($("districtFilter").value);
}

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
  const box = $("qaResult");
  if (!q) { box.innerHTML = `<div class="answer-box"><p>${esc(t("askFirst"))}</p></div>`; return; }
  lastQuestion = q;
  const local = localSearch(q);
  box.innerHTML =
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
$("qaForm").addEventListener("submit", e => { e.preventDefault(); askQuestion($("qaInput").value); });
$("heroSearchForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("heroSearchInput").value;
  $("qaInput").value = q;
  document.getElementById("qa").scrollIntoView({ behavior: "smooth" });
  askQuestion(q);
});
document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
  const q = lang === "bn" ? chip.dataset.queryBn : chip.dataset.queryEn;
  $("qaInput").value = q;
  document.getElementById("qa").scrollIntoView({ behavior: "smooth" });
  askQuestion(q);
}));

/* ---------- Boot ---------- */
function renderAll() {
  renderTimeline(); renderFacts(); renderCulture(); renderTourism();
  renderDistricts($("districtFilter").value); renderPeople($("peopleFilter").value); renderFaq();
  if (map) renderMap();
}
applyLang();
initMap();
loadGeoData();
