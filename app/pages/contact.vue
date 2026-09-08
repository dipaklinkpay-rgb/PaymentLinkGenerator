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
    <main class="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div class="space-y-3 text-center sm:text-left">
        <span class="text-xs font-bold text-brand-400 uppercase tracking-wider bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
          Support & Inquiry
        </span>
        <h1 class="text-3xl font-black text-white tracking-tight">Contact Us</h1>
        <p class="text-sm text-slate-400">
          Have questions about our digital products, payment orders, or services? Reach out to our team below.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <!-- Contact Card 1 -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div class="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="font-bold text-white text-base">Email Support</h3>
          <p class="text-xs text-slate-400">For payment receipts, refunds, and general queries:</p>
          <a href="mailto:support@paymentlinkgenerator.com" class="text-sm font-mono text-brand-400 hover:underline block">
            support@paymentlinkgenerator.com
          </a>
          <p class="text-[11px] text-slate-500">Response time: Within 24 business hours</p>
        </div>

        <!-- Contact Card 2 -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h3 class="font-bold text-white text-base">Phone & Helpline</h3>
          <p class="text-xs text-slate-400">Available Monday to Saturday:</p>
          <p class="text-sm font-mono text-emerald-400">+91 98765 43210</p>
          <p class="text-[11px] text-slate-500">Operating Hours: 10:00 AM - 6:00 PM IST</p>
        </div>

        <!-- Operating Address -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3 sm:col-span-2">
          <div class="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 class="font-bold text-white text-base">Registered Business Information</h3>
          <p class="text-xs text-slate-300 leading-relaxed">
            <strong>Business Entity:</strong> RazorpayBullet Digital Services<br />
            <strong>Location:</strong> India<br />
            <strong>Official Website:</strong> https://payment-link-generator-six.vercel.app/
          </p>
          <p class="text-xs text-slate-400 pt-2 border-t border-slate-800/80">
            For payment dispute resolutions or technical support regarding instant links, please reference your 14-character Razorpay Payment ID (e.g. <code class="text-brand-300">pay_xxxxxxxxxxxxxx</code>).
          </p>
        </div>
      </div>
    </main>

    <!-- Compliant Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950/80 py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; 2026 RazorpayBullet. All rights reserved.</p>
        <div class="flex flex-wrap gap-4 font-medium">
          <NuxtLink to="/terms" class="hover:text-white transition">Terms & Conditions</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-white transition">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-policy" class="hover:text-white transition">Refund Policy</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition text-brand-400">Contact Us</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
