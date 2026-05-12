export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Instagram Story Scheduler
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Schedule Instagram Stories{" "}
          <span className="text-[#58a6ff]">in Bulk</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Upload story templates, set posting schedules, and auto-generate variations — all in one place. Save hours every week.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $12/mo
        </a>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#8b949e]">
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">Bulk Upload</div>
            Import dozens of story templates at once and manage them from a single dashboard.
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">Auto-Schedule</div>
            Set recurring posting times and let cron jobs handle the rest automatically.
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">Variations</div>
            Use template variables to generate unique story variations from a single design.
          </li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-3 mb-8">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited story templates</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Automated scheduling via cron</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Bulk template variations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Instagram Basic Display API</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Priority email support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Start Scheduling Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">How does bulk scheduling work?</h3>
            <p className="text-[#8b949e] text-sm">Upload your story templates, define posting times, and our cron engine automatically publishes them to Instagram at the scheduled intervals — no manual action needed.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">What are template variables?</h3>
            <p className="text-[#8b949e] text-sm">You can embed placeholders like {"{{name}}"} or {"{{offer}}"} in your story designs. The template engine replaces them with custom values to generate unique variations at scale.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">Do I need a business Instagram account?</h3>
            <p className="text-[#8b949e] text-sm">You need an Instagram account connected via the Instagram Basic Display API. Both personal and business accounts are supported for scheduling and posting stories.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
