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
          Legal Agreement
        </span>
        <h1 class="text-3xl font-black text-white tracking-tight">Terms &amp; Conditions</h1>
        <p class="text-xs text-slate-500 font-mono">Last Updated: September 2026</p>
      </div>

      <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">1. Introduction</h2>
          <p>
            Welcome to RazorpayBullet. By accessing our website, creating payment links, or purchasing digital products and services through our payment pages, you agree to comply with and be bound by these Terms and Conditions.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">2. Scope of Services &amp; Products</h2>
          <p>
            We provide digital payment checkout solutions, enabling customers to purchase digital content, educational courses, e-books, creative consultation services, and digital software tools. All transactions are securely processed in Indian Rupees (INR) through RBI-authorized payment aggregators (Razorpay).
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">3. Pricing &amp; Payments</h2>
          <p>
            All prices listed on payment checkout links are stated in INR (₹). We accept UPI (Google Pay, PhonePe, Paytm), debit and credit cards, and NetBanking. You agree to provide accurate and complete payment details when initiating any transaction.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">4. Digital Delivery of Content</h2>
          <p>
            Upon successful payment confirmation via our secure payment gateway, customers are immediately redirected to their designated digital delivery destination (such as digital download portals, private channels, or access pages). No physical delivery of goods is involved for digital orders.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">5. User Obligations</h2>
          <p>
            You agree not to use our platform or payment links for any unlawful, fraudulent, or restricted activities as defined by Indian law and RBI guidelines. Any unauthorized use will lead to immediate termination of access.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">6. Governing Law &amp; Jurisdiction</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in India.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-base font-bold text-white">7. Contact &amp; Grievances</h2>
          <p>
            For any queries or concerns regarding these terms, please contact our support team at <a href="mailto:support@paymentlinkgenerator.com" class="text-brand-400 underline">support@paymentlinkgenerator.com</a>.
          </p>
        </section>
      </div>
    </main>

    <!-- Compliant Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950/80 py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; 2026 RazorpayBullet. All rights reserved.</p>
        <div class="flex flex-wrap gap-4 font-medium">
          <NuxtLink to="/terms" class="hover:text-white transition text-brand-400">Terms & Conditions</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-white transition">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-policy" class="hover:text-white transition">Refund Policy</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition">Contact Us</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
