import { Language, Severity } from "../types";

export interface UIStrings {
  appName: string;
  versionBadge: string;
  regionSeasonPrefix: string;
  currentSeason: string;
  newScan: string;
  themeToDark: string;
  themeToLight: string;
  statusOnline: string;
  statusOffline: string;
  nav: {
    overview: string;
    doctor: string;
    planner: string;
    history: string;
  };
  pageTitles: {
    overview: string;
    doctor: string;
    planner: string;
    history: string;
  };
  pageSubtitles: {
    overview: string;
    doctor: string;
    planner: string;
    history: string;
  };
  overview: {
    sampleDataNotice: string;
    kpiTotalScans: string;
    kpiTotalScansSub: string;
    kpiHealthyLow: string;
    kpiHealthyLowSub: string;
    kpiHighRisk: string;
    kpiHighRiskSub: string;
    kpiMostMonitored: string;
    kpiMostMonitoredSub: string;
    regionalRiskTitle: string;
    regionalRiskDesc: string;
    allPakistan: string;
    recentAssessmentsTitle: string;
    recentAssessmentsDesc: string;
    viewAllHistory: string;
    viewReport: string;
    diagnoseCrop: string;
    planNutrition: string;
    noRecentScans: string;
    startFirstScan: string;
    riskIndex: string;
    peakSeason: string;
    scansBySeverity: string;
    scansBySeverityDesc: string;
    topCropsMonitored: string;
    topCropsMonitoredDesc: string;
    scansUnit: string;
    noChartData: string;
    fieldAdvisoryTitle: string;
    sprayingConditions: string;
    sprayFavorable: string;
    sprayCaution: string;
    irrigationTipLabel: string;
    humidityFrostLabel: string;
    bestWindowLabel: string;
    outbreakWatchTitle: string;
    outbreakWatchDesc: string;
    activeRegionBadge: string;
    clickToFilterRegion: string;
    topCropLabel: string;
  };
  doctor: {
    inputSectionTitle: string;
    inputSectionDesc: string;
    demoCasesLabel: string;
    provinceLabel: string;
    districtLabel: string;
    districtPlaceholder: string;
    suggestedZones: string;
    cropLabel: string;
    stageLabel: string;
    photoLabel: string;
    photoDropHint: string;
    photoSubHint: string;
    replacePhoto: string;
    removePhoto: string;
    symptomsLabel: string;
    symptomsPlaceholder: string;
    runDiagnostic: string;
    analyzing: string;
    loadingStep1: string;
    loadingStep2: string;
    loadingStep3: string;
    reportEmptyTitle: string;
    reportEmptyDesc: string;
    reportFeature1: string;
    reportFeature2: string;
    reportFeature3: string;
    confidenceLabel: string;
    severityLabel: string;
    recoveryWindowLabel: string;
    executiveSummary: string;
    likelyCause: string;
    tabOrganic: string;
    tabChemical: string;
    tabWeather: string;
    chemicalNotPrimary: string;
    chemicalSafetyHeading: string;
    saveToHistory: string;
    savedInHistory: string;
    printReport: string;
    shareWhatsApp: string;
    demoTag: string;
    voiceStart: string;
    voiceListening: string;
    voiceStop: string;
    listenAdvice: string;
    stopAudio: string;
    audioReadingPrefix: string;
    audioOrganicPrefix: string;
    followUpTitle: string;
    followUpSubtitle: string;
    followUpPlaceholder: string;
    followUpSend: string;
    followUpThinking: string;
    followUpChip1: string;
    followUpChip2: string;
    followUpEmptyHint: string;
    followUpOfflineNote: string;
  };
  planner: {
    controlsTitle: string;
    controlsDesc: string;
    soilTypeLabel: string;
    generateAdvisory: string;
    generating: string;
    printPlan: string;
    emptyTitle: string;
    emptyDesc: string;
    stage1Title: string;
    stage2Title: string;
    stage3Title: string;
    checklistTitle: string;
    checklistDesc: string;
    completedCount: string;
    dosageLabel: string;
    timingLabel: string;
    resetChecklist: string;
  };
  history: {
    searchPlaceholder: string;
    filterSeverityAll: string;
    filterRegionAll: string;
    clearDemoData: string;
    restoreDemoData: string;
    exportCsv: string;
    colDate: string;
    colCropRegion: string;
    colDiagnosis: string;
    colConfidence: string;
    colSeverity: string;
    colActions: string;
    viewReport: string;
    deleteRecord: string;
    emptyTitle: string;
    emptyDesc: string;
    noMatchTitle: string;
    noMatchDesc: string;
    modalTitle: string;
    closeModal: string;
    fieldMetadata: string;
    farmerNotes: string;
    demoTag: string;
    recordsCount: string;
  };
  severity: Record<Severity, string>;
  footerDisclaimer: string;
  calculator: {
    titleTreatment: string;
    titleFertilizer: string;
    landSizeLabel: string;
    acres: string;
    kanals: string;
    convertedPrefix: string;
    estQuantityLabel: string;
    estCostLabel: string;
    disclaimer: string;
  };
  toasts: {
    missingInputTitle: string;
    missingInputDesc: string;
    fileTooLargeTitle: string;
    fileTooLargeDesc: string;
    invalidFileTitle: string;
    invalidFileDesc: string;
    demoLoadedTitle: string;
    demoLoadedDesc: string;
    diagnosisReadyTitle: string;
    diagnosisReadyDesc: string;
    savedHistoryTitle: string;
    savedHistoryDesc: string;
    recordDeletedTitle: string;
    demoClearedTitle: string;
    demoRestoredTitle: string;
    advisoryReadyTitle: string;
    apiErrorTitle: string;
    voiceUnsupportedTitle: string;
    voiceUnsupportedDesc: string;
    voiceErrorTitle: string;
    voiceErrorDesc: string;
    csvExportedTitle: string;
    csvExportedDesc: string;
    offlineTitle: string;
    offlineDesc: string;
    onlineTitle: string;
    onlineDesc: string;
    chatClearedTitle: string;
  };
  hero: {
    badge: string;
    headline: string;
    subtitle: string;
    ctaScan: string;
    ctaChat: string;
    telemetryTitle: string;
    telemetryOnline: string;
    telemetryOffline: string;
    telemetrySeasonLabel: string;
    telemetryCoverageLabel: string;
    telemetryCoverageValue: string;
    telemetryRegionLabel: string;
  };
  chatbot: {
    fabLabel: string;
    title: string;
    subtitle: string;
    fullView: string;
    compactView: string;
    clearChat: string;
    closeChat: string;
    thinking: string;
    placeholder: string;
    send: string;
    offlineNotice: string;
    welcomeTitle: string;
    welcomeDesc: string;
    quickPrompts: [string, string, string, string];
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    appName: "KisaanSathi AI",
    versionBadge: "v2.4 · PK Edition",
    regionSeasonPrefix: "Region",
    currentSeason: "Rabi Season",
    newScan: "New Scan",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    statusOnline: "Online · AI Ready",
    statusOffline: "Offline · Saved History Available",
    nav: {
      overview: "Overview Dashboard",
      doctor: "AI Crop Doctor",
      planner: "Fertilizer & Season Planner",
      history: "Scan History & Reports",
    },
    pageTitles: {
      overview: "Overview Dashboard",
      doctor: "AI Crop Doctor",
      planner: "Fertilizer & Season Planner",
      history: "Scan History & Reports",
    },
    pageSubtitles: {
      overview: "Field monitoring summary and seasonal threat intelligence across Pakistan",
      doctor: "Multimodal leaf inspection and localized agronomic treatment plans",
      planner: "Regional 30-day nutrition timelines and per-acre NPK checklists",
      history: "Archived field assessments, diagnostic reports, and printable records",
    },
    overview: {
      sampleDataNotice: "Includes Sample Field Data",
      kpiTotalScans: "Total Scans Completed",
      kpiTotalScansSub: "Recorded field diagnostics",
      kpiHealthyLow: "Healthy / Low-Risk Crops",
      kpiHealthyLowSub: "Manageable or nominal status",
      kpiHighRisk: "Active High-Risk Alerts",
      kpiHighRiskSub: "High & critical interventions",
      kpiMostMonitored: "Most Monitored Region",
      kpiMostMonitoredSub: "Primary active province",
      regionalRiskTitle: "Regional Seasonal Risk Overview",
      regionalRiskDesc: "Active pest and pathogen pressure across major Pakistani crops",
      allPakistan: "All Regions",
      recentAssessmentsTitle: "Recent Field Assessments",
      recentAssessmentsDesc: "Latest saved scans and quick report access",
      viewAllHistory: "View all reports",
      viewReport: "View Report",
      diagnoseCrop: "Diagnose",
      planNutrition: "Fertilizer Plan",
      noRecentScans: "No field assessments recorded yet.",
      startFirstScan: "Run First Crop Scan",
      riskIndex: "Risk Index",
      peakSeason: "Peak Window",
      scansBySeverity: "Scans by Severity",
      scansBySeverityDesc: "Live breakdown across saved field records",
      topCropsMonitored: "Top Crops Monitored",
      topCropsMonitoredDesc: "Saved scan volume by crop type",
      scansUnit: "scans",
      noChartData: "Save a diagnostic scan to populate live charts.",
      fieldAdvisoryTitle: "Today's Field Advisory",
      sprayingConditions: "Spraying Conditions",
      sprayFavorable: "Favorable",
      sprayCaution: "Caution",
      irrigationTipLabel: "Irrigation Tip",
      humidityFrostLabel: "Humidity & Frost Watch",
      bestWindowLabel: "Best Window",
      outbreakWatchTitle: "Regional Seasonal Outbreak Watch (Pakistan)",
      outbreakWatchDesc: "Click any province card to filter field advisories and crop threats",
      activeRegionBadge: "Active Context",
      clickToFilterRegion: "Click to filter",
      topCropLabel: "Watch Crop",
    },
    doctor: {
      inputSectionTitle: "Field & Specimen Details",
      inputSectionDesc: "Upload a leaf photo and enter field context for AI agronomic diagnosis.",
      demoCasesLabel: "Load Demo Case",
      provinceLabel: "Province / Region",
      districtLabel: "District / Climate Zone (Optional)",
      districtPlaceholder: "e.g., Faisalabad, Multan, Swat...",
      suggestedZones: "Quick select:",
      cropLabel: "Crop Type",
      stageLabel: "Growth Stage",
      photoLabel: "Leaf / Crop Photograph",
      photoDropHint: "Drop a leaf image here, or click to browse",
      photoSubHint: "JPG, PNG, or WebP · Max 8 MB · Clear daylight close-up recommended",
      replacePhoto: "Replace",
      removePhoto: "Remove",
      symptomsLabel: "Observed Symptoms",
      symptomsPlaceholder: "Describe leaf spots, yellowing, curling, insects, or spread pattern (English, Roman Urdu, or اردو)...",
      runDiagnostic: "Run AI Diagnostic",
      analyzing: "Analyzing Specimen...",
      loadingStep1: "Inspecting leaf image...",
      loadingStep2: "Matching regional disease profile...",
      loadingStep3: "Generating treatment plan...",
      reportEmptyTitle: "Ready for Field Diagnosis",
      reportEmptyDesc: "Select a demo case or upload a crop photograph on the left to generate a structured diagnostic report tailored to Pakistani farming conditions.",
      reportFeature1: "Pathogen & pest identification with confidence scoring",
      reportFeature2: "Locally accessible organic & registered chemical protocols",
      reportFeature3: "Province-specific irrigation, humidity, and weather precautions",
      confidenceLabel: "Confidence Score",
      severityLabel: "Risk Severity",
      recoveryWindowLabel: "Estimated Recovery Window",
      executiveSummary: "Executive Summary",
      likelyCause: "Likely Cause & Agro-Climatic Driver",
      tabOrganic: "Organic & Low-Cost",
      tabChemical: "Chemical Control",
      tabWeather: "Weather & Prevention",
      chemicalNotPrimary: "Low-severity case: prioritize cultural and organic measures before chemical spraying.",
      chemicalSafetyHeading: "Dosage Caution & PPE Safety Protocol",
      saveToHistory: "Save to History",
      savedInHistory: "Saved in History",
      printReport: "Print / Export Report",
      shareWhatsApp: "Share to WhatsApp",
      demoTag: "Demo",
      voiceStart: "Voice Input",
      voiceListening: "Listening...",
      voiceStop: "Stop",
      listenAdvice: "Listen to Advice",
      stopAudio: "Stop Audio",
      audioReadingPrefix: "Diagnosis report.",
      audioOrganicPrefix: "Top organic treatment steps.",
      followUpTitle: "Ask Follow-Up Question",
      followUpSubtitle: "Ask about this scan in English, Roman Urdu, or اردو",
      followUpPlaceholder: "Ask about dosage, cheaper remedies, irrigation, or timing...",
      followUpSend: "Ask",
      followUpThinking: "Checking agronomic guidance...",
      followUpChip1: "Is there a cheaper option?",
      followUpChip2: "When is the best time to spray?",
      followUpEmptyHint: "Tap a quick question above or type your own about this crop diagnosis.",
      followUpOfflineNote: "You are currently offline. Reconnect to ask live AI follow-up questions.",
    },
    planner: {
      controlsTitle: "Crop Nutrition Parameters",
      controlsDesc: "Choose your province, crop, current stage, and soil profile to generate an actionable season schedule.",
      soilTypeLabel: "Soil Type",
      generateAdvisory: "Generate Advisory",
      generating: "Preparing Regional Advisory...",
      printPlan: "Print Advisory",
      emptyTitle: "Regional Fertilizer & Season Planner",
      emptyDesc: "Select your field profile above and click Generate Advisory to build a 3-stage operational timeline and interactive per-acre NPK checklist.",
      stage1Title: "Immediate Next 7 Days",
      stage2Title: "Next 30 Days",
      stage3Title: "Key Weather Watchpoints",
      checklistTitle: "Per-Acre NPK & Micronutrient Checklist",
      checklistDesc: "Track applications as you complete them in the field",
      completedCount: "completed",
      dosageLabel: "Per-Acre Rate",
      timingLabel: "Timing & Method",
      resetChecklist: "Reset Checks",
    },
    history: {
      searchPlaceholder: "Search by disease, crop, or district...",
      filterSeverityAll: "All Severities",
      filterRegionAll: "All Regions",
      clearDemoData: "Clear Demo Data",
      restoreDemoData: "Restore Sample Data",
      exportCsv: "Export CSV",
      colDate: "Date",
      colCropRegion: "Crop & Region",
      colDiagnosis: "Primary Finding",
      colConfidence: "Confidence",
      colSeverity: "Severity",
      colActions: "Actions",
      viewReport: "View Report",
      deleteRecord: "Delete",
      emptyTitle: "No saved scan reports",
      emptyDesc: "Run a crop diagnostic in AI Crop Doctor and save it to build your field history.",
      noMatchTitle: "No matching reports",
      noMatchDesc: "Try adjusting your search keywords, severity filter, or province selection.",
      modalTitle: "Saved Diagnostic Report",
      closeModal: "Close",
      fieldMetadata: "Field Profile",
      farmerNotes: "Recorded Field Notes",
      demoTag: "Demo",
      recordsCount: "records",
    },
    severity: {
      Low: "Low",
      Medium: "Medium",
      High: "High",
      Critical: "Critical",
    },
    footerDisclaimer:
      "AI agronomic guidance is for decision support. Confirm chemical treatments with your local agricultural extension office.",
    calculator: {
      titleTreatment: "Per-Acre Treatment & Cost Estimator",
      titleFertilizer: "Per-Acre Fertilizer Quantity & Cost Estimator",
      landSizeLabel: "Land Size",
      acres: "Acres",
      kanals: "Kanals",
      convertedPrefix: "Equivalent",
      estQuantityLabel: "Est. Treatment Quantity",
      estCostLabel: "Approx. Cost (PKR)",
      disclaimer: "Market estimate (1 Acre = 8 Kanals). Confirm exact dealer prices & dosages locally.",
    },
    toasts: {
      missingInputTitle: "Additional Input Needed",
      missingInputDesc: "Please upload a leaf photograph or describe the observed crop symptoms before running diagnostics.",
      fileTooLargeTitle: "Image Exceeds 8 MB Limit",
      fileTooLargeDesc: "Please choose a smaller crop photo (under 8 MB) for fast field upload.",
      invalidFileTitle: "Unsupported File Format",
      invalidFileDesc: "Please upload a JPG, PNG, or WebP photograph.",
      demoLoadedTitle: "Demo Case Loaded",
      demoLoadedDesc: "Sample specimen and field context are ready. Click Run AI Diagnostic to analyze.",
      diagnosisReadyTitle: "Diagnostic Report Ready",
      diagnosisReadyDesc: "Structured assessment and localized action plan generated.",
      savedHistoryTitle: "Saved to Scan History",
      savedHistoryDesc: "This diagnostic report is now stored locally in your records.",
      recordDeletedTitle: "Report Removed",
      demoClearedTitle: "Sample Demo Records Cleared",
      demoRestoredTitle: "Sample Field Data Restored",
      advisoryReadyTitle: "Seasonal Advisory Generated",
      apiErrorTitle: "Analysis Interrupted",
      voiceUnsupportedTitle: "Voice Input Unavailable",
      voiceUnsupportedDesc: "Your browser does not support speech recognition. Please type your symptoms instead.",
      voiceErrorTitle: "Microphone Notice",
      voiceErrorDesc: "Could not access microphone. Please allow mic permission or type your symptoms.",
      csvExportedTitle: "CSV Exported",
      csvExportedDesc: "Filtered scan history downloaded to your device.",
      offlineTitle: "Offline Mode Active",
      offlineDesc: "Internet disconnected. Your saved scan history and reports remain available.",
      onlineTitle: "Connection Restored",
      onlineDesc: "Back online — live AI diagnostics and follow-ups are ready.",
      chatClearedTitle: "Conversation cleared",
    },
    hero: {
      badge: "AI-Powered Precision Agriculture · Pakistan",
      headline: "Protect Every Harvest with Instant AI Crop Intelligence",
      subtitle:
        "Diagnose crop diseases from photos, check seasonal fertilizer timing, and get practical advice in English, Roman Urdu, or اردو.",
      ctaScan: "Start Crop Scan",
      ctaChat: "Ask KisaanSathi AI",
      telemetryTitle: "Live Field Telemetry",
      telemetryOnline: "AI Agronomist Ready",
      telemetryOffline: "Offline Archive Mode",
      telemetrySeasonLabel: "Active Season",
      telemetryCoverageLabel: "Regional Coverage",
      telemetryCoverageValue: "5 Regions · 10+ Crops",
      telemetryRegionLabel: "Active Context",
    },
    chatbot: {
      fabLabel: "AI Chat",
      title: "KisaanSathi AI Chatbot",
      subtitle: "Instant Pakistani agronomy assistant",
      fullView: "Full View",
      compactView: "Compact",
      clearChat: "Clear Chat",
      closeChat: "Close",
      thinking: "Thinking...",
      placeholder: "Ask about crop diseases, sprays, fertilizer, or weather...",
      send: "Send",
      offlineNotice:
        "You are offline. Saved messages remain visible; reconnect to ask new AI questions.",
      welcomeTitle: "Assalam-o-Alaikum, Kisaan!",
      welcomeDesc:
        "Ask any farming question in English, Roman Urdu, or اردو — or tap a quick starter below.",
      quickPrompts: [
        "Gandum mein peela patta ka ilaj?",
        "Best fertilizer timing for wheat?",
        "Organic spray for whitefly?",
        "Frost protection tips tonight",
      ],
    },
  },

  roman_ur: {
    appName: "KisaanSathi AI",
    versionBadge: "v2.4 · PK Edition",
    regionSeasonPrefix: "Ilaqa",
    currentSeason: "Rabi Mausam",
    newScan: "Naya Scan",
    themeToDark: "Dark mode on karein",
    themeToLight: "Light mode on karein",
    statusOnline: "Online · AI Tayyar",
    statusOffline: "Offline · Mehfooz History Dastiyab",
    nav: {
      overview: "Overview Dashboard",
      doctor: "AI Fasal Doctor",
      planner: "Khad aur Mausam Planner",
      history: "Scan History aur Reports",
    },
    pageTitles: {
      overview: "Overview Dashboard",
      doctor: "AI Fasal Doctor",
      planner: "Khad aur Mausam Planner",
      history: "Scan History aur Reports",
    },
    pageSubtitles: {
      overview: "Pakistan bhar ki faslon ki nigrani aur mausami khatraat ka khulasa",
      doctor: "Patton ki tasveer se bemari ki shanakht aur maqami ilaj ka mansooba",
      planner: "30 din ka khad schedule aur fi-acre NPK checklist",
      history: "Mehfooz ki gayi tashkhees reports aur field records",
    },
    overview: {
      sampleDataNotice: "Sample Field Data Shamil Hai",
      kpiTotalScans: "Kul Scans Mukammal",
      kpiTotalScansSub: "Mehfooz field tashkhees",
      kpiHealthyLow: "Sehatmand / Kam Khatra",
      kpiHealthyLowSub: "Qabu mein ya sehatmand fasal",
      kpiHighRisk: "Ziyada Khatray Ke Alerts",
      kpiHighRiskSub: "Fori tawajjo zaroori",
      kpiMostMonitored: "Sab Se Ziyada Nigrani Wala Sooba",
      kpiMostMonitoredSub: "Ziyada scans wala ilaqa",
      regionalRiskTitle: "Ilaqai Mausami Khatraat Ka Jaiza",
      regionalRiskDesc: "Pakistan ki aham faslon par bemari aur keeray ka dabao",
      allPakistan: "Tamam Soobay",
      recentAssessmentsTitle: "Haaliya Field Jaizay",
      recentAssessmentsDesc: "Taza tareen mehfooz reports dekhein",
      viewAllHistory: "Tamam reports dekhein",
      viewReport: "Report Dekhein",
      diagnoseCrop: "Tashkhees",
      planNutrition: "Khad Plan",
      noRecentScans: "Abhi koi field scan mehfooz nahi hai.",
      startFirstScan: "Pehla Scan Shuru Karein",
      riskIndex: "Khatra",
      peakSeason: "Aham Waqt",
      scansBySeverity: "Shiddat Ke Hisaab Se Scans",
      scansBySeverityDesc: "Mehfooz reports mein khatray ki taqseem",
      topCropsMonitored: "Sab Se Ziyada Nigrani Wali Faslein",
      topCropsMonitoredDesc: "Fasal ke hisaab se scans ki tadaad",
      scansUnit: "scans",
      noChartData: "Live charts dekhne ke liye koi scan mehfooz karein.",
      fieldAdvisoryTitle: "Aaj Ka Field Mashwara",
      sprayingConditions: "Spray Ke Halaat",
      sprayFavorable: "Munasib (Favorable)",
      sprayCaution: "Ehtiyat (Caution)",
      irrigationTipLabel: "Aabpashi Hidayat",
      humidityFrostLabel: "Nami aur Kora Alert",
      bestWindowLabel: "Behtareen Waqt",
      outbreakWatchTitle: "Ilaqai Mausami Waba Watch (Pakistan)",
      outbreakWatchDesc: "Kisi bhi soobay par click kar ke us ilaqay ka mashwara aur khatraat dekhein",
      activeRegionBadge: "Faal Ilaqa",
      clickToFilterRegion: "Filter karein",
      topCropLabel: "Aham Fasal",
    },
    doctor: {
      inputSectionTitle: "Khet aur Fasal Ki Maloomat",
      inputSectionDesc: "Patte ki saaf tasveer upload karein aur khet ki tafseel darj karein.",
      demoCasesLabel: "Demo Case Load Karein",
      provinceLabel: "Sooba / Ilaqa",
      districtLabel: "Zila / Aab-o-Hawa (Ikhtiyari)",
      districtPlaceholder: "Maslan: Faisalabad, Multan, Swat...",
      suggestedZones: "Fori intikhab:",
      cropLabel: "Fasal Ki Qisam",
      stageLabel: "Fasal Ka Marhala",
      photoLabel: "Patte / Fasal Ki Tasveer",
      photoDropHint: "Tasveer yahan drop karein ya browse karne ke liye click karein",
      photoSubHint: "JPG, PNG ya WebP · Zyada se zyada 8 MB · Din ki roshni mein saaf photo behtar hai",
      replacePhoto: "Tabdeel",
      removePhoto: "Hatayein",
      symptomsLabel: "Nazar Aane Wali Alamaat",
      symptomsPlaceholder: "Patton par dhabbe, peelapan, murjhana ya keeray ki tafseel likhein (English, Roman Urdu ya اردو)...",
      runDiagnostic: "AI Tashkhees Chalayein",
      analyzing: "Jaanch Jari Hai...",
      loadingStep1: "Patte ki tasveer ka muaina ho raha hai...",
      loadingStep2: "Ilaqai bemari ke record se milan ho raha hai...",
      loadingStep3: "Ilaj aur hifazat ka mansooba ban raha hai...",
      reportEmptyTitle: "Fasal Tashkhees Ke Liye Tayyar",
      reportEmptyDesc: "Bayein janib se koi demo case chunein ya fasal ki tasveer upload karein taa ke mukammal report hasil ho sake.",
      reportFeature1: "Bemari aur keeray ki shanakht aur etemad ka score",
      reportFeature2: "Pakistan mein dastiyab desi aur zarai dawaiyon ka tareeqa",
      reportFeature3: "Soobay ke mausam aur pani lagane ki hidayat",
      confidenceLabel: "Etemad Score",
      severityLabel: "Khatray Ki Shiddat",
      recoveryWindowLabel: "Behatri Ka Mumkina Waqt",
      executiveSummary: "Khulasa Report",
      likelyCause: "Mumkina Wajah aur Mausami Asar",
      tabOrganic: "Desi aur Kam Kharch",
      tabChemical: "Zarai Dawai (Chemical)",
      tabWeather: "Mausam aur Bachao",
      chemicalNotPrimary: "Kam shiddat ka masla: spray se pehle desi aur khet ki safai wale iqdamat ko tarjeeh dein.",
      chemicalSafetyHeading: "Miqdar Ki Ehtiyat aur Hifazati Libas (PPE)",
      saveToHistory: "History Mein Mehfooz Karein",
      savedInHistory: "History Mein Mehfooz",
      printReport: "Report Print / Export",
      shareWhatsApp: "WhatsApp Par Share",
      demoTag: "Demo",
      voiceStart: "Bol Kar Likhein",
      voiceListening: "Sun raha hai...",
      voiceStop: "Band Karein",
      listenAdvice: "Mashwara Sunein",
      stopAudio: "Awaaz Band Karein",
      audioReadingPrefix: "Tashkhees report.",
      audioOrganicPrefix: "Aham desi ilaj ke marahil.",
      followUpTitle: "Mazeed Sawal Poochein",
      followUpSubtitle: "Is scan ke baray mein English, Roman Urdu ya اردو mein poochein",
      followUpPlaceholder: "Sasta ilaj, spray ka waqt ya pani ke baray mein sawal likhein...",
      followUpSend: "Poochein",
      followUpThinking: "Zarai mashwara tayyar ho raha hai...",
      followUpChip1: "Kya iska koi sasta hal hai?",
      followUpChip2: "Spray karne ka behtareen waqt kya hai?",
      followUpEmptyHint: "Upar diye gaye sawal par click karein ya apna sawal likhein.",
      followUpOfflineNote: "Aap is waqt offline hain. AI se mazeed sawal poochne ke liye internet connect karein.",
    },
    planner: {
      controlsTitle: "Fasal Khad Ki Tafseelat",
      controlsDesc: "Sooba, fasal, marhala aur zameen ki qisam muntakhib karein taa ke 30 din ka schedule ban sake.",
      soilTypeLabel: "Zameen Ki Qisam",
      generateAdvisory: "Khad Mashwara Banayein",
      generating: "Mashwara Tayyar Ho Raha Hai...",
      printPlan: "Plan Print Karein",
      emptyTitle: "Ilaqai Khad aur Mausam Planner",
      emptyDesc: "Upar apni fasal ki maloomat chunein aur 'Khad Mashwara Banayein' dabayein.",
      stage1Title: "Agle 7 Din (Fori Iqdamat)",
      stage2Title: "Agle 30 Din Ka Schedule",
      stage3Title: "Aham Mausami Intibah",
      checklistTitle: "Fi-Acre NPK aur Micronutrients Checklist",
      checklistDesc: "Khad dalne ke sath sath tick lagate jayein",
      completedCount: "mukammal",
      dosageLabel: "Fi-Acre Miqdar",
      timingLabel: "Waqt aur Tareeqa",
      resetChecklist: "Tick Reset Karein",
    },
    history: {
      searchPlaceholder: "Bemari, fasal ya zila talash karein...",
      filterSeverityAll: "Tamam Shiddat",
      filterRegionAll: "Tamam Soobay",
      clearDemoData: "Demo Data Hatayein",
      restoreDemoData: "Sample Data Wapas Layein",
      exportCsv: "CSV Export",
      colDate: "Tareekh",
      colCropRegion: "Fasal aur Ilaqa",
      colDiagnosis: "Tashkhees",
      colConfidence: "Etemad",
      colSeverity: "Shiddat",
      colActions: "Aml",
      viewReport: "Report Dekhein",
      deleteRecord: "Delete",
      emptyTitle: "Koi mehfooz report mojood nahi",
      emptyDesc: "AI Fasal Doctor mein scan chalayein aur usay yahan mehfooz karein.",
      noMatchTitle: "Koi report nahi mili",
      noMatchDesc: "Talash ke alfaaz ya filter tabdeel kar ke dekhein.",
      modalTitle: "Mehfooz Tashkhees Report",
      closeModal: "Band Karein",
      fieldMetadata: "Khet Ki Maloomat",
      farmerNotes: "Kisaan Ke Notes",
      demoTag: "Demo",
      recordsCount: "records",
    },
    severity: {
      Low: "Kam (Low)",
      Medium: "Darmiyana",
      High: "Ziyada (High)",
      Critical: "Shadeed (Critical)",
    },
    footerDisclaimer:
      "AI zarai rehnumai sirf faisla sazi mein madad ke liye hai. Zarai dawaiyon ke istemal se pehle maqami Mahkama Ziraat (Extension Office) se tasdeeq karein.",
    calculator: {
      titleTreatment: "Fi-Acre Miqdar aur Kharch Andaza",
      titleFertilizer: "Fi-Acre Khad Miqdar aur Kharch Andaza",
      landSizeLabel: "Raqba (Zameen)",
      acres: "Acre",
      kanals: "Kanal",
      convertedPrefix: "Kul Raqba",
      estQuantityLabel: "Andazan Miqdar",
      estCostLabel: "Andazan Kharch (PKR)",
      disclaimer: "Bazar ka andaza (1 Acre = 8 Kanal). Maqami dealer se taza qeemat aur miqdar tasdeeq karein.",
    },
    toasts: {
      missingInputTitle: "Mazeed Maloomat Darj Karein",
      missingInputDesc: "Tashkhees ke liye patte ki tasveer upload karein ya alamaat likhein.",
      fileTooLargeTitle: "Tasveer 8 MB Se Bari Hai",
      fileTooLargeDesc: "Barahe karam 8 MB se choti tasveer muntakhib karein.",
      invalidFileTitle: "Ghalat File Format",
      invalidFileDesc: "Sirf JPG, PNG ya WebP tasveer upload karein.",
      demoLoadedTitle: "Demo Case Load Ho Gaya",
      demoLoadedDesc: "Ab 'AI Tashkhees Chalayein' par click karein.",
      diagnosisReadyTitle: "Tashkhees Report Tayyar Hai",
      diagnosisReadyDesc: "Ilaj aur hifazat ka mukammal mansooba ban gaya hai.",
      savedHistoryTitle: "History Mein Mehfooz Ho Gaya",
      savedHistoryDesc: "Yeh report aap ke local record mein save kar li gayi hai.",
      recordDeletedTitle: "Report Delete Ho Gayi",
      demoClearedTitle: "Demo Records Hata Diye Gaye",
      demoRestoredTitle: "Sample Field Data Bahal Ho Gaya",
      advisoryReadyTitle: "Khad Mashwara Tayyar Hai",
      apiErrorTitle: "Tajziya Mukammal Na Ho Saka",
      voiceUnsupportedTitle: "Voice Input Dastiyab Nahi",
      voiceUnsupportedDesc: "Aap ka browser voice typing support nahi karta. Barahe karam type kar ke likhein.",
      voiceErrorTitle: "Microphone Masla",
      voiceErrorDesc: "Mic tak rasai na ho saki. Permission dein ya alamaat type karein.",
      csvExportedTitle: "CSV File Download Ho Gayi",
      csvExportedDesc: "Filter kiye gaye scan records CSV mein mehfooz ho gaye.",
      offlineTitle: "Offline Mode Active",
      offlineDesc: "Internet munqata ho gaya hai. Mehfooz scan history aur reports abhi bhi dastiyab hain.",
      onlineTitle: "Internet Bahal Ho Gaya",
      onlineDesc: "Online hain — AI tashkhees aur mazeed sawalat tayyar hain.",
      chatClearedTitle: "Guftagu saaf kar di gayi",
    },
    hero: {
      badge: "AI-Powered Jadid Ziraat · Pakistan",
      headline: "Har Fasal Ki Hifazat Karein Fori AI Zarai Maloomat Ke Sath",
      subtitle:
        "Tasveer se fasal ki bemari pehchanein, khad ka behtareen waqt dekhein, aur English, Roman Urdu ya اردو mein amali mashwara payein.",
      ctaScan: "Fasal Scan Shuru Karein",
      ctaChat: "KisaanSathi AI Se Poochein",
      telemetryTitle: "Live Field Telemetry",
      telemetryOnline: "AI Mashwara Tayyar",
      telemetryOffline: "Offline Record Mode",
      telemetrySeasonLabel: "Mausam",
      telemetryCoverageLabel: "Ilaqai Coverage",
      telemetryCoverageValue: "5 Soobay · 10+ Faslein",
      telemetryRegionLabel: "Faal Ilaqa",
    },
    chatbot: {
      fabLabel: "AI Chat",
      title: "KisaanSathi AI Chatbot",
      subtitle: "Pakistan ka fori zarai mashwara assistant",
      fullView: "Bari Screen",
      compactView: "Chota View",
      clearChat: "Chat Saaf Karein",
      closeChat: "Band Karein",
      thinking: "Soch raha hai...",
      placeholder: "Fasal ki bemari, khad, spray ya mausam ka sawal likhein...",
      send: "Bhejein",
      offlineNotice:
        "Aap offline hain. Purani chat mehfooz hai; naya sawal bhejne ke liye internet connect karein.",
      welcomeTitle: "Assalam-o-Alaikum, Kisaan Bhai!",
      welcomeDesc:
        "Apna koi bhi zarai sawal Roman Urdu, English ya اردو mein poochein — ya neeche se fori sawal chunein.",
      quickPrompts: [
        "Gandum mein peela patta ka ilaj?",
        "Gandum ke liye khad ka behtareen waqt?",
        "Safed makhi ke liye desi spray?",
        "Aaj raat koray (frost) se bachao ke tariqay",
      ],
    },
  },

  ur: {
    appName: "کسان ساتھی AI",
    versionBadge: "v2.4 · پاکستان ایڈیشن",
    regionSeasonPrefix: "علاقہ",
    currentSeason: "موسمِ ربیع",
    newScan: "نیا اسکین",
    themeToDark: "ڈارک موڈ آن کریں",
    themeToLight: "لائٹ موڈ آن کریں",
    statusOnline: "آن لائن · AI تیار ہے",
    statusOffline: "آف لائن · محفوظ ہسٹری دستیاب",
    nav: {
      overview: "مرکزی ڈیش بورڈ",
      doctor: "AI فصل ڈاکٹر",
      planner: "کھاد اور موسم پلانر",
      history: "اسکین ہسٹری اور رپورٹس",
    },
    pageTitles: {
      overview: "مرکزی ڈیش بورڈ",
      doctor: "AI فصل ڈاکٹر",
      planner: "کھاد اور موسم پلانر",
      history: "اسکین ہسٹری اور رپورٹس",
    },
    pageSubtitles: {
      overview: "پاکستان بھر کی فصلوں کی نگرانی اور موسمی خطرات کا خلاصہ",
      doctor: "پتوں کی تصویر سے بیماری کی شناخت اور مقامی علاج کا منصوبہ",
      planner: "علاقائی ۳۰ روزہ کھاد شیڈول اور فی ایکڑ NPK چیک لسٹ",
      history: "محفوظ شدہ تشخیصی رپورٹس اور کھیت کا ریکارڈ",
    },
    overview: {
      sampleDataNotice: "نمونہ فیلڈ ڈیٹا شامل ہے",
      kpiTotalScans: "کل مکمل اسکین",
      kpiTotalScansSub: "محفوظ تشخیصی رپورٹس",
      kpiHealthyLow: "صحت مند / کم خطرہ",
      kpiHealthyLowSub: "قابو میں یا معمول کی حالت",
      kpiHighRisk: "زیادہ خطرے کے الرٹس",
      kpiHighRiskSub: "فوری توجہ درکار",
      kpiMostMonitored: "سب سے زیادہ زیرِ نگرانی صوبہ",
      kpiMostMonitoredSub: "بنیادی فعال علاقہ",
      regionalRiskTitle: "علاقائی موسمی خطرات کا جائزہ",
      regionalRiskDesc: "پاکستان کی اہم فصلوں پر بیماریوں اور کیڑوں کا دباؤ",
      allPakistan: "تمام صوبے",
      recentAssessmentsTitle: "حالیہ کھیت کے جائزے",
      recentAssessmentsDesc: "تازہ ترین محفوظ رپورٹس فوری دیکھیں",
      viewAllHistory: "تمام رپورٹس دیکھیں",
      viewReport: "رپورٹ دیکھیں",
      diagnoseCrop: "تشخیص کریں",
      planNutrition: "کھاد پلان",
      noRecentScans: "ابھی کوئی فیلڈ اسکین محفوظ نہیں ہے۔",
      startFirstScan: "پہلا اسکین شروع کریں",
      riskIndex: "خطرہ",
      peakSeason: "اہم وقت",
      scansBySeverity: "شدت کے لحاظ سے اسکینز",
      scansBySeverityDesc: "محفوظ رپورٹس میں خطرے کی تقسیم",
      topCropsMonitored: "سب سے زیادہ زیرِ نگرانی فصلیں",
      topCropsMonitoredDesc: "فصل کے لحاظ سے اسکینز کی تعداد",
      scansUnit: "اسکینز",
      noChartData: "لائیو چارٹس دیکھنے کے لیے کوئی تشخیصی اسکین محفوظ کریں۔",
      fieldAdvisoryTitle: "آج کا کھیت مشورہ",
      sprayingConditions: "اسپرے کے حالات",
      sprayFavorable: "موزوں (Favorable)",
      sprayCaution: "احتیاط (Caution)",
      irrigationTipLabel: "آبپاشی کی ہدایت",
      humidityFrostLabel: "نمی اور کورا الرٹ",
      bestWindowLabel: "بہترین وقت",
      outbreakWatchTitle: "علاقائی موسمی وبا واچ (پاکستان)",
      outbreakWatchDesc: "کسی بھی صوبے کے کارڈ پر کلک کر کے اس علاقے کے خطرات اور مشورے فلٹر کریں",
      activeRegionBadge: "فعال علاقہ",
      clickToFilterRegion: "فلٹر کریں",
      topCropLabel: "اہم فصل",
    },
    doctor: {
      inputSectionTitle: "کھیت اور فصل کی تفصیلات",
      inputSectionDesc: "پتے کی واضح تصویر اپ لوڈ کریں اور کھیت کی معلومات درج کریں۔",
      demoCasesLabel: "ڈیمو کیس لوڈ کریں",
      provinceLabel: "صوبہ / علاقہ",
      districtLabel: "ضلع / آب و ہوا (اختیاری)",
      districtPlaceholder: "مثلاً: فیصل آباد، ملتان، سوات...",
      suggestedZones: "فوری انتخاب:",
      cropLabel: "فصل کی قسم",
      stageLabel: "فصل کا مرحلہ",
      photoLabel: "پتے / فصل کی تصویر",
      photoDropHint: "تصویر یہاں ڈراپ کریں یا منتخب کرنے کے لیے کلک کریں",
      photoSubHint: "JPG، PNG یا WebP · زیادہ سے زیادہ 8 MB · دن کی روشنی میں واضح تصویر بہتر ہے",
      replacePhoto: "تبدیل کریں",
      removePhoto: "ہٹائیں",
      symptomsLabel: "ظاہر ہونے والی علامات",
      symptomsPlaceholder: "پتوں پر دھبے، پیلا پن، مرجھانا یا کیڑوں کی تفصیل لکھیں (اردو، رومن اردو یا انگریزی)...",
      runDiagnostic: "AI تشخیص چلائیں",
      analyzing: "جانچ جاری ہے...",
      loadingStep1: "پتے کی تصویر کا معائنہ کیا جا رہا ہے...",
      loadingStep2: "علاقائی بیماریوں کے ریکارڈ سے موازنہ ہو رہا ہے...",
      loadingStep3: "علاج اور بچاؤ کا منصوبہ تیار ہو رہا ہے...",
      reportEmptyTitle: "فصل کی تشخیص کے لیے تیار",
      reportEmptyDesc: "بائیں جانب سے کوئی ڈیمو کیس منتخب کریں یا پتے کی تصویر اپ لوڈ کریں تاکہ تفصیلی زرعی رپورٹ حاصل ہو سکے۔",
      reportFeature1: "بیماری اور کیڑوں کی شناخت مع اعتماد اسکور",
      reportFeature2: "پاکستان میں دستیاب دیسی اور رجسٹرڈ زرعی دواؤں کا طریقہ",
      reportFeature3: "صوبے کے موسم، نمی اور آبپاشی کی احتیاطی تدابیر",
      confidenceLabel: "اعتماد کا درجہ",
      severityLabel: "خطرے کی شدت",
      recoveryWindowLabel: "بہتری کا متوقع وقت",
      executiveSummary: "خلاصہ رپورٹ",
      likelyCause: "ممکنہ وجہ اور موسمی عوامل",
      tabOrganic: "دیسی اور کم خرچ",
      tabChemical: "کیمیائی کنٹرول",
      tabWeather: "موسم اور بچاؤ",
      chemicalNotPrimary: "کم شدت کا معاملہ: کیمیائی اسپرے سے پہلے دیسی اور صفائی کے اقدامات کو ترجیح دیں۔",
      chemicalSafetyHeading: "مقدار کی احتیاط اور حفاظتی لباس (PPE)",
      saveToHistory: "ہسٹری میں محفوظ کریں",
      savedInHistory: "ہسٹری میں محفوظ",
      printReport: "رپورٹ پرنٹ / ایکسپورٹ",
      shareWhatsApp: "واٹس ایپ پر شیئر کریں",
      demoTag: "ڈیمو",
      voiceStart: "بول کر لکھیں",
      voiceListening: "سن رہا ہے...",
      voiceStop: "بند کریں",
      listenAdvice: "مشورہ سنیں",
      stopAudio: "آواز بند کریں",
      audioReadingPrefix: "تشخیصی رپورٹ۔",
      audioOrganicPrefix: "اہم دیسی علاج کے اقدامات۔",
      followUpTitle: "مزید سوال پوچھیں",
      followUpSubtitle: "اس اسکین کے بارے میں اردو، رومن اردو یا انگریزی میں سوال کریں",
      followUpPlaceholder: "سستا متبادل، اسپرے کا وقت یا آبپاشی کے بارے میں سوال لکھیں...",
      followUpSend: "پوچھیں",
      followUpThinking: "زرعی جواب تیار کیا جا رہا ہے...",
      followUpChip1: "کیا اس کا کوئی سستا متبادل ہے؟",
      followUpChip2: "اسپرے کرنے کا بہترین وقت کون سا ہے؟",
      followUpEmptyHint: "اوپر دیے گئے فوری سوال پر کلک کریں یا اپنا سوال تحریر کریں۔",
      followUpOfflineNote: "آپ اس وقت آف لائن ہیں۔ AI سے مزید سوالات کے لیے انٹرنیٹ بحال کریں۔",
    },
    planner: {
      controlsTitle: "فصل کی غذائیت کے نکات",
      controlsDesc: "صوبہ، فصل، مرحلہ اور زمین کی قسم منتخب کریں تاکہ ۳۰ دن کا عملی شیڈول تیار ہو سکے۔",
      soilTypeLabel: "زمین کی قسم",
      generateAdvisory: "کھاد مشورہ تیار کریں",
      generating: "علاقائی مشورہ تیار ہو رہا ہے...",
      printPlan: "پلان پرنٹ کریں",
      emptyTitle: "علاقائی کھاد اور موسم پلانر",
      emptyDesc: "اوپر اپنی فصل کی تفصیلات منتخب کریں اور 'کھاد مشورہ تیار کریں' پر کلک کریں۔",
      stage1Title: "اگلے ۷ دن (فوری اقدامات)",
      stage2Title: "اگلے ۳۰ دن کا شیڈول",
      stage3Title: "اہم موسمی انتباہ",
      checklistTitle: "فی ایکڑ NPK اور خوردنی اجزاء چیک لسٹ",
      checklistDesc: "کھیت میں استعمال کے ساتھ ساتھ نشان لگاتے جائیں",
      completedCount: "مکمل",
      dosageLabel: "فی ایکڑ مقدار",
      timingLabel: "وقت اور طریقہ",
      resetChecklist: "نشان ری سیٹ کریں",
    },
    history: {
      searchPlaceholder: "بیماری، فصل یا ضلع تلاش کریں...",
      filterSeverityAll: "تمام شدت",
      filterRegionAll: "تمام صوبے",
      clearDemoData: "ڈیمو ڈیٹا ہٹائیں",
      restoreDemoData: "نمونہ ڈیٹا بحال کریں",
      exportCsv: "CSV ایکسپورٹ",
      colDate: "تاریخ",
      colCropRegion: "فصل اور علاقہ",
      colDiagnosis: "بنیادی تشخیص",
      colConfidence: "اعتماد",
      colSeverity: "شدت",
      colActions: "عمل",
      viewReport: "رپورٹ دیکھیں",
      deleteRecord: "حذف کریں",
      emptyTitle: "کوئی محفوظ رپورٹ موجود نہیں",
      emptyDesc: "AI فصل ڈاکٹر میں اسکین چلائیں اور اسے یہاں محفوظ کریں۔",
      noMatchTitle: "کوئی مماثل رپورٹ نہیں ملی",
      noMatchDesc: "تلاش کے الفاظ یا فلٹرز تبدیل کر کے دوبارہ کوشش کریں۔",
      modalTitle: "محفوظ تشخیصی رپورٹ",
      closeModal: "بند کریں",
      fieldMetadata: "کھیت کی تفصیلات",
      farmerNotes: "کسان کے نوٹس",
      demoTag: "ڈیمو",
      recordsCount: "ریکارڈز",
    },
    severity: {
      Low: "کم",
      Medium: "درمیانہ",
      High: "زیادہ",
      Critical: "شدید",
    },
    footerDisclaimer:
      "AI زرعی رہنمائی صرف فیصلہ سازی میں معاونت کے لیے ہے۔ کیمیائی علاج کی تصدیق اپنے مقامی محکمہ زراعت توسیع کے دفتر سے ضرور کریں۔",
    calculator: {
      titleTreatment: "فی ایکڑ مقدار اور خرچ کا اندازہ",
      titleFertilizer: "فی ایکڑ کھاد مقدار اور خرچ کا اندازہ",
      landSizeLabel: "رقبہ (زمین)",
      acres: "ایکڑ",
      kanals: "کنال",
      convertedPrefix: "کل رقبہ",
      estQuantityLabel: "متوقع مقدار",
      estCostLabel: "متوقع خرچ (PKR)",
      disclaimer: "مارکیٹ کا اندازہ (1 ایکڑ = 8 کنال)۔ مقامی ڈیلر سے درست قیمت اور مقدار کی تصدیق کریں۔",
    },
    toasts: {
      missingInputTitle: "مزید معلومات درکار ہیں",
      missingInputDesc: "تشخیص کے لیے پتے کی تصویر اپ لوڈ کریں یا علامات تحریر کریں۔",
      fileTooLargeTitle: "تصویر 8 MB سے بڑی ہے",
      fileTooLargeDesc: "براہ کرم 8 MB سے کم حجم کی تصویر منتخب کریں۔",
      invalidFileTitle: "غیر موزوں فائل فارمیٹ",
      invalidFileDesc: "صرف JPG، PNG یا WebP تصویر اپ لوڈ کریں۔",
      demoLoadedTitle: "ڈیمو کیس لوڈ ہو گیا",
      demoLoadedDesc: "اب تجزیے کے لیے 'AI تشخیص چلائیں' پر کلک کریں۔",
      diagnosisReadyTitle: "تشخیصی رپورٹ تیار ہے",
      diagnosisReadyDesc: "مکمل جائزہ اور مقامی علاج کا منصوبہ تیار کر لیا گیا ہے۔",
      savedHistoryTitle: "ہسٹری میں محفوظ ہو گیا",
      savedHistoryDesc: "یہ رپورٹ آپ کے مقامی ریکارڈ میں محفوظ کر لی گئی ہے۔",
      recordDeletedTitle: "رپورٹ حذف کر دی گئی",
      demoClearedTitle: "ڈیمو ریکارڈز ہٹا دیے گئے",
      demoRestoredTitle: "نمونہ فیلڈ ڈیٹا بحال ہو گیا",
      advisoryReadyTitle: "کھاد مشورہ تیار ہے",
      apiErrorTitle: "تجزیہ مکمل نہ ہو سکا",
      voiceUnsupportedTitle: "وائس ان پٹ دستیاب نہیں",
      voiceUnsupportedDesc: "آپ کا براؤزر آواز سے لکھنے کی سہولت فراہم نہیں کرتا۔ براہ کرم علامات ٹائپ کریں۔",
      voiceErrorTitle: "مائیکروفون مسئلہ",
      voiceErrorDesc: "مائیکروفون تک رسائی ممکن نہیں ہو سکی۔ براہ کرم اجازت دیں یا علامات ٹائپ کریں۔",
      csvExportedTitle: "CSV فائل ڈاؤن لوڈ ہو گئی",
      csvExportedDesc: "فلٹر شدہ ریکارڈز کامیابی سے ایکسپورٹ کر دیے گئے ہیں۔",
      offlineTitle: "آف لائن موڈ فعال ہے",
      offlineDesc: "انٹرنیٹ منقطع ہے۔ آپ کی محفوظ اسکین ہسٹری اور رپورٹس بدستور دستیاب ہیں۔",
      onlineTitle: "انٹرنیٹ بحال ہو گیا",
      onlineDesc: "آن لائن ہیں — AI تشخیص اور سوالات کی سہولت تیار ہے۔",
      chatClearedTitle: "گفتگو صاف کر دی گئی",
    },
    hero: {
      badge: "AI جدید زراعت · پاکستان",
      headline: "فوری AI زرعی ذہانت کے ساتھ ہر فصل کی حفاظت کریں",
      subtitle:
        "تصویر سے فصل کی بیماری کی تشخیص کریں، کھاد کا صحیح وقت جانیں، اور اردو، رومن اردو یا انگریزی میں عملی مشورہ حاصل کریں۔",
      ctaScan: "فصل اسکین شروع کریں",
      ctaChat: "کسان ساتھی AI سے پوچھیں",
      telemetryTitle: "لائیو فیلڈ ٹیلی میٹری",
      telemetryOnline: "AI زرعی ماہر تیار ہے",
      telemetryOffline: "آف لائن محفوظ موڈ",
      telemetrySeasonLabel: "موجودہ موسم",
      telemetryCoverageLabel: "علاقائی کوریج",
      telemetryCoverageValue: "5 علاقے · 10+ فصلیں",
      telemetryRegionLabel: "فعال صوبہ",
    },
    chatbot: {
      fabLabel: "AI چیٹ",
      title: "کسان ساتھی AI چیٹ بوٹ",
      subtitle: "پاکستان کا فوری زرعی مشیر",
      fullView: "مکمل اسکرین",
      compactView: "مختصر ویو",
      clearChat: "چیٹ صاف کریں",
      closeChat: "بند کریں",
      thinking: "جواب تیار ہو رہا ہے...",
      placeholder: "فصل کی بیماری، کھاد، اسپرے یا موسم کے بارے میں سوال لکھیں...",
      send: "بھیجیں",
      offlineNotice:
        "آپ اس وقت آف لائن ہیں۔ پرانی گفتگو محفوظ ہے؛ نیا سوال پوچھنے کے لیے انٹرنیٹ بحال کریں۔",
      welcomeTitle: "السلام علیکم کسان بھائی!",
      welcomeDesc:
        "اردو، رومن اردو یا انگریزی میں کوئی بھی زرعی سوال پوچھیں یا نیچے دیے گئے فوری سوالات میں سے انتخاب کریں۔",
      quickPrompts: [
        "گندم میں پیلے پتوں کا علاج کیا ہے؟",
        "گندم کے لیے کھاد ڈالنے کا بہترین وقت؟",
        "سفید مکھی کے لیے دیسی اسپرے؟",
        "آج رات کورے سے فصل بچانے کے طریقے",
      ],
    },
  },
};
