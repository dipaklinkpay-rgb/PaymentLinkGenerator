<template>
  <div class="min-h-screen bg-[#07090e] bg-grid-mesh text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
    <!-- Ambient glowing backgrounds -->
    <div class="fixed top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
    <div class="fixed bottom-10 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

    <!-- Top Navigation Header -->
    <header class="sticky top-0 z-30 border-b border-slate-800/80 bg-[#07090e]/80 backdrop-blur-xl">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-500/25">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <span class="font-extrabold text-lg text-white tracking-tight">Razorpay<span class="text-brand-400">Bullet</span></span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wide">
                Portal
              </span>
            </div>
            <p class="text-[11px] text-slate-400 font-medium hidden sm:block">Permanent Payment Links &bull; Custom Customer Redirection</p>
          </div>
        </div>

        <!-- System Status & Controls -->
        <div class="flex items-center space-x-3">
          <!-- Gateway Status Pill -->
          <div 
            @click="showConfigModal = true"
            class="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition text-xs"
          >
            <span class="w-2 h-2 rounded-full" :class="systemStatus.razorpay?.active ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'" />
            <span class="text-slate-300 font-medium">
              Razorpay: {{ systemStatus.razorpay?.active ? (systemStatus.razorpay.mode === 'live' ? 'Live' : 'Test') : 'Sandbox' }}
            </span>
            <span class="text-slate-600">&bull;</span>
            <span class="w-2 h-2 rounded-full" :class="systemStatus.firebase?.active ? 'bg-emerald-400' : 'bg-cyan-400'" />
            <span class="text-slate-300 font-medium">
              Firestore: {{ systemStatus.firebase?.active ? 'Cloud' : 'Local DB' }}
            </span>
          </div>

          <!-- Setup Guide Button -->
          <button 
            @click="showConfigModal = true"
            class="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 transition flex items-center space-x-1.5"
          >
            <svg class="w-3.5 h-3.5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Credentials / Setup</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Metrics Overview -->
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Metric 1: Total Links -->
        <div class="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Permanent Links</span>
            <div class="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
          </div>
          <div class="text-2xl font-black text-white">{{ stats.totalLinks }}</div>
          <p class="text-[11px] text-slate-500 mt-1">Reusable payment links</p>
        </div>

        <!-- Metric 2: Total Revenue -->
        <div class="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Revenue</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="text-2xl font-black text-emerald-400">₹{{ stats.totalRevenue.toLocaleString('en-IN') }}</div>
          <p class="text-[11px] text-slate-500 mt-1">Collected across all links</p>
        </div>

        <!-- Metric 3: Total Customers Paid -->
        <div class="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Paid Customers</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="text-2xl font-black text-white">{{ stats.totalPayments }}</div>
          <p class="text-[11px] text-slate-500 mt-1">Successful transactions</p>
        </div>

        <!-- Metric 4: Firestore Synced -->
        <div class="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Storage Engine</span>
            <div class="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
            </div>
          </div>
          <div class="text-2xl font-black" :class="systemStatus.firebase?.active ? 'text-emerald-400' : 'text-cyan-300'">
            {{ systemStatus.firebase?.active ? 'Firestore' : 'Local File' }}
          </div>
          <p class="text-[11px] text-slate-500 mt-1">Live customer database</p>
        </div>
      </section>

      <!-- Main Creation Section & Links -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        <!-- Left: Streamlined Creation Form -->
        <section class="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800/80 space-y-6">
          <div class="flex items-center space-x-3 pb-4 border-b border-slate-800/80">
            <div class="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold">
              +
            </div>
            <div>
              <h2 class="font-bold text-white text-base">Create Constant Link</h2>
              <p class="text-xs text-slate-400">Reusable link with no expiration</p>
            </div>
          </div>

          <form @submit.prevent="handleCreateLink" class="space-y-4">
            <!-- Title -->
            <div>
              <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Link Title / Product Name <span class="text-rose-400">*</span>
              </label>
              <input
                v-model="createForm.title"
                type="text"
                required
                placeholder="e.g. Masterclass Enrollment / E-Book"
                class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition"
              />
            </div>

            <!-- Amount (INR) -->
            <div>
              <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Fixed Amount (₹ INR) <span class="text-rose-400">*</span>
              </label>
              <div class="relative">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">₹</span>
                <input
                  v-model.number="createForm.amount"
                  type="number"
                  required
                  min="1"
                  step="any"
                  placeholder="499"
                  class="w-full pl-8 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm font-mono focus:outline-none focus:border-brand-500 transition"
                />
              </div>
            </div>

            <!-- Redirection URL -->
            <div>
              <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Redirection / Success Target URL <span class="text-rose-400">*</span>
              </label>
              <input
                v-model="createForm.redirectUrl"
                type="url"
                required
                placeholder="https://example.com/access-granted"
                class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm font-mono focus:outline-none focus:border-brand-500 transition"
              />
              <p class="text-[11px] text-slate-500 mt-1">
                Customers will be automatically redirected here right after payment is paid.
              </p>
            </div>

            <!-- Optional: Custom Slug -->
            <div>
              <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Custom URL Slug <span class="text-[10px] text-slate-500 font-normal">(Optional)</span>
              </label>
              <div class="flex items-center">
                <span class="text-xs text-slate-500 font-mono bg-slate-900 px-3 py-2.5 rounded-l-xl border border-r-0 border-slate-800">/pay/</span>
                <input
                  v-model="createForm.customSlug"
                  type="text"
                  placeholder="masterclass-2026"
                  class="flex-1 px-3 py-2.5 rounded-r-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-brand-500 transition"
                />
              </div>
            </div>

            <!-- Optional: Description -->
            <div>
              <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Description <span class="text-[10px] text-slate-500 font-normal">(Optional)</span>
              </label>
              <textarea
                v-model="createForm.description"
                rows="2"
                placeholder="Details shown to customer on the payment checkout page..."
                class="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-brand-500 transition resize-none"
              ></textarea>
            </div>

            <!-- Form Error Banner -->
            <div v-if="formError" class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
              {{ formError }}
            </div>

            <!-- Submit CTA -->
            <button
              type="submit"
              :disabled="creating"
              class="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-500/25 transition disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <div v-if="creating" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{{ creating ? 'Creating Link...' : 'Generate Permanent Link' }}</span>
            </button>
          </form>
        </section>

        <!-- Right: Active Constant Links List -->
        <section class="lg:col-span-2 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="font-bold text-white text-base">Your Active Constant Links</h2>
              <p class="text-xs text-slate-400">Share these links anywhere — unlimited customers can pay anytime</p>
            </div>
            <button
              @click="loadLinks"
              :disabled="loadingLinks"
              class="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition"
              title="Refresh links"
            >
              <svg class="w-4 h-4" :class="{ 'animate-spin': loadingLinks }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>

          <!-- Loading state -->
          <div v-if="loadingLinks && links.length === 0" class="glass-panel rounded-3xl p-12 text-center text-slate-400 space-y-3">
            <div class="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p class="text-sm">Fetching constant payment links...</p>
          </div>

          <!-- Empty state -->
          <div v-else-if="links.length === 0" class="glass-panel rounded-3xl p-12 text-center text-slate-400 border border-slate-800/80 space-y-3">
            <div class="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-400 flex items-center justify-center mx-auto">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-white">No Constant Links Yet</h3>
            <p class="text-xs max-w-sm mx-auto text-slate-400">
              Create your first permanent link using the form on the left. Set an amount and a redirect URL, and share the link with your audience!
            </p>
          </div>

          <!-- List of Constant Links -->
          <div v-else class="space-y-4">
            <div
              v-for="link in links"
              :key="link.id"
              class="glass-panel rounded-2xl p-5 border border-slate-800/80 hover:border-slate-700/80 transition space-y-4 relative overflow-hidden"
            >
              <!-- Link Header -->
              <div class="flex items-start justify-between">
                <div>
                  <div class="flex items-center space-x-2">
                    <h3 class="font-bold text-white text-base">{{ link.title }}</h3>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      PERMANENT
                    </span>
                  </div>
                  <p v-if="link.description" class="text-xs text-slate-400 mt-0.5">{{ link.description }}</p>
                </div>
                <!-- Amount Pill -->
                <div class="text-right">
                  <div class="text-xl font-black text-emerald-400">₹{{ link.amount?.toLocaleString('en-IN') }}</div>
                  <span class="text-[10px] text-slate-500 font-mono">Fixed Amount</span>
                </div>
              </div>

              <!-- Shareable Link & Action Buttons -->
              <div class="p-3 rounded-xl bg-slate-900 border border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div class="flex items-center space-x-2 min-w-0 flex-1">
                  <span class="text-xs text-slate-500 font-mono">Public URL:</span>
                  <a
                    :href="link.publicUrl"
                    target="_blank"
                    class="text-xs text-brand-400 hover:text-brand-300 font-mono truncate hover:underline"
                  >
                    {{ link.publicUrl }}
                  </a>
                </div>

                <div class="flex items-center space-x-2 shrink-0">
                  <!-- Copy Button -->
                  <button
                    @click="copyToClipboard(link.publicUrl, link.id)"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1"
                    :class="copiedId === link.id ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'"
                  >
                    <svg v-if="copiedId === link.id" class="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>{{ copiedId === link.id ? 'Copied!' : 'Copy Link' }}</span>
                  </button>

                  <!-- QR Code Button -->
                  <button
                    @click="openQrModal(link)"
                    class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    title="View QR Code"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  </button>

                  <!-- Open Page Button -->
                  <a
                    :href="link.publicUrl"
                    target="_blank"
                    class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    title="Open checkout page"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <!-- Footer: Redirection Info & Customer Transactions Stats -->
              <div class="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-1 gap-2">
                <div class="flex items-center space-x-2 truncate max-w-sm">
                  <span class="text-slate-500 font-semibold">Redirects to:</span>
                  <span class="text-slate-300 font-mono truncate" :title="link.redirectUrl">{{ link.redirectUrl }}</span>
                </div>

                <div class="flex items-center space-x-3">
                  <!-- Stats pill -->
                  <div class="flex items-center space-x-2 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800">
                    <span class="text-emerald-400 font-bold font-mono">₹{{ (link.totalRevenue || 0).toLocaleString('en-IN') }}</span>
                    <span class="text-slate-600">&bull;</span>
                    <span class="text-white font-semibold">{{ link.paymentCount || 0 }} Paid</span>
                  </div>

                  <!-- View Customers Button -->
                  <button
                    @click="openTransactionsModal(link)"
                    class="px-3 py-1 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-semibold transition flex items-center space-x-1"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>View Customers</span>
                  </button>

                  <!-- Delete Link Button -->
                  <button
                    @click="confirmDeleteLink(link)"
                    class="p-1 rounded-lg text-slate-500 hover:text-rose-400 transition"
                    title="Delete link"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>

    <!-- Customers / Transactions Modal -->
    <div v-if="selectedLinkForTx" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div class="w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700 shadow-2xl space-y-5 max-h-[85vh] flex flex-col">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 class="font-bold text-white text-base">Customers Who Paid</h3>
            <p class="text-xs text-slate-400 font-mono">{{ selectedLinkForTx.title }} (₹{{ selectedLinkForTx.amount }})</p>
          </div>
          <button @click="selectedLinkForTx = null" class="text-slate-400 hover:text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Transactions content -->
        <div class="flex-1 overflow-y-auto space-y-3 pr-1">
          <div v-if="loadingTransactions" class="py-12 text-center text-slate-400 space-y-2">
            <div class="w-7 h-7 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p class="text-xs">Loading customer transactions...</p>
          </div>

          <div v-else-if="transactions.length === 0" class="py-12 text-center text-slate-400 space-y-2">
            <p class="text-sm font-semibold text-slate-300">No Customers Paid Yet</p>
            <p class="text-xs">Share your link to start collecting payments.</p>
          </div>

          <div
            v-else
            v-for="tx in transactions"
            :key="tx.id"
            class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2"
          >
            <div class="flex items-center justify-between">
              <div class="font-bold text-white text-sm">{{ tx.customer?.name }}</div>
              <div class="text-emerald-400 font-mono font-bold text-sm">₹{{ tx.amount }}</div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-400">
              <div>Email: <span class="text-slate-300 font-mono">{{ tx.customer?.email }}</span></div>
              <div>Phone: <span class="text-slate-300 font-mono">{{ tx.customer?.phone }}</span></div>
              <div>Payment ID: <span class="text-brand-400 font-mono">{{ tx.razorpayPaymentId }}</span></div>
              <div>Date: <span class="text-slate-300">{{ formatDate(tx.paidAt || tx.createdAt) }}</span></div>
            </div>
          </div>
        </div>

        <button
          @click="selectedLinkForTx = null"
          class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
        >
          Close
        </button>
      </div>
    </div>

    <!-- QR Code Modal -->
    <div v-if="qrModalLink" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div class="w-full max-w-sm glass-panel rounded-3xl p-6 border border-slate-700 shadow-2xl text-center space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-slate-800">
          <h3 class="font-bold text-white text-sm">Scan to Pay</h3>
          <button @click="qrModalLink = null" class="text-slate-400 hover:text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="bg-white p-4 rounded-2xl inline-block shadow-xl">
          <img :src="qrCodeUrl" alt="QR Code" class="w-48 h-48 mx-auto" />
        </div>
        <div>
          <h4 class="font-bold text-white text-sm truncate">{{ qrModalLink.title }}</h4>
          <p class="text-emerald-400 font-mono font-bold text-base mt-0.5">₹{{ qrModalLink.amount }}</p>
          <p class="text-xs text-slate-400 mt-2 font-mono truncate px-4">{{ qrModalLink.publicUrl }}</p>
        </div>
        <button
          @click="qrModalLink = null"
          class="w-full py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition"
        >
          Done
        </button>
      </div>
    </div>

    <!-- Setup / Configuration Guide Modal -->
    <div v-if="showConfigModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div class="w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 class="font-bold text-white text-base">Configuration & Credentials Guide</h3>
          </div>
          <button @click="showConfigModal = false" class="text-slate-400 hover:text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="space-y-4 text-xs text-slate-300">
          <!-- Active Status Highlights -->
          <div class="grid grid-cols-2 gap-3">
            <div class="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div class="text-slate-400 font-semibold mb-1">Razorpay Engine</div>
              <div class="font-mono text-sm" :class="systemStatus.razorpay?.active ? 'text-emerald-400' : 'text-amber-400'">
                {{ systemStatus.razorpay?.active ? `Active (${systemStatus.razorpay.mode})` : 'Sandbox Simulator' }}
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div class="text-slate-400 font-semibold mb-1">Firestore Persistence</div>
              <div class="font-mono text-sm" :class="systemStatus.firebase?.active ? 'text-emerald-400' : 'text-cyan-400'">
                {{ systemStatus.firebase?.active ? 'Cloud Firestore' : 'Local In-Memory DB' }}
              </div>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-slate-200 mb-2">Connecting Live Razorpay & Firebase Firestore</h4>
            <p class="text-slate-400 mb-3 leading-relaxed">
              In your Vercel Project Settings &rarr; Environment Variables (or local <code class="text-brand-300 bg-slate-900 px-1.5 py-0.5 rounded font-mono">.env</code>):
            </p>
            <pre class="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] text-brand-300 overflow-x-auto leading-relaxed select-all">
RAZORPAY_KEY_ID=rzp_test_YourKeyId
RAZORPAY_KEY_SECRET=YourRazorpaySecret
FIREBASE_PROJECT_ID=paymentlink-generator
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@...iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
APP_URL=https://payment-link-generator-six.vercel.app
</pre>
          </div>
        </div>

        <button
          @click="showConfigModal = false"
          class="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition"
        >
          Got it
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import QRCode from 'qrcode'

interface ConstantLink {
  id: string
  title: string
  description?: string
  amount: number
  redirectUrl: string
  publicUrl: string
  createdAt: string
  totalRevenue: number
  paymentCount: number
}

const systemStatus = ref({
  razorpay: { active: false, mode: 'mock', keyId: null as string | null },
  firebase: { active: false, mode: 'in_memory_fallback', projectId: null as string | null }
})

const links = ref<ConstantLink[]>([])
const loadingLinks = ref(false)
const creating = ref(false)
const formError = ref('')
const copiedId = ref('')
const showConfigModal = ref(false)

const createForm = ref({
  title: '',
  amount: undefined as number | undefined,
  redirectUrl: '',
  customSlug: '',
  description: ''
})

const selectedLinkForTx = ref<ConstantLink | null>(null)
const transactions = ref<any[]>([])
const loadingTransactions = ref(false)

const qrModalLink = ref<ConstantLink | null>(null)
const qrCodeUrl = ref('')

const stats = computed(() => {
  const totalLinks = links.value.length
  let totalRevenue = 0
  let totalPayments = 0

  for (const l of links.value) {
    totalRevenue += l.totalRevenue || 0
    totalPayments += l.paymentCount || 0
  }

  return {
    totalLinks,
    totalRevenue,
    totalPayments
  }
})

onMounted(async () => {
  await Promise.all([
    fetchSystemStatus(),
    loadLinks()
  ])
})

async function fetchSystemStatus() {
  try {
    const res: any = await $fetch('/api/system/status')
    if (res?.success) {
      systemStatus.value = res
    }
  } catch (err) {
    console.warn('Could not fetch system status:', err)
  }
}

async function loadLinks() {
  loadingLinks.value = true
  try {
    const res: any = await $fetch('/api/payment-links')
    if (res?.success && Array.isArray(res.links)) {
      links.value = res.links
    }
  } catch (err) {
    console.error('Failed to load links:', err)
  } finally {
    loadingLinks.value = false
  }
}

async function handleCreateLink() {
  formError.value = ''

  if (!createForm.value.title.trim()) {
    formError.value = 'Please enter a title for the payment link'
    return
  }

  if (!createForm.value.amount || createForm.value.amount <= 0) {
    formError.value = 'Please enter a valid amount in INR'
    return
  }

  if (!createForm.value.redirectUrl.trim()) {
    formError.value = 'Please enter a redirection target URL'
    return
  }

  creating.value = true

  try {
    const res: any = await $fetch('/api/payment-links', {
      method: 'POST',
      body: {
        title: createForm.value.title.trim(),
        amount: createForm.value.amount,
        redirectUrl: createForm.value.redirectUrl.trim(),
        customSlug: createForm.value.customSlug ? createForm.value.customSlug.trim() : undefined,
        description: createForm.value.description.trim()
      }
    })

    if (res?.success && res.data) {
      // Prepend newly created link
      links.value.unshift(res.data)

      // Reset form
      createForm.value = {
        title: '',
        amount: undefined,
        redirectUrl: '',
        customSlug: '',
        description: ''
      }
    }
  } catch (err: any) {
    formError.value = err?.data?.statusMessage || err?.message || 'Failed to generate link'
  } finally {
    creating.value = false
  }
}

async function copyToClipboard(url: string, id: string) {
  try {
    await navigator.clipboard.writeText(url)
    copiedId.value = id
    setTimeout(() => {
      if (copiedId.value === id) copiedId.value = ''
    }, 2000)
  } catch {
    // fallback
  }
}

async function openQrModal(link: ConstantLink) {
  qrModalLink.value = link
  try {
    qrCodeUrl.value = await QRCode.toDataURL(link.publicUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff'
      }
    })
  } catch (err) {
    console.error('Failed to generate QR:', err)
  }
}

async function openTransactionsModal(link: ConstantLink) {
  selectedLinkForTx.value = link
  loadingTransactions.value = true
  transactions.value = []
  try {
    const res: any = await $fetch(`/api/payment-links/${link.id}/transactions`)
    if (res?.success && Array.isArray(res.data)) {
      transactions.value = res.data
    }
  } catch (err) {
    console.error('Failed to load transactions:', err)
  } finally {
    loadingTransactions.value = false
  }
}

async function confirmDeleteLink(link: ConstantLink) {
  if (!confirm(`Are you sure you want to delete the payment link "${link.title}"?`)) {
    return
  }

  try {
    const res: any = await $fetch(`/api/payment-links/${link.id}`, {
      method: 'DELETE'
    })
    if (res?.success) {
      links.value = links.value.filter(l => l.id !== link.id)
    }
  } catch (err: any) {
    alert(err?.data?.statusMessage || err?.message || 'Failed to delete link')
  }
}

function formatDate(iso: string) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch {
    return iso
  }
}
</script>
