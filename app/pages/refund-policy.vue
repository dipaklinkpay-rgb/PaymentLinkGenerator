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
          Consumer Protection
        </span>
        <h1 class="text-3xl font-black text-white tracking-tight">Cancellation &amp; Refund Policy</h1>
        <p class="text-xs text-slate-500 font-mono">Last Updated: September 2026</p>
      </div>

      <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">1. Nature of Products &amp; Services</h2>
          <p>
            RazorpayBullet facilitates transactions for digital educational courses, e-books, downloadable digital resources, and professional online consultation sessions.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">2. Delivery Policy</h2>
          <p>
            Delivery of all purchased digital goods and services is executed immediately upon successful payment confirmation. Customers are automatically redirected to their designated access URL or sent an email receipt containing digital access instructions within minutes.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">3. Cancellation Policy</h2>
          <p>
            Since access to digital content and instant downloads is provisioned immediately upon transaction completion, cancellation requests prior to delivery are not applicable once the payment is completed. For scheduled live consultation sessions, cancellations must be requested at least 24 hours in advance by contacting support.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">4. Refund Eligibility &amp; Timeline</h2>
          <p>We believe in 100% fair and transparent customer satisfaction. Refunds will be approved under the following circumstances:</p>
          <ul class="list-disc pl-5 space-y-1 text-slate-400">
            <li><strong>Technical Failure:</strong> Payment was debited from your account, but you were not redirected or provided access to the purchased content.</li>
            <li><strong>Duplicate Charges:</strong> You were inadvertently charged more than once for the same transaction.</li>
            <li><strong>Defective Content:</strong> The delivered digital file or resource is broken, inaccessible, or significantly different from described.</li>
          </ul>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">5. How to Request a Refund</h2>
          <p>
            To initiate a refund request, please email <a href="mailto:support@paymentlinkgenerator.com" class="text-brand-400 underline font-mono">support@paymentlinkgenerator.com</a> within <strong>7 days</strong> of your transaction date with:
          </p>
          <ul class="list-disc pl-5 space-y-1 text-slate-400">
            <li>Your Full Name and Registered Email Address</li>
            <li>Razorpay Payment ID (e.g. <code class="text-brand-300">pay_xxxxxxxxxxxxxx</code>)</li>
            <li>A brief description of the issue encountered</li>
          </ul>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">6. Refund Processing Timeline</h2>
          <p>
            Once your refund request is verified and approved, it will be initiated immediately. Refunds are processed through the original payment method (Bank Account, UPI, or Card) and typically reflect within <strong>5 to 7 business days</strong> as per standard banking procedures.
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
          <NuxtLink to="/privacy-policy" class="hover:text-white transition">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-policy" class="hover:text-white transition text-brand-400">Refund Policy</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition">Contact Us</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
