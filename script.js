// 1. Live Nepal Clock (UTC+5:45)
function updateNepalClock() {
  const el = document.getElementById('nepalTime');
  if (!el) return;
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    el.textContent = formatted;
  } catch {
    el.textContent = 'UTC+5:45';
  }
}
updateNepalClock();
setInterval(updateNepalClock, 30000);

// 2. Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 3. Hero Interactive Screen Switcher
const heroMainImg = document.getElementById('heroMainImg');
const heroPreviewLabel = document.getElementById('heroPreviewLabel');
document.querySelectorAll('.mini-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mini-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (heroMainImg) {
      heroMainImg.src = btn.dataset.img;
      heroMainImg.dataset.full = btn.dataset.img;
      heroMainImg.dataset.caption = btn.dataset.label;
    }
    if (heroPreviewLabel) heroPreviewLabel.textContent = btn.dataset.label;
  });
});

// 4. Problem -> Solution Interactive Matcher
const SOLUTIONS = {
  website: {
    badge: 'PROVEN PROOF: FULL-STACK WEBSITES + LIVE CLOUD APPS',
    timeline: 'Typical Delivery: 1 – 3 Weeks',
    title: 'Complete Custom Websites Built End-to-End—Both Frontend UI & Scalable Backend',
    desc: 'Not just static templates—I engineer complete, production-ready websites with modern responsive frontends (React, TypeScript, Tailwind) backed by secure custom APIs, SQL/cloud databases, authentication, and full admin dashboards.',
    deliverables: [
      'Custom responsive Frontend UI designed for desktop & mobile conversion',
      'Full Backend architecture (Node.js / Express / NestJS / SQL Server / Cloudflare)',
      'Role-based Admin Dashboard, user auth, forms, payments & email alerts',
      'Live cloud hosting, SSL security, automated backups & 100% code ownership',
    ],
    img: 'assets/5millionstores-showcase.png',
    caption: '5Million Stores — Live Full-Stack E-Commerce Website + Mobile App',
    preset: 'website',
  },
  erp: {
    badge: 'PROVEN PROOF: ACCOUNTINGSOFT + BYAPARKHATA',
    timeline: 'Typical Delivery: 2 – 4 Weeks',
    title: 'Turn Slow Spreadsheets Into a Real-Time Cloud Accounting & Inventory System',
    desc: 'With 5+ years supporting real financial institutions and building my own full-stack double-entry ERP, I architect accurate business software right away—no guesswork on debits, credits, fiscal closings, or stock valuation.',
    deliverables: [
      'Double-entry Chart of Accounts, Vouchers & Approval Queues',
      'Inventory batches, FIFO/Weighted Average valuation, POS & BOM',
      'Real-time P&L, Balance Sheet, Trial Balance & Excel/PDF exports',
      'Custom currency, tax/VAT rules, role permissions & AI insights',
    ],
    img: 'assets/accountingsoft-dashboard.png',
    caption: 'AccountingSoft — Real Midnight Glass Dashboard UI',
    preset: 'erp',
  },
  marketplace: {
    badge: 'PROVEN PROOF: 5MILLION STORES (LIVE E-COMMERCE WEBSITE + APP)',
    timeline: 'Typical Delivery: 3 – 5 Weeks',
    title: 'Launch Your Own E-Commerce Website + Companion Mobile Shopping App Without 30% Commissions',
    desc: 'Already built and launched in production at 5millionstores.com—working seamlessly as both a full-stack e-commerce website (Frontend + Backend) and a companion Flutter mobile app with 4 role portals (Customer, Seller, Delivery Rider & Super Admin).',
    deliverables: [
      'Live full-stack e-commerce website (product catalog, cart, checkout & Group Cart)',
      'Companion Flutter mobile shopping app synced in real time with the web store',
      'Seller/Merchant portal, KYC verification, live Socket.IO chat & Leaflet delivery maps',
      'Super Admin analytics console, automated SQL backups & OTA mobile updates',
    ],
    img: 'assets/5millionstores-showcase.png',
    caption: '5Million Stores — Live E-Commerce Website + Mobile Shopping App',
    preset: 'marketplace',
  },
  microfinance: {
    badge: 'PROVEN PROOF: MADHURAM ERP (LIVE CLOUD + ANDROID)',
    timeline: 'Typical Delivery: 2 – 4 Weeks',
    title: 'Modernize Saving Groups, SACCOs & Microfinance Operations in the Cloud',
    desc: 'Replace paper passbooks and fragile local installs with a multi-tenant cloud & native Android platform designed specifically for member savings, lending, EMI schedules, and regulatory compliance.',
    deliverables: [
      'Multi-tenant Cloudflare / SQL backend with isolated branch/group data',
      'Pooled savings, automated EMI/interest & Member Credit Scoring (300–900)',
      'Portfolio-at-Risk (PAR), Loan Loss Provisioning & double-entry ledger',
      '80mm thermal POS receipts, bilingual UI & GitHub Actions OTA app updates',
    ],
    img: 'assets/madhuram-showcase.png',
    caption: 'MadhuRam Financial ERP — Cloud SaaS & Native Android',
    preset: 'microfinance',
  },
  mvp: {
    badge: 'PROVEN PROOF: 4 END-TO-END SHIPPED SYSTEMS',
    timeline: 'First Prototype: 5–7 Days · Launch: 2–4 Weeks',
    title: 'Go From Startup Idea to Live Cloud Web + Mobile MVP Fast',
    desc: 'Designed for founders and SMB owners who want working screens—not endless agency delays. Combining modern AI-assisted engineering with battle-tested cloud deployment and database architecture.',
    deliverables: [
      'Clickable cloud prototype within 5–7 days to validate with real users',
      'Clean React / TypeScript + Node.js / SQL / Cloudflare stack',
      'Optional companion Flutter or Kotlin Android app with auto-updates',
      '100% source code ownership, clean documentation & post-launch support',
    ],
    img: 'assets/byaparkhata-showcase.png',
    caption: 'Rapid Cloud MVP Delivery — Web & Mobile Engineering',
    preset: 'mvp',
  },
};

function renderSolution(key) {
  const data = SOLUTIONS[key];
  if (!data) return;
  document.getElementById('solBadge').textContent = data.badge;
  document.getElementById('solTimeline').textContent = data.timeline;
  document.getElementById('solTitle').textContent = data.title;
  document.getElementById('solDesc').textContent = data.desc;
  const list = document.getElementById('solDeliverables');
  list.innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join('');
  const img = document.getElementById('solImg');
  img.src = data.img;
  img.dataset.full = data.img;
  img.dataset.caption = data.caption;
  document.getElementById('solQuoteBtn').dataset.preset = data.preset;
}

document.querySelectorAll('.sol-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sol-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderSolution(tab.dataset.sol);
  });
});

// 5. Project Filter Tabs
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.dataset.filter;
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      card.classList.toggle('hidden', selected !== 'all' && !categories.includes(selected));
    });
  });
});

// 6. Interactive Live Project Cost & Timeline Estimator
let currentEstimateSummary = {};

function recalcEstimate() {
  const typeBtn = document.querySelector('#estTypeGroup .est-chip.active');
  const platBtn = document.querySelector('#estPlatformGroup .est-chip.active');
  const addons = Array.from(document.querySelectorAll('#estAddonsGroup .est-chip.active'));
  if (!typeBtn || !platBtn) return;

  let baseCost = Number(typeBtn.dataset.cost) + Number(platBtn.dataset.cost);
  let baseWeeks = Number(typeBtn.dataset.weeks) + Number(platBtn.dataset.weeks);
  const addonNames = [];

  addons.forEach((a) => {
    baseCost += Number(a.dataset.cost);
    baseWeeks += Number(a.dataset.weeks);
    addonNames.push(a.dataset.name);
  });

  const lowCost = Math.max(150, Math.round((baseCost * 0.85) / 50) * 50);
  const highCost = Math.max(lowCost + 100, Math.round((baseCost * 1.25) / 50) * 50);
  const lowWeeks = Math.max(1, Math.round(baseWeeks));
  const highWeeks = Math.max(lowWeeks + 1, Math.ceil(baseWeeks * 1.4));

  const priceText = `$${lowCost.toLocaleString()} – $${highCost.toLocaleString()}`;
  const timeText = `${lowWeeks} – ${highWeeks} Weeks`;

  document.getElementById('estPriceRange').textContent = priceText;
  document.getElementById('estTimelineText').textContent = timeText;

  currentEstimateSummary = {
    typeVal: typeBtn.dataset.val,
    typeName: typeBtn.dataset.name,
    platformName: platBtn.dataset.name,
    addons: addonNames,
    priceText,
    timeText,
  };

  const waText = encodeURIComponent(
    `Hi Niranjan! I used your portfolio estimator:\n` +
    `• Project: ${typeBtn.dataset.name}\n` +
    `• Platform: ${platBtn.dataset.name}\n` +
    `• Modules: ${addonNames.length ? addonNames.join(', ') : 'Core Scope'}\n` +
    `• Estimated Range: ${priceText} (${timeText})\n\n` +
    `I'd like to discuss this project!`
  );
  const waBtn = document.getElementById('estWhatsappBtn');
  if (waBtn) waBtn.href = `https://wa.me/9779824285129?text=${waText}`;
}

function bindSingleSelect(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.est-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.est-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      recalcEstimate();
    });
  });
}
bindSingleSelect('estTypeGroup');
bindSingleSelect('estPlatformGroup');

document.querySelectorAll('#estAddonsGroup .est-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    recalcEstimate();
  });
});

function selectPresetAndScrollToEstimator(presetKey) {
  const target = document.querySelector(`#estTypeGroup .est-chip[data-val="${presetKey}"]`);
  if (target) {
    document.querySelectorAll('#estTypeGroup .est-chip').forEach((b) => b.classList.remove('active'));
    target.classList.add('active');
    recalcEstimate();
  }
  document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('solQuoteBtn')?.addEventListener('click', (e) => {
  selectPresetAndScrollToEstimator(e.currentTarget.dataset.preset || 'erp');
});

document.getElementById('applyEstimateBtn')?.addEventListener('click', () => {
  const details = document.getElementById('projectDetails');
  const typeSel = document.getElementById('projectType');
  if (typeSel && currentEstimateSummary.typeName) {
    const match = Array.from(typeSel.options).find((o) =>
      o.value.toLowerCase().includes(currentEstimateSummary.typeVal)
    );
    if (match) typeSel.value = match.value;
  }
  if (details) {
    details.value =
      `Estimated Scope from Portfolio Calculator:\n` +
      `- Project: ${currentEstimateSummary.typeName}\n` +
      `- Platform: ${currentEstimateSummary.platformName}\n` +
      `- Modules: ${currentEstimateSummary.addons?.join(', ') || 'Core Scope'}\n` +
      `- Estimate: ${currentEstimateSummary.priceText} (${currentEstimateSummary.timeText})\n\n` +
      `Additional notes about my business: `;
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  document.getElementById('clientName')?.focus();
});

recalcEstimate();

// 7. Interactive Case Study Modal
const CASE_STUDIES = {
  madhuram: {
    kicker: 'CASE STUDY · LIVE MULTI-TENANT FINTECH SAAS',
    title: 'MadhuRam — Community Saving Group & Cooperative Financial ERP',
    subtitle: 'Cloudflare Workers + D1 Multi-Tenant SaaS & Native Kotlin Android App with OTA Auto-Updates',
    images: [{ label: 'System Overview & Modules', src: 'assets/madhuram-showcase.png' }],
    challenge:
      'Saving-credit groups (20–30+ members) and local cooperatives struggled with manual paper registers, complex monthly interest/EMI calculations, profit distribution disputes, and outdated desktop installations. MadhuRam moves the entire financial lifecycle to an isolated multi-tenant cloud backend with offline-capable native Android clients.',
    tags: ['Kotlin', 'Jetpack Compose', 'Room DB', 'TypeScript', 'Cloudflare Workers & D1', 'MSSQL', 'GitHub Actions OTA'],
    modules: [
      'Pooled member savings, loan demand queue, EMI/Sankada engine & welfare fund',
      'Member Credit Score (300–900), PAR & Loan Loss Provisioning (LLP)',
      'Double-entry general ledger, Bank Reconciliation (BRS) & voucher reversal',
      'Bikram Sambat (BS/AD) fiscal closing, COPOMIS & IRD e-TDS reports',
      '80mm thermal POS receipts, bilingual EN/NP toggle & GitHub Actions OTA updates',
    ],
    liveUrl: 'https://madhuram-api.madhuram.workers.dev',
    liveLabel: 'Open Live Cloud App ↗',
    preset: 'microfinance',
  },
  fiveMillion: {
    kicker: 'CASE STUDY · LIVE E-COMMERCE WEBSITE + MOBILE SHOPPING APP',
    title: '5Million Stores — Full-Stack E-Commerce Website & Mobile Shopping App',
    subtitle: 'Live Online Shopping Website (Frontend + Backend) Paired With a Companion Flutter Android App',
    images: [{ label: 'E-Commerce Website & Mobile Architecture', src: 'assets/5millionstores-showcase.png' }],
    challenge:
      'Local merchants and shops lose 25–30% margins to third-party aggregator apps. 5Million Stores delivers an owned, full-stack e-commerce ecosystem—running as both a live multi-vendor shopping website (5millionstores.com) and a synced Flutter mobile shopping app connecting Buyers, Sellers, Delivery Riders, and Super Admins in real time.',
    tags: ['React 19', 'TypeScript', 'Node.js & Express', 'Flutter Mobile App', 'SQL Server', 'Socket.IO', 'Leaflet Maps', 'Cloudflare Tunnel'],
    modules: [
      'Full-stack e-commerce website (Frontend + Backend) with multi-shop catalog, cart & Group Cart',
      'Companion Flutter mobile shopping app letting customers browse, chat & order seamlessly on mobile',
      'Seller / Merchant dashboard with inventory/menu management, KYC verification & live Socket.IO chat',
      'Delivery Rider portal with Leaflet interactive delivery route maps & order lifecycle updates',
      'Super Admin analytics console, automated SQL Server backups, HTTP/2 mobile failover & OTA updates',
    ],
    liveUrl: 'https://5millionstores.com',
    liveLabel: 'Visit Live Website (5millionstores.com) ↗',
    preset: 'marketplace',
  },
  accounting: {
    kicker: 'CASE STUDY · ENTERPRISE ACCOUNTING & INVENTORY ERP',
    title: 'AccountingSoft (Ledger AI Enterprise)',
    subtitle: 'Full-Stack Double-Entry ERP, Inventory, POS, Manufacturing BOM & Google Gemini AI Analyst',
    images: [
      { label: 'Executive Financial Dashboard', src: 'assets/accountingsoft-dashboard.png' },
      { label: 'Double-Entry Journal Voucher', src: 'assets/accountingsoft-journal.png' },
    ],
    challenge:
      'Growing trading, retail, and manufacturing businesses outgrow Excel quickly—yet legacy desktop ERPs feel slow and rigid. AccountingSoft combines strict double-entry financial integrity with a sleek Midnight Glass web interface, drag-and-drop report designers, and an AI Financial Analyst.',
    tags: ['React 19', 'TypeScript', 'Node.js / Express', 'NestJS & Prisma', 'SQL Server', 'C# Service', 'Google Gemini AI'],
    modules: [
      'Hierarchical Chart of Accounts, Subledgers & strict balanced Voucher Entry',
      'Voucher Approval Queue, Bank Auto-Reconciliation & Post-Dated Cheque (PDC) Vault',
      'FIFO & Weighted Average Inventory Valuation, Manufacturing BOM & Retail POS',
      'Fixed Asset Register, Payroll, Balance Sheet, P&L, Trial Balance & General Ledger',
      'Custom Report & Dashboard Designers, Excel Export & Google Gemini AI Analyst',
    ],
    liveUrl: '',
    liveLabel: '',
    preset: 'erp',
  },
  byapar: {
    kicker: 'CASE STUDY · CLOUD RETAIL & WHOLESALE KHATA',
    title: 'ByaparKhata — Cloud Digital Ledger & Stock App',
    subtitle: 'Zero-Friction Cloud Billing, Credit (Udhar) Book & Wholesale Stock Tracking',
    images: [{ label: 'Product Overview', src: 'assets/byaparkhata-showcase.png' }],
    challenge:
      'Small general stores and wholesalers rarely adopt heavy accounting suites—they need instant daily billing, crystal-clear customer/supplier credit balances, and stock counts accessible from both phone and PC without worrying about backups.',
    tags: ['Cloud Native', 'Full-Stack Web', 'Business Accounting', 'Auto-Updating', 'Rapid Prototyping'],
    modules: [
      'Fast daily retail & wholesale billing workflow designed for shopkeepers',
      'Customer & supplier credit (udhar) ledger with instant balance snapshots',
      'Wholesale & retail inventory visibility across devices',
      'Cloud-first auto-updating architecture eliminating manual local backups',
    ],
    liveUrl: '',
    liveLabel: '',
    preset: 'erp',
  },
};

const caseModal = document.getElementById('caseModal');
let activeCasePreset = 'erp';

function openCaseModal(key) {
  const cs = CASE_STUDIES[key];
  if (!cs || !caseModal) return;
  activeCasePreset = cs.preset;
  document.getElementById('caseKicker').textContent = cs.kicker;
  document.getElementById('caseTitle').textContent = cs.title;
  document.getElementById('caseSubtitle').textContent = cs.subtitle;
  document.getElementById('caseChallenge').textContent = cs.challenge;
  document.getElementById('caseTags').innerHTML = cs.tags.map((t) => `<span>${t}</span>`).join('');
  document.getElementById('caseModules').innerHTML = cs.modules.map((m) => `<li>${m}</li>`).join('');

  const mainImg = document.getElementById('caseMainImg');
  mainImg.src = cs.images[0].src;
  const thumbs = document.getElementById('caseThumbs');
  if (cs.images.length > 1) {
    thumbs.innerHTML = cs.images
      .map((im, idx) => `<button type="button" class="${idx === 0 ? 'active' : ''}" data-src="${im.src}">${im.label}</button>`)
      .join('');
    thumbs.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        thumbs.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        mainImg.src = b.dataset.src;
      });
    });
  } else {
    thumbs.innerHTML = '';
  }

  const liveLink = document.getElementById('caseLiveLink');
  if (cs.liveUrl) {
    liveLink.style.display = 'inline-flex';
    liveLink.href = cs.liveUrl;
    liveLink.textContent = cs.liveLabel;
  } else {
    liveLink.style.display = 'none';
  }

  caseModal.classList.add('open');
  caseModal.setAttribute('aria-hidden', 'false');
}

function closeCaseModal() {
  if (!caseModal) return;
  caseModal.classList.remove('open');
  caseModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.open-case-btn').forEach((btn) => {
  btn.addEventListener('click', () => openCaseModal(btn.dataset.case));
});
document.getElementById('caseClose')?.addEventListener('click', closeCaseModal);
caseModal?.addEventListener('click', (e) => {
  if (e.target === caseModal) closeCaseModal();
});
document.getElementById('caseBuildSimilarBtn')?.addEventListener('click', () => {
  closeCaseModal();
  selectPresetAndScrollToEstimator(activeCasePreset);
});

// 8. FAQ Accordion
document.querySelectorAll('.faq-q').forEach((q) => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    q.setAttribute('aria-expanded', String(isOpen));
  });
});

// 9. Copy Email & Dual Contact Form (Email + WhatsApp)
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'niranjansarraf79@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = '✓ Copied!';
      setTimeout(() => { copyEmailBtn.textContent = 'Copy Email'; }, 2200);
    } catch {
      window.location.href = 'mailto:' + email;
    }
  });
}

function buildInquiryText() {
  const name = (document.getElementById('clientName')?.value || '').trim() || 'Prospective Client';
  const email = (document.getElementById('clientEmail')?.value || '').trim();
  const contact = (document.getElementById('clientContact')?.value || '').trim();
  const type = document.getElementById('projectType')?.value || 'Custom Software';
  const budget = document.getElementById('projectBudget')?.value || 'Flexible';
  const details = (document.getElementById('projectDetails')?.value || '').trim();
  let timezone = 'Unknown';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
  } catch {}
  return { name, email, contact, type, budget, details, timezone };
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

function showFormStatus(type, htmlMsg) {
  const box = document.getElementById('formStatus');
  if (!box) return;
  box.className = `form-status show ${type}`;
  box.innerHTML = htmlMsg;
}

document.getElementById('inquiryForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (document.getElementById('formHoney')?.value) return;

  const data = buildInquiryText();
  const submitBtn = document.getElementById('submitBriefBtn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Inquiry...';
  }

  try {
    const res = await fetch('https://formsubmit.co/ajax/niranjansarraf79@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        _replyto: data.email,
        whatsapp_or_linkedin: data.contact || 'Not provided',
        project_category: data.type,
        estimated_budget: data.budget,
        client_timezone: data.timezone,
        message: data.details,
        _subject: `New Portfolio Inquiry: ${data.type} (${data.budget}) — ${data.name}`,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const json = await res.json().catch(() => ({}));
    if (res.ok && (json.success === 'true' || json.success === true || !json.error)) {
      showFormStatus(
        'success',
        `<strong>✓ Inquiry sent directly to Niranjan!</strong> Thank you, ${escapeHtml(data.name)}. Expect a reply at <strong>${escapeHtml(data.email)}</strong> within 12 hours—or <a href="https://wa.me/9779824285129" target="_blank" rel="noopener noreferrer">chat immediately on WhatsApp ↗</a>.`
      );
      e.target.reset();
    } else {
      throw new Error(json.message || 'Submission requires direct email fallback');
    }
  } catch {
    const subject = encodeURIComponent(`Project Inquiry: ${data.type} (${data.budget}) — ${data.name}`);
    const body = encodeURIComponent(
      `Hi Niranjan,\n\nName / Company: ${data.name}\nEmail: ${data.email}\nWhatsApp / LinkedIn: ${data.contact || 'N/A'}\nTimezone: ${data.timezone}\nProject Type: ${data.type}\nTarget Budget: ${data.budget}\n\nProject Details:\n${data.details}`
    );
    showFormStatus(
      'error',
      `Direct web send was blocked by browser privacy settings. Click to send instantly via <a href="mailto:niranjansarraf79@gmail.com?subject=${subject}&body=${body}">Email</a> or click <strong>Send via WhatsApp ↗</strong> below.`
    );
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry Directly →';
    }
  }
});

document.getElementById('sendBriefWhatsappBtn')?.addEventListener('click', () => {
  const { name, email, contact, type, budget, details } = buildInquiryText();
  const msg = encodeURIComponent(
    `Hi Niranjan! I'm ${name}${email ? ` (${email})` : ''}.\n` +
    `${contact ? `• Contact: ${contact}\n` : ''}` +
    `• Project: ${type}\n` +
    `• Budget: ${budget}\n` +
    `• Brief: ${details || 'Would like to discuss my requirements.'}`
  );
  window.open(`https://wa.me/9779824285129?text=${msg}`, '_blank', 'noopener,noreferrer');
});

// 10. Image Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Preview';
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.clickable-preview').forEach((el) => {
  el.addEventListener('click', () => openLightbox(el.dataset.full || el.src, el.dataset.caption || el.alt));
});
document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeCaseModal();
  }
});
