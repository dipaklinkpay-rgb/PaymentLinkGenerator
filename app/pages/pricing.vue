<template>
  <div class="min-h-screen bg-[#07090e] bg-grid-mesh text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
    <!-- Ambient glow -->
    <div class="fixed top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

    <!-- Top Navigation -->
    <header class="border-b border-slate-800/80 bg-[#07090e]/80 backdrop-blur-xl sticky top-0 z-30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center space-x-3">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-500/25">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="font-extrabold text-lg text-white tracking-tight">Razorpay<span class="text-brand-400">Bullet</span></span>
        </NuxtLink>
        <NuxtLink to="/" class="text-xs font-semibold text-slate-300 hover:text-white transition flex items-center space-x-1">
          <span>&larr; Back to Home</span>
        </NuxtLink>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div class="space-y-2 text-center">
        <span class="text-xs font-bold text-brand-400 uppercase tracking-wider bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
          Transparent Pricing
        </span>
        <h1 class="text-3xl font-black text-white tracking-tight">Products &amp; Services Catalog</h1>
        <p class="text-sm text-slate-400 max-w-xl mx-auto">
          Explore our range of digital courses, educational materials, and professional consultations with transparent pricing in INR.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <!-- Item 1 -->
        <div class="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div class="space-y-3">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
              Digital E-Book
            </span>
            <h3 class="text-lg font-bold text-white">Full-Stack Tech Guide</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Comprehensive handbook covering full-stack architecture, deployment, and practical programming workflows.
            </p>
            <div class="pt-2">
              <span class="text-3xl font-black text-emerald-400">₹499</span>
              <span class="text-xs text-slate-500 ml-1 font-mono">One-time purchase</span>
            </div>
            <ul class="text-xs text-slate-300 space-y-2 pt-2 border-t border-slate-800">
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Instant PDF &amp; EPUB Download</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Includes 50+ Source Code Examples</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Lifetime Updates</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Item 2 -->
        <div class="glass-panel p-6 rounded-3xl border border-brand-500/50 bg-gradient-to-b from-brand-950/20 to-slate-900/60 space-y-4 flex flex-col justify-between relative shadow-xl shadow-brand-500/10">
          <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
            Most Popular
          </div>
          <div class="space-y-3">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase">
              Masterclass Course
            </span>
            <h3 class="text-lg font-bold text-white">Web Development Masterclass</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Complete hands-on masterclass series with project source code, database architectures, and cloud deployment guides.
            </p>
            <div class="pt-2">
              <span class="text-3xl font-black text-white">₹1,499</span>
              <span class="text-xs text-slate-500 ml-1 font-mono">One-time fee</span>
            </div>
            <ul class="text-xs text-slate-300 space-y-2 pt-2 border-t border-slate-800">
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Full Course Access</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Private Student Community Access</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Digital Certificate of Completion</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Item 3 -->
        <div class="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div class="space-y-3">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase">
              1-on-1 Consultation
            </span>
            <h3 class="text-lg font-bold text-white">Technical Mentorship</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Personalized 1-on-1 technical advisory, code review, and project planning session via video conference.
            </p>
            <div class="pt-2">
              <span class="text-3xl font-black text-emerald-400">₹2,999</span>
              <span class="text-xs text-slate-500 ml-1 font-mono">Per session (60 mins)</span>
            </div>
            <ul class="text-xs text-slate-300 space-y-2 pt-2 border-t border-slate-800">
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>60-Minute Live Video Session</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Custom Architecture Roadmap</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-emerald-400 font-bold">&check;</span>
                <span>Follow-Up Email Support</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>

    <!-- Compliant Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950/80 py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; 2026 RazorpayBullet. All rights reserved.</p>
        <div class="flex flex-wrap gap-4 font-medium">
          <NuxtLink to="/pricing" class="hover:text-white transition text-brand-400">Pricing Catalog</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-white transition">Terms & Conditions</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-white transition">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-policy" class="hover:text-white transition">Refund Policy</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition">Contact Us</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
