/* =====================================================================
   KNOWLEDGE & SKILL ACADEMY — SITE CONTENT
   This is the only file you need to edit to add videos or posts.
   ===================================================================== */

const SOCIAL = {
  facebook:  "https://www.facebook.com/KnowledgeandSkillAcademy",
  instagram: "https://www.instagram.com/know_skill/",
  youtube:   "https://youtube.com/@ksa-y2z6h",
  tiktok:    "https://www.tiktok.com/@know_skill",
  messenger: "https://m.me/KnowledgeandSkillAcademy",
  instaDM:   "https://ig.me/m/know_skill",
  email:     "mimtabu2@gmail.com"
};

/* Sub-channel: HSC Physics Easy Explainer (videos with channel: "hsc") */
const HSC_CHANNEL = {
  name:     "HSC Physics Easy Explainer",
  logo:     "assets/hsc-logo.jpg",
  youtube:  "https://www.youtube.com/@easy_explain_fun",
  facebook: "https://www.facebook.com/profile.php?id=61597671811314"
};

/* ---------------------------------------------------------------------
   VIDEOS
   To add a video: copy one { ... } block, put the thumbnail in
   assets/thumbs/, and paste the video's YouTube link in "url".
   If "url" is empty, the card opens your YouTube channel instead.
   shape: "reel" (tall 9:16)  or  "wide" (16:9)
   topic: "HSC Physics" | "History" | "Scientists" | "Science"
   --------------------------------------------------------------------- */
const VIDEOS = [
  { title: "Magnets & the Magnetic Field, Explained Simply", topic: "HSC Physics", channel: "hsc", tag: "HSC 4.1", thumb: "assets/thumbs/hsc-4-1.jpg", shape: "reel", url: "" },
  { title: "Oersted's Experiment, Explained Simply",         topic: "HSC Physics", channel: "hsc", tag: "HSC 4.2", thumb: "assets/thumbs/hsc-4-2.jpg", shape: "reel", url: "" },
  { title: "Magnetic Field Lines and Flux",                  topic: "HSC Physics", channel: "hsc", tag: "HSC 4.3", thumb: "assets/thumbs/hsc-4-3.jpg", shape: "reel", url: "" },
  { title: "They Tried to Kill a Nation's Mind: 14 December 1971", topic: "History", tag: "1971", thumb: "assets/thumbs/the-list-1971.jpg", shape: "reel", url: "" },
  { title: "The Hidden War of 1971: The Birangona Story",    topic: "History",     tag: "1971",    thumb: "assets/thumbs/birangona.jpg", shape: "wide", url: "" },
  { title: "He Fought WW2 for 29 Years After It Ended",      topic: "History",     tag: "Onoda",   thumb: "assets/thumbs/onoda.jpg", shape: "reel", url: "" },
  { title: "A $2 Million Prayer Book Was Hiding Archimedes", topic: "History",     tag: "Archimedes", thumb: "assets/thumbs/palimpsest.jpg", shape: "reel", url: "" },
  { title: "The 1,700-Year-Old Recipe That Beat Malaria",    topic: "Science",     tag: "Malaria", thumb: "assets/thumbs/fever.jpg", shape: "wide", url: "" },
  { title: "240,000 Chemicals Failed: Tu Youyou",            topic: "Scientists",  tag: "Nobel",   thumb: "assets/thumbs/tu-youyou.jpg", shape: "wide", url: "" },
  { title: "How a Neuron Fires, Explained Simply",           topic: "Science",     tag: "Biology", thumb: "assets/thumbs/neuron-fires.jpg", shape: "reel", url: "" },
  { title: "The Man Who Proved Your Eyes Don't Shoot Rays",  topic: "Scientists",  tag: "Ibn al-Haytham", thumb: "assets/thumbs/ibn-al-haytham.jpg", shape: "reel", url: "" },
  { title: "Egypt's Top Maths Teacher, 1,600 Years Ago, Was a Woman", topic: "Scientists", tag: "Hypatia", thumb: "assets/thumbs/hypatia.jpg", shape: "reel", url: "" },
  { title: "Archimedes and the Siege of Syracuse",           topic: "Scientists",  tag: "Archimedes", thumb: "assets/thumbs/archimedes-212.jpg", shape: "reel", url: "" },
  { title: "Archimedes: Eureka!",                            topic: "Scientists",  tag: "Archimedes", thumb: "assets/thumbs/archimedes-eureka.jpg", shape: "reel", url: "" },
  { title: "This Clock Is an Elephant (Built in 1206)",      topic: "Scientists",  tag: "Al-Jazari", thumb: "assets/thumbs/al-jazari.jpg", shape: "reel", url: "" },
  { title: "Einstein",                                       topic: "Scientists",  tag: "Einstein", thumb: "assets/thumbs/einstein.jpg", shape: "reel", url: "" },
  { title: "Rosalind Franklin: She Was Erased",              topic: "Scientists",  tag: "Women in STEM", thumb: "assets/thumbs/rosalind-franklin.jpg", shape: "reel", url: "" }
];

/* ---------------------------------------------------------------------
   ARTICLES (posts and carousels)
   To add one: make a folder assets/articles/<id>/ with slides named
   01.jpg, 02.jpg, ... and set "slides" to how many there are.
   lang: "bn" (Bangla) or "en" (English)
   --------------------------------------------------------------------- */
const ARTICLES = [
  {
    id: "marie-curie", title: "Marie Curie and Radioactivity", lang: "en", topic: "Women in STEM", slides: 10,
    intro: "In a leaky shed in Paris, Marie Curie measured invisible rays, followed them into a lump of black ore and found two new elements. Swipe to see how one careful measurement proved that atoms are not forever.",
    points: [
      "In 1896 Henri Becquerel found uranium gives off invisible rays that fog a photographic plate, even through black paper.",
      "In 1897 Marie Curie chose these rays for her doctorate and measured them with a sensitive electrometer built by Pierre and Jacques Curie.",
      "The strength of the rays depended only on the amount of uranium, so they came from inside the atom itself.",
      "Pitchblende ore was far more active than pure uranium: a new element had to be hiding inside.",
      "In 1898 Marie and Pierre announced polonium (July) and radium (December). She named the effect \"radioactivity\".",
      "Processing tonnes of ore in a poorly ventilated shed for more than three years gave about 0.1 g of pure radium chloride.",
      "Nobel Prize in Physics 1903 (with Pierre Curie and Henri Becquerel) and in Chemistry 1911. Still the only person with Nobels in two sciences.",
      "Her work led to nuclear physics, radiation treatment for cancer and dating ancient rocks.",
      "Her notebooks are still radioactive today."
    ],
    tags: "#MarieCurie #Radioactivity #WomenInScience #SheChangedScience #KSAcademy"
  },
  {
    id: "prafulla-chandra-ray", title: "আচার্য প্রফুল্লচন্দ্র রায়", lang: "bn", topic: "বাংলার বিজ্ঞানী", slides: 10,
    intro: "খুলনার রাড়ুলি গ্রামের ছেলে আচার্য প্রফুল্লচন্দ্র রায় একটি হলুদ স্ফটিক থেকে প্রমাণ করেছিলেন, \"অস্থির\" যৌগও স্থির হতে পারে। আর মাত্র ৭০০ টাকায় গড়ে তুলেছিলেন ওষুধের কারখানা। পুরো গল্পটি পড়তে swipe করুন।",
    points: [
      "১৮৬১ সালে খুলনার পাইকগাছার রাড়ুলি গ্রামে তাঁর জন্ম। এডিনবরা বিশ্ববিদ্যালয় থেকে রসায়নে ডিএসসি ডিগ্রি নিয়ে ফেরেন।",
      "কলকাতার প্রেসিডেন্সি কলেজে পড়াতেন, কিন্তু ভারতীয় হওয়ায় ইউরোপীয় সহকর্মীদের চেয়ে অনেক কম বেতন পেতেন।",
      "সে সময় ওষুধ ও রাসায়নিকের প্রায় সবই আসত বিদেশ থেকে। তিনি চাইতেন, বিজ্ঞান কাজে লাগুক দেশের মানুষের।",
      "১৮৯৫ সালে পারদ ও লঘু নাইট্রিক অ্যাসিড নিয়ে কাজ করার সময় তিনি পান মারকিউরাস নাইট্রাইট (Hg₂(NO₂)₂), একটি নতুন যৌগ।",
      "নাইট্রাইট সহজেই ভেঙে যায়। তাই একে স্থিতিশীল অবস্থায় তৈরি করা ছিল রসায়নে বড় খবর।",
      "১৮৯২ সালে মাত্র ৭০০ টাকা পুঁজিতে কলকাতায় শুরু করেন বেঙ্গল কেমিক্যাল ওয়ার্কস।",
      "১৯০১ সালে এটি হয় বেঙ্গল কেমিক্যাল অ্যান্ড ফার্মাসিউটিক্যাল ওয়ার্কস লিমিটেড। প্রতিষ্ঠানটি আজও চালু আছে।",
      "তাঁর ছাত্রদের মধ্যে ছিলেন মেঘনাদ সাহা, সত্যেন্দ্রনাথ বসু ও জ্ঞানচন্দ্র ঘোষের মতো বিজ্ঞানী।",
      "তিনি দেখিয়ে গেছেন, বিজ্ঞান আমদানির জিনিস নয়; এই মাটিতেই তা জন্মাতে পারে।"
    ],
    tags: "#প্রফুল্লচন্দ্ররায় #MindsOfBengal #বাংলারবিজ্ঞানী #KSAcademy"
  },
  { id: "sheba-prokashoni",   title: "৯৯ টাকায় ৫টি বই — সেবা প্রকাশনী", lang: "bn", topic: "বই", slides: 1, intro: "", points: [], tags: "" },
  { id: "jamal-nazrul-islam", title: "জামাল নজরুল ইসলাম",              lang: "bn", topic: "বাংলার বিজ্ঞানী", slides: 1, intro: "", points: [], tags: "" },
  { id: "meghnad-saha",       title: "মেঘনাদ সাহা — Darwin of Astronomy", lang: "bn", topic: "বাংলার বিজ্ঞানী", slides: 1, intro: "", points: [], tags: "" },
  { id: "begum-rokeya",       title: "বেগম রোকেয়া — The Torchbearer",  lang: "bn", topic: "Women in STEM", slides: 1, intro: "", points: [], tags: "" },
  { id: "dorothy-vaughan",    title: "Dorothy Vaughan",                  lang: "en", topic: "Women in STEM", slides: 1, intro: "", points: [], tags: "" },
  { id: "phubbing",           title: "\"Phubbing\"",                     lang: "en", topic: "Life Skills", slides: 1, intro: "", points: [], tags: "" }
];
