export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-Start Soft Emerald / Sage Glow */}
      <div
        className="animate-drift-a absolute -top-32 start-[-8%] h-[30rem] w-[30rem] rounded-full opacity-70 blur-3xl dark:opacity-100"
        style={{
          background:
            "radial-gradient(circle at center, rgba(134, 239, 172, 0.34) 0%, rgba(187, 247, 208, 0.14) 48%, transparent 72%)",
        }}
      />
      <div
        className="animate-drift-a hidden dark:block absolute -top-28 start-[-6%] h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(34, 197, 94, 0.16) 0%, rgba(20, 83, 45, 0.10) 48%, transparent 72%)",
        }}
      />

      {/* Mid-End Sunlit Mint / Deep Teal Glow */}
      <div
        className="animate-drift-b absolute top-[22%] end-[-10%] h-[28rem] w-[28rem] rounded-full opacity-70 blur-3xl dark:hidden"
        style={{
          background:
            "radial-gradient(circle at center, rgba(167, 243, 208, 0.36) 0%, rgba(209, 250, 229, 0.14) 52%, transparent 74%)",
        }}
      />
      <div
        className="animate-drift-b hidden dark:block absolute top-[20%] end-[-8%] h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(20, 184, 166, 0.13) 0%, rgba(15, 118, 110, 0.07) 52%, transparent 74%)",
        }}
      />

      {/* Bottom-Center Warm Harvest Gold Glow */}
      <div
        className="animate-drift-c absolute bottom-[-14%] start-[26%] h-[26rem] w-[28rem] rounded-full opacity-65 blur-3xl dark:hidden"
        style={{
          background:
            "radial-gradient(circle at center, rgba(253, 230, 138, 0.30) 0%, rgba(254, 243, 199, 0.12) 50%, transparent 72%)",
        }}
      />
      <div
        className="animate-drift-c hidden dark:block absolute bottom-[-16%] start-[28%] h-[26rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(245, 158, 11, 0.10) 0%, rgba(180, 83, 9, 0.05) 50%, transparent 72%)",
        }}
      />
    </div>
  );
}
