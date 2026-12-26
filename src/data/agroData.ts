import {
  CropId,
  DemoCase,
  FieldAdvisoryData,
  GrowthStageId,
  Language,
  ProvinceId,
  RegionalOutbreakWatchItem,
  ScanRecord,
  SeasonalRiskItem,
  SoilTypeId,
} from "../types";

export const DEMO_IMAGES = {
  wheatYellowRust: "/src/assets/images/wheat_yellow_rust_1798287856822.jpg",
  tomatoEarlyBlight: "/src/assets/images/tomato_early_blight_1798287857071.jpg",
  cottonWhitefly: "/src/assets/images/cotton_whitefly_stress_1798287855385.jpg",
} as const;

export const PROVINCES: {
  id: ProvinceId;
  label: Record<Language, string>;
  shortLabel: Record<Language, string>;
  districts: string[];
}[] = [
  {
    id: "Punjab",
    label: { en: "Punjab", roman_ur: "Punjab", ur: "پنجاب" },
    shortLabel: { en: "Punjab", roman_ur: "Punjab", ur: "پنجاب" },
    districts: ["Faisalabad", "Multan", "Bahawalpur", "Sahiwal", "Gujranwala", "Sargodha"],
  },
  {
    id: "KP",
    label: { en: "Khyber Pakhtunkhwa (KP)", roman_ur: "Khyber Pakhtunkhwa (KP)", ur: "خیبر پختونخوا (KP)" },
    shortLabel: { en: "KP", roman_ur: "KP", ur: "خیبر پختونخوا" },
    districts: ["Swat", "Mardan", "Peshawar", "Charsadda", "D.I. Khan", "Mansehra"],
  },
  {
    id: "Sindh",
    label: { en: "Sindh", roman_ur: "Sindh", ur: "سندھ" },
    shortLabel: { en: "Sindh", roman_ur: "Sindh", ur: "سندھ" },
    districts: ["Mirpurkhas", "Hyderabad", "Sukkur", "Larkana", "Shaheed Benazirabad", "Thatta"],
  },
  {
    id: "Balochistan",
    label: { en: "Balochistan", roman_ur: "Balochistan", ur: "بلوچستان" },
    shortLabel: { en: "Balochistan", roman_ur: "Balochistan", ur: "بلوچستان" },
    districts: ["Quetta", "Nasirabad", "Jaffarabad", "Lasbela", "Ziarat", "Loralai"],
  },
  {
    id: "GB_AJK",
    label: { en: "Gilgit-Baltistan / AJK", roman_ur: "Gilgit-Baltistan / AJK", ur: "گلگت بلتستان / آزاد کشمیر" },
    shortLabel: { en: "GB / AJK", roman_ur: "GB / AJK", ur: "گلگت / کشمیر" },
    districts: ["Gilgit", "Skardu", "Hunza", "Muzaffarabad", "Mirpur", "Bagh"],
  },
];

export const CROPS: { id: CropId; label: Record<Language, string> }[] = [
  { id: "Wheat", label: { en: "Wheat (Gandum)", roman_ur: "Gandum (Wheat)", ur: "گندم" } },
  { id: "Rice", label: { en: "Rice (Chawal)", roman_ur: "Chawal (Rice)", ur: "چاول" } },
  { id: "Cotton", label: { en: "Cotton (Kapas)", roman_ur: "Kapas (Cotton)", ur: "کپاس" } },
  { id: "Sugarcane", label: { en: "Sugarcane (Ganna)", roman_ur: "Ganna (Sugarcane)", ur: "گنا" } },
  { id: "Maize", label: { en: "Maize (Makai)", roman_ur: "Makai (Maize)", ur: "مکئی" } },
  { id: "Tomato", label: { en: "Tomato (Tamatar)", roman_ur: "Tamatar (Tomato)", ur: "ٹماٹر" } },
  { id: "Potato", label: { en: "Potato (Aloo)", roman_ur: "Aloo (Potato)", ur: "آلو" } },
  { id: "Mango", label: { en: "Mango (Aam)", roman_ur: "Aam (Mango)", ur: "آم" } },
  { id: "Kinnow", label: { en: "Kinnow (Citrus)", roman_ur: "Kinnow (Malta)", ur: "کنو (مالٹا)" } },
  { id: "Other", label: { en: "Other Crop", roman_ur: "Deegar Fasal", ur: "دیگر فصل" } },
];

export const GROWTH_STAGES: { id: GrowthStageId; label: Record<Language, string> }[] = [
  { id: "Seedling", label: { en: "Seedling", roman_ur: "Poda / Seedling", ur: "پودا (ابتدائی مرحلہ)" } },
  { id: "Vegetative", label: { en: "Vegetative", roman_ur: "Badhotri (Vegetative)", ur: "بڑھوتری کا مرحلہ" } },
  { id: "Flowering", label: { en: "Flowering", roman_ur: "Phool Aana (Flowering)", ur: "پھول آنے کا مرحلہ" } },
  {
    id: "Fruiting",
    label: {
      en: "Fruiting / Grain Fill",
      roman_ur: "Phal / Dana Bharna",
      ur: "پھل / دانہ بننے کا مرحلہ",
    },
  },
  { id: "Harvest", label: { en: "Harvest / Maturity", roman_ur: "Katai / Pakai", ur: "کٹائی / پکائی کا مرحلہ" } },
];

export const SOIL_TYPES: { id: SoilTypeId; label: Record<Language, string> }[] = [
  { id: "Loamy", label: { en: "Loamy (Maira)", roman_ur: "Maira Zameen (Loamy)", ur: "میرا زمین" } },
  { id: "Sandy", label: { en: "Sandy (Retli)", roman_ur: "Retli Zameen (Sandy)", ur: "ریتلی زمین" } },
  { id: "Clay", label: { en: "Clay (Chikni)", roman_ur: "Chikni Zameen (Clay)", ur: "چکنی زمین" } },
  { id: "Unknown", label: { en: "Unknown / Mixed", roman_ur: "Maloom Nahi / Mili Juli", ur: "نامعلوم / ملی جلی" } },
];

export const DEMO_CASES: DemoCase[] = [
  {
    id: "demo-wheat-rust",
    label: {
      en: "Wheat Yellow Rust (Punjab)",
      roman_ur: "Gandum Peela Kungi (Punjab)",
      ur: "گندم کا پیلا کنگی (پنجاب)",
    },
    province: "Punjab",
    district: "Faisalabad",
    crop: "Wheat",
    growthStage: "Flowering",
    symptoms: {
      en: "Bright yellow-orange powdery stripes running along upper leaf blades after cool foggy mornings; yellow dust rubs off onto fingers when touched.",
      roman_ur: "Subah ki dhund aur thandak ke baad gandum ke patton par peele-narangi rang ki seedhi lakirein aur powder ban gaya hai jo ungliyon par lag jata hai.",
      ur: "صبح کی دھند اور ٹھنڈک کے بعد گندم کے پتوں پر پیلے نارنجی رنگ کی لمبی دھاریاں اور پاؤڈر نما دانے بن گئے ہیں جو ہاتھ لگانے پر انگلیوں پر لگ جاتے ہیں۔",
    },
    imageUrl: DEMO_IMAGES.wheatYellowRust,
    imageFileName: "wheat_yellow_rust_faisalabad.jpg",
    imageFileSize: "412 KB",
  },
  {
    id: "demo-tomato-blight",
    label: {
      en: "Tomato Early Blight (KP)",
      roman_ur: "Tamatar Early Blight (KP)",
      ur: "ٹماٹر ارلی بلائٹ (خیبر پختونخوا)",
    },
    province: "KP",
    district: "Swat",
    crop: "Tomato",
    growthStage: "Fruiting",
    symptoms: {
      en: "Dark brown circular lesions with distinct concentric target rings and yellow halos starting on older lower leaves during humid overcast weather.",
      roman_ur: "Nami wale mausam mein tamatar ke nichle purane patton par gehre bhoore gol dhabbe aur andar chakkar numa nishan ban rahe hain jinke gird peela ghera hai.",
      ur: "نمی والے موسم میں ٹماٹر کے نچلے پرانے پتوں پر گہرے بھورے گول دھبے بن رہے ہیں جن کے اندر دائروں جیسے نشانات اور گرد پیلا ہالہ ہے۔",
    },
    imageUrl: DEMO_IMAGES.tomatoEarlyBlight,
    imageFileName: "tomato_early_blight_swat.jpg",
    imageFileSize: "388 KB",
  },
  {
    id: "demo-cotton-whitefly",
    label: {
      en: "Cotton Whitefly Stress (Sindh)",
      roman_ur: "Kapas Safed Makhi (Sindh)",
      ur: "کپاس سفید مکھی کا حملہ (سندھ)",
    },
    province: "Sindh",
    district: "Mirpurkhas",
    crop: "Cotton",
    growthStage: "Vegetative",
    symptoms: {
      en: "Clusters of tiny white winged insects on leaf undersides, sticky honeydew glaze with black sooty specks, leaf yellowing, and slight upward curling in warm dry heat.",
      roman_ur: "Garm mausam mein kapas ke patton ke neeche safed makhi ke jhund hain, patton par chipchipa madah, kaale dhabbe aur peelapan aa raha hai.",
      ur: "گرم موسم میں کپاس کے پتوں کے نیچے سفید مکھی کے جھنڈ، چپچپا مادہ، سیاہ پھپھوندی کے دھبے اور پتوں کا پیلا پن نظر آ رہا ہے۔",
    },
    imageUrl: DEMO_IMAGES.cottonWhitefly,
    imageFileName: "cotton_whitefly_mirpurkhas.jpg",
    imageFileSize: "435 KB",
  },
];

export const SEASONAL_RISK_DATA: SeasonalRiskItem[] = [
  {
    cropId: "Wheat",
    threatName: {
      en: "Yellow (Stripe) Rust & Aphid Outbreak",
      roman_ur: "Peela Kungi (Yellow Rust) aur Tela",
      ur: "پیلا کنگی (یلو رسٹ) اور سست تیلا",
    },
    riskLevel: 84,
    severity: "High",
    peakWindow: { en: "Feb – Mar", roman_ur: "Feb – Mar", ur: "فروری – مارچ" },
    provinces: ["Punjab", "KP", "GB_AJK"],
    summary: {
      en: "Cool mornings (10–18°C) with persistent dew accelerate Puccinia striiformis spread across susceptible wheat varieties.",
      roman_ur: "Subah ki thandak aur shabnam mein peela kungi tezi se phailta hai.",
      ur: "صبح کی ٹھنڈک اور شبنم میں پیلا کنگی حساس اقسام میں تیزی سے پھیلتا ہے۔",
    },
  },
  {
    cropId: "Cotton",
    threatName: {
      en: "Whitefly (CLCuV Vector) & Pink Bollworm",
      roman_ur: "Safed Makhi aur Gulabi Sundi",
      ur: "سفید مکھی اور گلابی سنڈی",
    },
    riskLevel: 76,
    severity: "High",
    peakWindow: { en: "Jul – Oct", roman_ur: "Jul – Oct", ur: "جولائی – اکتوبر" },
    provinces: ["Sindh", "Punjab", "Balochistan"],
    summary: {
      en: "High humidity following monsoon spells spikes whitefly colonies and secondary sooty mold in southern belts.",
      roman_ur: "Monsoon ki nami ke baad safed makhi aur kaali phaphundi ka khatra barh jata hai.",
      ur: "مون سون کی نمی کے بعد جنوبی علاقوں میں سفید مکھی اور کالی پھپھوندی بڑھ جاتی ہے۔",
    },
  },
  {
    cropId: "Rice",
    threatName: {
      en: "Bacterial Leaf Blight & Stem Borer",
      roman_ur: "Patton Ka Jhulsaao (BLB) aur Tana Ki Sundi",
      ur: "پتوں کا جھلساؤ اور تنے کی سنڈی",
    },
    riskLevel: 62,
    severity: "Medium",
    peakWindow: { en: "Aug – Sep", roman_ur: "Aug – Sep", ur: "اگست – ستمبر" },
    provinces: ["Punjab", "Sindh", "Balochistan"],
    summary: {
      en: "Excessive nitrogen top-dressing combined with stagnant water encourages bacterial blight in Basmati and IRRI tracts.",
      roman_ur: "Ziyada urea aur kharay pani ki wajah se Basmati aur IRRI mein jhulsaao barhta hai.",
      ur: "زیادہ یوریا اور کھڑے پانی سے باسمتی اور اری دھان میں جھلساؤ بڑھتا ہے۔",
    },
  },
  {
    cropId: "Tomato",
    threatName: {
      en: "Early & Late Blight (Alternaria / Phytophthora)",
      roman_ur: "Early aur Late Blight (Jhulsaao)",
      ur: "ارلی اور لیٹ بلائٹ (پتوں کا جھلساؤ)",
    },
    riskLevel: 68,
    severity: "Medium",
    peakWindow: { en: "Mar – May", roman_ur: "Mar – May", ur: "مارچ – مئی" },
    provinces: ["KP", "Punjab", "Balochistan", "GB_AJK"],
    summary: {
      en: "Overhead watering and valley fog in Swat, Mardan, and tunnel farms trigger rapid concentric leaf spotting.",
      roman_ur: "Swat aur tunnel farms mein nami se patton par gol bhoore dhabbe tezi se phailte hain.",
      ur: "سوات اور ٹنل فارمز میں نمی اور دھند سے پتوں پر بھورے دھبے تیزی سے پھیلتے ہیں۔",
    },
  },
  {
    cropId: "Potato",
    threatName: {
      en: "Late Blight & Winter Frost Injury",
      roman_ur: "Aloo Ka Jhulsaao aur Kora (Frost)",
      ur: "آلو کا جھلساؤ اور کورا کا نقصان",
    },
    riskLevel: 54,
    severity: "Medium",
    peakWindow: { en: "Dec – Feb", roman_ur: "Dec – Feb", ur: "دسمبر – فروری" },
    provinces: ["Punjab", "KP", "GB_AJK"],
    summary: {
      en: "Dense fog in Okara, Sahiwal, and Kasur requires protective fungicidal scheduling and light evening irrigation against frost.",
      roman_ur: "Okara aur Sahiwal mein dhund aur koray se bachao ke liye shaam ki halki aabpashi zaroori hai.",
      ur: "اوکاڑہ اور ساہیوال میں دھند اور کورے سے بچاؤ کے لیے ہلکی آبپاشی ضروری ہے۔",
    },
  },
];

export const INITIAL_DEMO_HISTORY: ScanRecord[] = [
  {
    id: "demo-rec-1",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    province: "Punjab",
    district: "Faisalabad",
    crop: "Wheat",
    growthStage: "Flowering",
    symptoms:
      "Bright yellow-orange powdery stripes along upper leaf blades following three foggy mornings.",
    imagePreview: DEMO_IMAGES.wheatYellowRust,
    isDemo: true,
    diagnosis: {
      diseaseName: "Wheat Yellow (Stripe) Rust",
      scientificName: "Puccinia striiformis f. sp. tritici",
      confidenceScore: 94,
      severity: "High",
      executiveSummary:
        "Active stripe rust pustules are clearly aligned along the leaf veins at flowering stage. Immediate containment is critical to protect flag leaf photosynthesis and prevent 20–40% grain shriveling.",
      likelyCause:
        "Airborne urediniospores thrive in central Punjab's cool 10–18°C morning temperatures paired with heavy overnight dew and dense nitrogen-rich canopy.",
      organicSteps: [
        "Scout neighboring plots immediately and mark hotspots to avoid carrying spores on clothing or tools into healthy blocks.",
        "Avoid additional urea top-dressing right now, as lush succulent leaf growth accelerates rust sporulation.",
        "Apply a preventive foliar spray of diluted sour buttermilk/lassi (1 liter fermented buttermilk in 15 liters water) or potassium silicate on border strips during early onset.",
        "For next Rabi sowing, replace susceptible cultivars with rust-resistant PARC/AARI varieties such as Akbar-2019, Dilkash-2020, or Subhani-2021.",
      ],
      chemicalControl: {
        isNeeded: true,
        recommendationSummary:
          "Because infection is active on upper foliage during flowering, targeted triazole/strobilurin fungicide intervention is advised to preserve grain fill.",
        steps: [
          "Apply Propiconazole 25% EC (approx. 200 ml per acre in 100–120 L water) OR Tebuconazole + Trifloxystrobin as advised by your local Agriculture Extension officer.",
          "Spray during calm morning hours after dew dries, ensuring uniform coverage of the flag leaf using a flat-fan nozzle.",
          "Inspect field again after 10–14 days; avoid repeating the exact same active group if a second protective spray is required.",
        ],
        ppeAndSafetyNote:
          "Wear nitrile gloves, long sleeves, goggles, and a breathable mask during mixing and spraying. Never spray against wind, keep livestock away from treated borders, and observe the label pre-harvest interval (typically 28–35 days).",
      },
      weatherAndPrevention: [
        "Schedule irrigation in the morning rather than late evening so canopy humidity drops before nightfall.",
        "Monitor Punjab Meteorological Department alerts for extended cloudy spells between February and mid-March.",
        "Maintain balanced potash (SOP) nutrition to strengthen leaf cuticle resistance against spore entry.",
        "Eliminate volunteer wheat plants along water channels (khalas) after harvest to break the green bridge.",
      ],
      estimatedRecoveryWindow: "10–14 days to arrest spread with prompt treatment",
    },
  },
  {
    id: "demo-rec-2",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    province: "KP",
    district: "Swat",
    crop: "Tomato",
    growthStage: "Fruiting",
    symptoms:
      "Isolated dark brown target-ring spots observed on two lower leaves near soil splash zone; upper canopy remains vigorous.",
    imagePreview: DEMO_IMAGES.tomatoEarlyBlight,
    isDemo: true,
    diagnosis: {
      diseaseName: "Early Blight (Localized Onset)",
      scientificName: "Alternaria solani",
      confidenceScore: 89,
      severity: "Low",
      executiveSummary:
        "Early-stage concentric target lesions are confined to older lower leaves with minimal canopy loss (<5%). Prompt sanitation and organic protectants can halt progression before fruit development is impacted.",
      likelyCause:
        "Soil-borne fungal spores splash onto lower leaves during furrow irrigation or light valley rainfall in Swat's mild humid microclimate.",
      organicSteps: [
        "Prune off the affected lower leaves up to 20–25 cm from soil level using clean shears and burn or bury removed foliage away from the plot.",
        "Apply dry wheat straw or organic mulch along the bed ridges to prevent soil splash onto healthy lower stems.",
        "Spray neem oil emulsion (30 ml cold-pressed neem oil + 5 ml mild liquid soap in 10 L water) in the late afternoon every 7 days.",
        "Improve airflow between staked plants by removing excess suckers so foliage dries rapidly after morning dew.",
      ],
      chemicalControl: {
        isNeeded: false,
        recommendationSummary:
          "Immediate synthetic spraying is not required while infection remains localized. Escalate only if new spots appear on mid-canopy leaves after rainy weather.",
        steps: [
          "If lesions spread upward, apply a protective Copper Oxychloride 50% WP or Mancozeb spray at label-recommended rates.",
          "Rotate to Azoxystrobin only under severe wet-weather pressure confirmed by an agronomist.",
        ],
        ppeAndSafetyNote:
          "Always wear protective gloves and face mask if applying copper or synthetic fungicides. Respect the 5–7 day pre-harvest waiting period before picking fresh tomatoes.",
      },
      weatherAndPrevention: [
        "Switch strictly to furrow/root-zone irrigation in the morning; never wet tomato foliage overhead.",
        "Avoid entering the plot while leaves are wet from Swat valley fog to prevent mechanical spore transfer.",
        "Rotate solanaceous crops (tomato, potato, chili) out of the same bed for at least 2 seasons.",
        "Ensure adequate potassium and calcium nutrition to keep older foliage resilient during fruit bulking.",
      ],
      estimatedRecoveryWindow: "5–10 days with pruning and preventive care",
    },
  },
];

export const REGIONAL_FIELD_ADVISORIES: Record<ProvinceId, FieldAdvisoryData> = {
  Punjab: {
    province: "Punjab",
    sprayStatus: "caution",
    tempRange: "7°C – 19°C",
    humidityPct: "78% RH",
    sprayWindow: {
      en: "11:00 AM – 3:30 PM (after fog clears)",
      roman_ur: "Subah 11:00 – Dopehar 3:30 (dhund khatam hone par)",
      ur: "صبح ۱۱ بجے تا سہ پہر ۳:۳۰ (دھند چھٹنے کے بعد)",
    },
    sprayNote: {
      en: "Morning dew & valley fog delay drying; wait for dry foliage before spraying fungicides.",
      roman_ur: "Subah shabnam aur dhund ki wajah se patte geelay hain; dhoop nikalne par spray karein.",
      ur: "صبح شبنم اور دھند کی وجہ سے پتے گیلے ہیں؛ دھوپ نکلنے اور پتے خشک ہونے پر اسپرے کریں۔",
    },
    irrigationTip: {
      en: "Apply light irrigation in late afternoon on potato & vegetable beds if frost is forecast; avoid over-watering wheat.",
      roman_ur: "Kora parnay ke imkaan par aloo aur sabziyon ko shaam mein halka pani lagayein; gandum mein pani khara na hone dein.",
      ur: "کورے کے امکان پر آلو اور سبزیوں کو شام میں ہلکی آبپاشی کریں؛ گندم میں زیادہ پانی نہ کھڑا ہونے دیں۔",
    },
    humidityFrostWatch: {
      en: "High morning humidity in central plains raises Yellow Rust & Late Blight watch; light ground frost possible near dawn.",
      roman_ur: "Wasti Punjab mein subah nami ziyada hai — peela kungi aur kora (frost) par nazar rakhein.",
      ur: "وسطی پنجاب میں صبح کی زیادہ نمی سے پیلا کنگی اور ہلکے کورے کا امکان ہے؛ فصل کی نگرانی جاری رکھیں۔",
    },
  },
  KP: {
    province: "KP",
    sprayStatus: "caution",
    tempRange: "4°C – 16°C",
    humidityPct: "74% RH",
    sprayWindow: {
      en: "11:30 AM – 3:00 PM (calm midday)",
      roman_ur: "11:30 AM – 3:00 PM (pursukoon dopehar)",
      ur: "صبح ۱۱:۳۰ تا سہ پہر ۳ بجے (پرسکون دوپہر)",
    },
    sprayNote: {
      en: "Cool valley breeze and cold dew slow absorption; add sticker-spreader when spraying orchards or vegetables.",
      roman_ur: "Thandi hawa aur shabnam ke baais dopehar ko spray karein aur sticker milana mufeed hoga.",
      ur: "وادی کی ٹھنڈی ہوا اور شبنم کے باعث دوپہر کو اسپرے کریں؛ سبزیوں میں اسٹیکر ملانا مفید ہے۔",
    },
    irrigationTip: {
      en: "Use furrow irrigation before noon in Mardan, Swat, and Peshawar valleys so root zones warm before chilly nights.",
      roman_ur: "Swat aur Mardan mein dopehar se pehle khelion mein pani dein taa ke raat ki thandak se pehle nami balanced ho.",
      ur: "سوات اور مردان میں دوپہر سے پہلے کھیلیوں میں پانی دیں تاکہ رات کی ٹھنڈک سے قبل جڑیں محفوظ رہیں۔",
    },
    humidityFrostWatch: {
      en: "Frost watch for northern valleys & tunnel tomatoes; keep low-tunnel polythene sheets closed after 4:30 PM.",
      roman_ur: "Shumali wadiyon mein koray ka khatra — tunnel ki sheet shaam 4:30 ke baad band rakhein.",
      ur: "شمالی وادیوں اور ٹنل ٹماٹر کے لیے کورے کا انتباہ؛ شام ساڑھے چار بجے کے بعد ٹنل بند رکھیں۔",
    },
  },
  Sindh: {
    province: "Sindh",
    sprayStatus: "favorable",
    tempRange: "13°C – 26°C",
    humidityPct: "52% RH",
    sprayWindow: {
      en: "8:30 AM – 11:30 AM & 3:30 PM – 5:15 PM",
      roman_ur: "Subah 8:30 – 11:30 aur Shaam 3:30 – 5:15",
      ur: "صبح ۸:۳۰ تا ۱۱:۳۰ اور سہ پہر ۳:۳۰ تا ۵:۱۵",
    },
    sprayNote: {
      en: "Clear skies and low midday wind make conditions favorable for uniform foliar spraying.",
      roman_ur: "Saaf mausam aur halki hawa spray ke liye bilkul munasib hai.",
      ur: "صاف آسمان اور معتدل ہوا یکساں فولئیر اسپرے کے لیے نہایت موزوں ہے۔",
    },
    irrigationTip: {
      en: "Maintain steady 12–15 day irrigation intervals for Rabi wheat and oilseeds; avoid afternoon evaporation losses.",
      roman_ur: "Gandum aur sarson mein 12–15 din ke waqfay se subah ya shaam ko aabpashi karein.",
      ur: "ربیع گندم اور سرسوں میں ۱۲ تا ۱۵ دن کے وقفے سے صبح یا شام کے وقت آبپاشی کریں۔",
    },
    humidityFrostWatch: {
      en: "No frost risk; monitor coastal & lower Sindh plots for mild aphid buildup during warm afternoons.",
      roman_ur: "Koray ka khatra nahi; garm dopehar mein tela (aphid) ki nigrani jari rakhein.",
      ur: "کورے کا خطرہ نہیں؛ گرم دوپہروں میں زیریں سندھ کی فصلوں میں سست تیلے کی نگرانی کریں۔",
    },
  },
  Balochistan: {
    province: "Balochistan",
    sprayStatus: "favorable",
    tempRange: "2°C – 17°C",
    humidityPct: "38% RH",
    sprayWindow: {
      en: "10:30 AM – 2:30 PM (low wind lull)",
      roman_ur: "Subah 10:30 – Dopehar 2:30 (hawa kam hone par)",
      ur: "صبح ۱۰:۳۰ تا دوپہر ۲:۳۰ (کم ہوا کے دوران)",
    },
    sprayNote: {
      en: "Dry air allows rapid drying; pause immediately if afternoon highland gusts exceed 15 km/h.",
      roman_ur: "Khushk mausam munasib hai; tez pahari hawa chalne par spray foran rok dein.",
      ur: "خشک موسم موزوں ہے؛ اگر دوپہر کو تیز پہاڑی ہوا چلے تو اسپرے فوراً روک دیں۔",
    },
    irrigationTip: {
      en: "Conserve tubewell/karez moisture with ridge mulching; irrigate highland orchards during warm midday hours.",
      roman_ur: "Pani ki bachat ke liye mulching karein aur baghaat ko dopehar ke waqt pani dein.",
      ur: "پانی کی بچت کے لیے ملچنگ کریں اور بالائی علاقوں کے باغات کو دوپہر کے گرم اوقات میں پانی دیں۔",
    },
    humidityFrostWatch: {
      en: "Dry cold nights in Quetta & Ziarat uplands carry sub-zero frost risk; protect young saplings and nurseries.",
      roman_ur: "Quetta aur Ziarat mein raat ko shadeed sardi aur kora par sakta hai — naye podon ko dhank kar rakhein.",
      ur: "کوئٹہ اور زیارت کے بالائی علاقوں میں رات کو شدید سردی اور کورے کا خطرہ ہے؛ نرسری اور چھوٹے پودوں کی حفاظت کریں۔",
    },
  },
  GB_AJK: {
    province: "GB_AJK",
    sprayStatus: "caution",
    tempRange: "-1°C – 11°C",
    humidityPct: "64% RH",
    sprayWindow: {
      en: "12:00 PM – 2:30 PM (sunny window only)",
      roman_ur: "Dopehar 12:00 – 2:30 (sirf dhoop ke waqt)",
      ur: "دوپہر ۱۲ تا ۲:۳۰ (صرف دھوپ کے اوقات میں)",
    },
    sprayNote: {
      en: "Near-freezing mornings restrict liquid sprays; prioritize dormant orchard pruning & winter sanitation.",
      roman_ur: "Shadeed thandak mein spray se guraiz karein; darakhton ki shakh-tarashi aur safai par tawajjo dein.",
      ur: "شدید سردی کے باعث مائع اسپرے سے گریز کریں؛ باغات کی شاخ تراشی اور صفائی کو ترجیح دیں۔",
    },
    irrigationTip: {
      en: "Minimal winter irrigation required; ensure snowmelt and terrace drainage channels stay clear of ice.",
      roman_ur: "Sardiyon mein kam pani darkaar hai; khet ki naaliyon ko khula rakhein taa ke pani na jame.",
      ur: "سردیوں میں کم آبپاشی درکار ہے؛ نکاسی آب کی نالیوں کو کھلا رکھیں تاکہ برف یا پانی نہ جمے۔",
    },
    humidityFrostWatch: {
      en: "Active freeze & frost alert across high valleys; mulch root collars of apricot, apple, and cherry orchards.",
      roman_ur: "Oonchi wadiyon mein sakht koray ka alert — khubani aur saib ke tanon ke gird mulch lagayein.",
      ur: "بالائی وادیوں میں سخت کورے اور یخ بستگی کا الرٹ؛ خوبانی، سیب اور چیری کے پودوں کی جڑوں پر ملچنگ کریں۔",
    },
  },
};

export const REGIONAL_OUTBREAK_WATCH: RegionalOutbreakWatchItem[] = [
  {
    province: "Punjab",
    topCrop: "Wheat",
    primaryThreat: {
      en: "Yellow (Stripe) Rust & Fog Blight",
      roman_ur: "Peela Kungi aur Dhund Ka Jhulsaao",
      ur: "پیلا کنگی اور دھند کا جھلساؤ",
    },
    secondaryNote: {
      en: "High dew in central plains raises wheat rust & potato frost alerts.",
      roman_ur: "Wasti Punjab mein shabnam se gandum aur aloo par nigrani zaroori.",
      ur: "وسطی پنجاب میں شبنم اور دھند سے گندم اور آلو پر کڑی نگرانی ضروری ہے۔",
    },
    riskLevel: 84,
    severity: "High",
    hotspotDistricts: "Faisalabad · Sahiwal · Okara",
  },
  {
    province: "KP",
    topCrop: "Tomato",
    primaryThreat: {
      en: "Valley Early Blight & Frost Stress",
      roman_ur: "Tamatar Blight aur Kora Stress",
      ur: "ٹماٹر ارلی بلائٹ اور کورے کا دباؤ",
    },
    secondaryNote: {
      en: "Cool valley fog triggers leaf spotting in tunnels & early wheat rust.",
      roman_ur: "Thandi wadiyon mein tunnel sabziyon aur gandum par nami ka asar.",
      ur: "ٹھنڈی وادیوں میں ٹنل سبزیوں اور گندم میں نمی سے دھبے پھیل رہے ہیں۔",
    },
    riskLevel: 72,
    severity: "High",
    hotspotDistricts: "Swat · Mardan · Charsadda",
  },
  {
    province: "Sindh",
    topCrop: "Wheat",
    primaryThreat: {
      en: "Warm-Spell Aphids & Early Leaf Rust",
      roman_ur: "Garm Dopehar Mein Tela aur Leaf Rust",
      ur: "سست تیلا اور ابتدائی لیف رسٹ",
    },
    secondaryNote: {
      en: "Mild coastal warmth supports sucking pests in wheat & oilseed belts.",
      roman_ur: "Zereen Sindh mein gandum aur sarson par ras choosne wale keeray.",
      ur: "زیریں سندھ میں معتدل گرمی سے گندم اور سرسوں پر رس چوسنے والے کیڑے بڑھ رہے ہیں۔",
    },
    riskLevel: 58,
    severity: "Medium",
    hotspotDistricts: "Mirpurkhas · Hyderabad · Sukkur",
  },
  {
    province: "Balochistan",
    topCrop: "Tomato",
    primaryThreat: {
      en: "Upland Night Frost & Dry Wilt",
      roman_ur: "Pahari Kora aur Khushk Murjhana",
      ur: "بالائی علاقوں میں کورا اور خشک مرجھاؤ",
    },
    secondaryNote: {
      en: "Sub-zero nights threaten nurseries, orchards, and Nasirabad wheat.",
      roman_ur: "Quetta aur Ziarat mein raat ki sardi se nursery aur baghaat ko khatra.",
      ur: "کوئٹہ اور زیارت میں رات کی شدید سردی سے نرسری اور باغات متاثر ہو سکتے ہیں۔",
    },
    riskLevel: 64,
    severity: "Medium",
    hotspotDistricts: "Quetta · Ziarat · Nasirabad",
  },
  {
    province: "GB_AJK",
    topCrop: "Potato",
    primaryThreat: {
      en: "Severe Freeze & Dormant Orchard Canker",
      roman_ur: "Sakht Kora aur Baghaat Ki Bemari",
      ur: "شدید یخ بستگی اور باغات کا کینکر",
    },
    secondaryNote: {
      en: "High-altitude freeze watch; inspect apple & apricot bark sanitation.",
      roman_ur: "Balai wadiyon mein sakht sardi; saib aur khubani ki hifazat karein.",
      ur: "بالائی وادیوں میں سخت سردی کا الرٹ؛ سیب اور خوبانی کے درختوں کی صفائی کریں۔",
    },
    riskLevel: 46,
    severity: "Low",
    hotspotDistricts: "Gilgit · Skardu · Muzaffarabad",
  },
];

export function getProvinceLabel(id: ProvinceId, lang: Language): string {
  return PROVINCES.find((p) => p.id === id)?.label[lang] ?? id;
}

export function getProvinceShortLabel(id: ProvinceId, lang: Language): string {
  return PROVINCES.find((p) => p.id === id)?.shortLabel[lang] ?? id;
}

export function getCropLabel(id: CropId, lang: Language): string {
  return CROPS.find((c) => c.id === id)?.label[lang] ?? id;
}

export function getStageLabel(id: GrowthStageId, lang: Language): string {
  return GROWTH_STAGES.find((s) => s.id === id)?.label[lang] ?? id;
}

export function getSoilLabel(id: SoilTypeId, lang: Language): string {
  return SOIL_TYPES.find((s) => s.id === id)?.label[lang] ?? id;
}

