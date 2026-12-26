import { useCallback, useEffect, useState } from "react";
import {
  CropId,
  Language,
  NavView,
  ProvinceId,
  ScanRecord,
  Theme,
  ToastMessage,
} from "./types";
import { INITIAL_DEMO_HISTORY } from "./data/agroData";
import { TRANSLATIONS } from "./data/i18n";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { OverviewDashboard } from "./components/OverviewDashboard";
import { CropDoctorView } from "./components/CropDoctorView";
import { FertilizerPlannerView } from "./components/FertilizerPlannerView";
import { ScanHistoryView } from "./components/ScanHistoryView";
import { ReportDetailModal } from "./components/ReportDetailModal";
import { ToastStack } from "./components/ToastStack";
import { AgronomistChatbot } from "./components/AgronomistChatbot";

const HISTORY_STORAGE_KEY = "kisaansathi_history_v1";
const INIT_STORAGE_KEY = "kisaansathi_initialized_v1";
const LANG_STORAGE_KEY = "kisaansathi_lang_v1";
const PROVINCE_STORAGE_KEY = "kisaansathi_province_v1";
const THEME_STORAGE_KEY = "kisaansathi_theme_v1";

function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "roman_ur" || saved === "ur") {
      return saved;
    }
  } catch {
    // ignore
  }
  return "en";
}

function loadInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // ignore
  }
  return "dark";
}

function loadInitialProvince(): ProvinceId {
  try {
    const saved = localStorage.getItem(PROVINCE_STORAGE_KEY);
    if (
      saved === "Punjab" ||
      saved === "KP" ||
      saved === "Sindh" ||
      saved === "Balochistan" ||
      saved === "GB_AJK"
    ) {
      return saved;
    }
  } catch {
    // ignore
  }
  return "Punjab";
}

function loadInitialRecords(): ScanRecord[] {
  try {
    const initialized = localStorage.getItem(INIT_STORAGE_KEY);
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!initialized && !raw) {
      localStorage.setItem(INIT_STORAGE_KEY, "1");
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_HISTORY));
      return INITIAL_DEMO_HISTORY;
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as ScanRecord[];
    }
  } catch {
    return INITIAL_DEMO_HISTORY;
  }
  return [];
}

export default function App() {
  const [activeView, setActiveView] = useState<NavView>("overview");
  const [language, setLanguage] = useState<Language>(loadInitialLanguage);
  const [theme, setTheme] = useState<Theme>(loadInitialTheme);
  const [activeProvince, setActiveProvince] = useState<ProvinceId>(loadInitialProvince);
  const [selectedCrop, setSelectedCrop] = useState<CropId>("Wheat");
  const [doctorResetSignal, setDoctorResetSignal] = useState<number>(0);

  const [records, setRecords] = useState<ScanRecord[]>(loadInitialRecords);
  const [activeModalRecord, setActiveModalRecord] = useState<ScanRecord | null>(null);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  const t = TRANSLATIONS[language];

  // Sync RTL direction and lang attribute for Urdu
  useEffect(() => {
    const isRtl = language === "ur";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = isRtl ? "ur" : "en";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PROVINCE_STORAGE_KEY, activeProvince);
    } catch {
      // ignore
    }
  }, [activeProvince]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage quota overflow cleanly
    }
  }, [records]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (type: "success" | "error" | "info", title: string, description?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, title, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4600);
    },
    []
  );

  // Track real-world online/offline connectivity status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      notify(
        "success",
        TRANSLATIONS[language].toasts.onlineTitle,
        TRANSLATIONS[language].toasts.onlineDesc
      );
    };
    const handleOffline = () => {
      setIsOnline(false);
      notify(
        "info",
        TRANSLATIONS[language].toasts.offlineTitle,
        TRANSLATIONS[language].toasts.offlineDesc
      );
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [language, notify]);

  const handleSaveRecord = useCallback((record: ScanRecord) => {
    setRecords((prev) => [record, ...prev]);
  }, []);

  const handleDeleteRecord = useCallback(
    (id: string) => {
      setRecords((prev) => prev.filter((r) => r.id !== id));
      notify("info", TRANSLATIONS[language].toasts.recordDeletedTitle);
    },
    [language, notify]
  );

  const handleClearDemoData = useCallback(() => {
    setRecords((prev) => prev.filter((r) => !r.isDemo));
    notify("info", TRANSLATIONS[language].toasts.demoClearedTitle);
  }, [language, notify]);

  const handleRestoreDemoData = useCallback(() => {
    setRecords((prev) => {
      const existingIds = new Set(prev.map((r) => r.id));
      const toAdd = INITIAL_DEMO_HISTORY.filter((d) => !existingIds.has(d.id));
      return [...prev, ...toAdd];
    });
    notify("success", TRANSLATIONS[language].toasts.demoRestoredTitle);
  }, [language, notify]);

  const handleNewScan = () => {
    setActiveView("doctor");
    setDoctorResetSignal((n) => n + 1);
  };

  const handleStartScanWithCrop = (crop: CropId, province?: ProvinceId) => {
    setSelectedCrop(crop);
    if (province) setActiveProvince(province);
    setActiveView("doctor");
  };

  const handleOpenPlannerWithCrop = (crop: CropId, province?: ProvinceId) => {
    setSelectedCrop(crop);
    if (province) setActiveProvince(province);
    setActiveView("planner");
  };

  return (
    <div className="relative min-h-screen bg-[#F4F7F4] text-[#1E293B] transition-colors duration-300 dark:bg-[#0B1210] dark:text-slate-100">
      {/* Slowly Drifting Ambient Gradient Mesh Background */}
      <AmbientBackdrop />

      {/* Fixed Left Sidebar (desktop) + Compact Bottom Bar (mobile) */}
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        language={language}
        activeProvince={activeProvince}
        totalScans={records.length}
      />

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-screen flex-col pb-16 lg:pb-0 lg:ps-64">
        <Header
          activeView={activeView}
          language={language}
          onLanguageChange={setLanguage}
          theme={theme}
          onToggleTheme={toggleTheme}
          activeProvince={activeProvince}
          isOnline={isOnline}
          onNewScan={handleNewScan}
        />

        <main
          key={activeView}
          className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 sm:px-6 lg:px-8"
        >
          {activeView === "overview" && (
            <OverviewDashboard
              records={records}
              language={language}
              theme={theme}
              activeProvince={activeProvince}
              isOnline={isOnline}
              onProvinceChange={setActiveProvince}
              onViewReport={(rec) => setActiveModalRecord(rec)}
              onStartCropScan={handleNewScan}
              onOpenChatbot={() => setIsChatbotOpen(true)}
              onStartScanWithCrop={handleStartScanWithCrop}
              onOpenPlannerWithCrop={handleOpenPlannerWithCrop}
              onNavigateHistory={() => setActiveView("history")}
            />
          )}

          {activeView === "doctor" && (
            <CropDoctorView
              language={language}
              initialProvince={activeProvince}
              initialCrop={selectedCrop}
              resetSignal={doctorResetSignal}
              onProvinceChange={setActiveProvince}
              onSaveRecord={handleSaveRecord}
              onNotify={notify}
              isOnline={isOnline}
            />
          )}

          {activeView === "planner" && (
            <FertilizerPlannerView
              language={language}
              initialProvince={activeProvince}
              initialCrop={selectedCrop}
              onProvinceChange={setActiveProvince}
              onNotify={notify}
            />
          )}

          {activeView === "history" && (
            <ScanHistoryView
              records={records}
              language={language}
              onViewReport={(rec) => setActiveModalRecord(rec)}
              onDeleteRecord={handleDeleteRecord}
              onClearDemoData={handleClearDemoData}
              onRestoreDemoData={handleRestoreDemoData}
              onStartNewScan={handleNewScan}
              onNotify={notify}
            />
          )}
        </main>

        {/* Subtle Agronomic Disclaimer Footer */}
        <footer className="no-print glass-chrome border-t border-emerald-950/[0.07] dark:border-[#22C55E]/[0.12]">
          <div className="mx-auto flex max-w-[1380px] flex-col gap-1 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
            <p>{t.footerDisclaimer}</p>
            <p className="font-mono text-[11px] text-slate-400 whitespace-nowrap shrink-0 dark:text-slate-500">
              {t.appName} · {t.versionBadge}
            </p>
          </div>
        </footer>
      </div>

      {/* Saved Report Inspection Modal */}
      <ReportDetailModal
        record={activeModalRecord}
        language={language}
        isOnline={isOnline}
        onClose={() => setActiveModalRecord(null)}
      />

      {/* Floating KisaanSathi AI Chatbot (Drawer + Full View) */}
      <AgronomistChatbot
        isOpen={isChatbotOpen}
        onOpenChange={setIsChatbotOpen}
        language={language}
        activeProvince={activeProvince}
        isOnline={isOnline}
        onNotify={notify}
      />

      {/* Inline Toast Notifications */}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
