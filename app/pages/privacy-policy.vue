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
      <div class="space-y-2">
        <span class="text-xs font-bold text-brand-400 uppercase tracking-wider bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
          Data Security &amp; Protection
        </span>
        <h1 class="text-3xl font-black text-white tracking-tight">Privacy Policy</h1>
        <p class="text-xs text-slate-500 font-mono">Effective Date: September 2026</p>
      </div>

      <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">1. Information We Collect</h2>
          <p>
            When you make a payment through our checkout links or use our platform, we collect the necessary information required to process and verify your transaction:
          </p>
          <ul class="list-disc pl-5 space-y-1 text-slate-400">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Mobile / Contact Number</li>
            <li>Transaction details (Order ID, Payment ID, Timestamp, Amount)</li>
          </ul>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">2. Card &amp; Financial Information</h2>
          <p>
            We <strong>never</strong> store your credit/debit card numbers, CVVs, UPI PINs, or net banking passwords. All sensitive payment details are securely handled directly by Razorpay Payment Gateway, which is PCI-DSS Level 1 compliant and adheres to RBI guidelines with 256-bit SSL encryption.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">3. How We Use Your Information</h2>
          <p>We use the collected information exclusively to:</p>
          <ul class="list-disc pl-5 space-y-1 text-slate-400">
            <li>Process payments and deliver access to the purchased digital content/service</li>
            <li>Send payment confirmations, receipts, and order updates</li>
            <li>Prevent fraudulent transactions and comply with statutory legal requirements</li>
            <li>Provide customer support and resolve any transaction disputes</li>
          </ul>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">4. Data Storage &amp; Protection</h2>
          <p>
            Customer transaction logs are securely stored on Google Cloud Firebase Firestore with strict access controls and encrypted communication protocols. We do not sell, rent, or trade your personal information to third parties.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">5. Cookies &amp; Tracking</h2>
          <p>
            We use minimal, essential session cookies only to maintain user session state and guarantee payment security. No intrusive third-party ad tracking is implemented.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">6. Contact Our Privacy Officer</h2>
          <p>
            If you have questions regarding this Privacy Policy or wish to request data correction, please email us at <a href="mailto:support@paymentlinkgenerator.com" class="text-brand-400 underline">support@paymentlinkgenerator.com</a>.
          </p>
        </section>
      </div>
    </main>

    <!-- Compliant Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950/80 py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; 2026 RazorpayBullet. All rights reserved.</p>
        <div class="flex flex-wrap gap-4 font-medium">
          <NuxtLink to="/terms" class="hover:text-white transition">Terms & Conditions</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-white transition text-brand-400">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-policy" class="hover:text-white transition">Refund Policy</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition">Contact Us</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
