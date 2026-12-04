import { pakistanCities } from './cities'

const flagshipPosts = [
  {
    slug: 'fbr-tier-1-pos-integration-guide-pakistani-pharmacies',
    category: 'FBR & Compliance',
    title: 'Complete Guide to FBR Tier-1 E-Invoicing for Pharmacies in Pakistan',
    excerpt:
      'What Tier-1 retail pharmacies need on every thermal receipt, how USIN and FBR QR verification work, and how to stay compliant even when internet drops.',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-28',
    readTime: '6 min read',
    author: 'Ease Pharma Compliance Team',
    takeaways: [
      'Every Tier-1 pharmacy invoice must carry a unique FBR Invoice Number (USIN) and scannable QR code.',
      'Offline-capable POS systems queue invoices locally during broadband outages and sync fiscal numbers once reconnected.',
      'Your thermal receipt header should clearly display your Drug Sale License (DSL) and supervising pharmacist PMDC number.',
    ],
    sections: [
      {
        heading: 'Why Tier-1 pharmacies need native FBR integration',
        body: [
          'Under the FBR Point of Sale Integration Rules 2020, qualifying retail pharmacies must transmit real-time sales data and print a verifiable FBR QR code and USIN on every customer slip. Relying on manual end-of-day uploads or separate middleware creates reconciliation mismatches and slows down counter checkout.',
          'When FBR integration is built directly into the pharmacy POS, fiscalization happens in milliseconds as the cashier presses F12 to collect payment—without extra clicks or separate browser tabs.',
        ],
      },
      {
        heading: 'What must appear on an 80mm pharmacy thermal receipt',
        body: [
          'A compliant Pakistani pharmacy receipt combines tax transparency with DRAP traceability. Alongside itemized medicine names, strip/box quantities, batch numbers, and expiry dates, your receipt should print your store Drug Sale License (Form 9 or Form 10), pharmacist PMDC registration, the FBR USIN, and the verification QR code.',
        ],
      },
      {
        heading: 'Handling internet outages without stopping the counter',
        body: [
          'Load-shedding and fiber cuts are a daily reality for community pharmacies. Ease Pharma issues an offline-safe local sequence while internet is unavailable, keeps printing receipts without blocking customers, and automatically transmits queued invoices to FBR as soon as connectivity returns.',
        ],
      },
    ],
  },
  {
    slug: 'fefo-vs-fifo-pharmacy-expiry-management',
    category: 'Inventory & FEFO',
    title: 'FEFO vs FIFO: How Pharmacies Cut Expiry Losses by 80%',
    excerpt:
      'Why standard retail FIFO fails for medicines, and how automatic First-Expired, First-Out batch selection protects your pharmacy margin.',
    publishedAt: '2026-11-10',
    updatedAt: '2026-11-20',
    readTime: '5 min read',
    author: 'Ease Pharma Product Team',
    takeaways: [
      'Distributor deliveries do not always arrive in chronological expiry order—older batches often arrive after newer ones.',
      'FEFO forces the counter POS to pick the nearest valid expiry batch automatically at billing.',
      'Tracking 90, 60, and 30-day expiry windows gives you time to return near-expiry stock to suppliers.',
    ],
    sections: [
      {
        heading: 'Why FIFO breaks down at a pharmacy counter',
        body: [
          'In general retail, First-In, First-Out (FIFO) assumes the oldest stock on your shelf is also the first to spoil. In pharmaceuticals, two deliveries of the same antibiotic from different distributors can have completely different expiry dates. A box received today might expire four months sooner than a box received last month.',
          'If your POS uses FIFO—or worse, lets cashiers sell without batch tracking—short-expiry stock gets buried at the back of the rack until it is past the supplier return window.',
        ],
      },
      {
        heading: 'How automatic FEFO works in daily billing',
        body: [
          'With FEFO enabled in Ease Pharma, every Goods Received Note (GRN) records the exact batch code and expiry date. At the counter, when a cashier scans or searches a medicine, the POS automatically selects the valid batch with the earliest expiry date and shows its rack location.',
        ],
      },
      {
        heading: 'Acting on 90, 60, and 30-day expiry windows',
        body: [
          'Most distributors require 60 to 90 days notice for expiry returns or credit notes. Ease Pharma groups upcoming expiries into clear 30, 60, and 90-day buckets so pharmacy owners can return slow-moving packs early instead of absorbing 100% write-offs.',
        ],
      },
    ],
  },
  {
    slug: 'migrate-from-legacy-desktop-to-cloud-pos',
    category: 'Cloud Migration',
    title: 'How to Migrate from Legacy Desktop Software to a Cloud Pharmacy POS in One Afternoon',
    excerpt:
      'A step-by-step checklist for moving your medicine catalog, batch stock, and opening balances off legacy desktop software without halting counter sales.',
    publishedAt: '2026-11-02',
    updatedAt: '2026-11-15',
    readTime: '5 min read',
    author: 'Ease Pharma Onboarding Team',
    takeaways: [
      'You do not need to re-type thousands of SKUs—export your raw stock and item master directly from your existing desktop POS or Excel.',
      'Verify total inventory valuation and batch expiry dates in a staging preview before switching counters.',
      'Run the new cloud POS alongside standard thermal printers and USB barcode scanners with zero new hardware.',
    ],
    sections: [
      {
        heading: 'Why pharmacies outgrow legacy desktop POS',
        body: [
          'Desktop-bound software locks your business data to a single back-office PC. Owners cannot check live margins from home, multi-branch stock transfers require manual spreadsheets, and a hard-drive crash risks years of purchase history.',
        ],
      },
      {
        heading: 'Three-step afternoon migration checklist',
        body: [
          'First, export your current stock and item list from your existing desktop software or Excel as a CSV or spreadsheet. Second, upload the raw file to Ease Pharma—our team maps medicine names, salts, pack sizes, batch numbers, and trade/retail prices automatically.',
          'Third, review your stock count and valuation summary, connect your existing 80mm thermal printer and USB scanner, and start billing the same afternoon.',
        ],
      },
    ],
  },
  {
    slug: 'digital-patient-khata-pharmacy-credit-control',
    category: 'Pharmacy Growth',
    title: 'Managing Patient Khata Without Losing Cash Flow: Credit Limits & WhatsApp Reminders',
    excerpt:
      'Neighborhood pharmacies rely on trust and regular chronic patients. Here is how to digitize Khata credit without awkward counter conversations.',
    publishedAt: '2026-10-24',
    updatedAt: '2026-11-05',
    readTime: '4 min read',
    author: 'Ease Pharma Product Team',
    takeaways: [
      'Paper Khata notebooks hide overdue balances and miss itemized medicine details.',
      'Automated credit limits alert cashiers at the POS before a balance grows too large.',
      'Itemized WhatsApp statements build trust with families managing monthly chronic prescriptions.',
    ],
    sections: [
      {
        heading: 'The hidden cost of paper Khata registers',
        body: [
          'Community pharmacies in Pakistan often extend credit to trusted families and elderly patients on monthly blood pressure or diabetes regimens. When those entries live in a paper register, cashiers forget to record partial payments, patients dispute old totals without itemized bills, and owners have no visibility into total receivables.',
        ],
      },
      {
        heading: 'Setting clear credit limits inside your POS',
        body: [
          'In Ease Pharma, every Khata customer has a configurable credit limit (for example Rs 5,000 or Rs 15,000). When a bill pushes the balance near or over the cap, the counter screen shows a clear warning so staff can request a partial payment via cash or Raast QR.',
        ],
      },
    ],
  },
  {
    slug: 'drap-cold-chain-and-controlled-drug-register-compliance',
    category: 'FBR & Compliance',
    title: 'Staying Audit-Ready for DRAP: Cold-Chain Logs & Controlled-Drug Registers',
    excerpt:
      'How to replace manual clipboards and handwritten registers with automatic digital logs captured right at dispensing.',
    publishedAt: '2026-10-12',
    updatedAt: '2026-10-29',
    readTime: '5 min read',
    author: 'Ease Pharma Compliance Team',
    takeaways: [
      'Capturing prescribing doctor PMDC numbers at checkout eliminates end-of-day register writing.',
      'Timestamped refrigerator temperature logs protect insulin, vaccines, and biologics.',
      'Digital audit exports let you answer DRAP inspector requests in seconds.',
    ],
    sections: [
      {
        heading: 'Automating controlled-drug dispensing logs',
        body: [
          'Handwritten narcotic and psychotropic registers are slow to maintain during peak evening hours and easy to misplace. When your POS flags scheduled items automatically, the pharmacist captures the doctor PMDC number and patient details right inside the billing flow.',
        ],
      },
      {
        heading: 'Cold-chain accountability from intake to receipt',
        body: [
          'For refrigerated stock like insulin pens and vaccines, Ease Pharma logs storage temperature at intake and prints cold-chain verification on the patient receipt—giving both inspectors and patients confidence in storage integrity.',
        ],
      },
    ],
  },
]

const cityTopicTemplates = [
  {
    key: 'fbr-tier-1-pos',
    category: 'FBR & Compliance',
    title: (c) => `FBR Tier-1 POS Integration for Pharmacies in ${c.name}`,
    excerpt: (c) =>
      `How medical stores and pharmacies in ${c.name} (${c.province}) automate FBR USIN and QR receipts with offline-safe billing.`,
    readTime: '5 min read',
    focus: (c) => `FBR Tier-1 fiscalization and 80mm QR thermal printing for retail pharmacies in ${c.hub}`,
    benefit: 'every invoice receives a verified USIN automatically—even during broadband drops',
  },
  {
    key: 'fefo-expiry-control',
    category: 'Inventory & FEFO',
    title: (c) => `How ${c.name} Pharmacies Cut Expiry Losses with FEFO Batch Control`,
    excerpt: (c) =>
      `Stop losing margin to expired strips in ${c.name}. Enforce First-Expired, First-Out batch dispatch and 30/60/90-day distributor return alerts.`,
    readTime: '5 min read',
    focus: (c) => `automatic FEFO batch selection and near-expiry tracking across ${c.name} pharmacy counters`,
    benefit: 'cashiers always dispense the nearest valid expiry batch first and catch slow-moving packs early',
  },
  {
    key: 'offline-cloud-pos',
    category: 'Counter & Billing',
    title: (c) => `Offline-First Cloud Pharmacy POS Software in ${c.name}`,
    excerpt: (c) =>
      `Keep billing during load-shedding and internet outages in ${c.name} while syncing live sales and stock to your phone.`,
    readTime: '4 min read',
    focus: (c) => `load-shedding resilient offline billing with real-time cloud sync in ${c.name}`,
    benefit: 'counters never freeze when fiber drops and owners see live margins remotely',
  },
  {
    key: 'loose-tablet-strip-billing',
    category: 'Counter & Billing',
    title: (c) => `Loose-Tablet & Strip Proration Billing for ${c.name} Medical Stores`,
    excerpt: (c) =>
      `Switch between box, strip, and individual tablets in one keystroke (Alt+U) with exact fractional stock deduction in ${c.name}.`,
    readTime: '4 min read',
    focus: (c) => `box, strip, and loose-tablet dispensing workflows for busy counters in ${c.hub}`,
    benefit: 'fractional inventory stays accurate without manual calculator math at the counter',
  },
  {
    key: 'patient-khata-software',
    category: 'Pharmacy Growth',
    title: (c) => `Digital Patient Udhaar Khata Software for Pharmacies in ${c.name}`,
    excerpt: (c) =>
      `Replace paper credit notebooks in ${c.name} with configurable patient credit limits, itemized ledgers, and WhatsApp balance statements.`,
    readTime: '4 min read',
    focus: (c) => `chronic patient credit tracking and WhatsApp refill reminders for ${c.name} community pharmacies`,
    benefit: 'regular families get transparent itemized statements while pharmacies protect cash flow',
  },
  {
    key: 'drap-compliance-logs',
    category: 'FBR & Compliance',
    title: (c) => `DRAP Inspection & Controlled-Drug Register Guide for ${c.name} Pharmacies`,
    excerpt: (c) =>
      `Stay audit-ready in ${c.name} (${c.province}) with digital PMDC prescription logs, Drug Sale License headers, and cold-chain temperature tracking.`,
    readTime: '5 min read',
    focus: (c) => `DRAP compliance, Form 9/10 receipt headers, and cold-chain logs in ${c.name}`,
    benefit: 'controlled-drug and insulin logs are captured automatically during checkout',
  },
  {
    key: 'raast-qr-payments',
    category: 'Counter & Billing',
    title: (c) => `Accepting Raast QR, PayPak & Mobile Wallets at ${c.name} Pharmacies`,
    excerpt: (c) =>
      `Reconcile Cash, Raast P2M, EasyPaisa, JazzCash, and 1Link card settlements per shift in ${c.name} without drawer shortages.`,
    readTime: '4 min read',
    focus: (c) => `digital payment reconciliation and blind-close cash shifts in ${c.name}`,
    benefit: 'every digital transfer and cash drawer total reconciles cleanly at shift handover',
  },
  {
    key: 'multi-branch-pharmacy',
    category: 'Pharmacy Growth',
    title: (c) => `Managing Multi-Branch Pharmacy Chains & Storehouses in ${c.name}`,
    excerpt: (c) =>
      `Centralize procurement, inter-branch batch transfers, and margin analytics across outlets in ${c.name} and ${c.province}.`,
    readTime: '5 min read',
    focus: (c) => `multi-outlet stock transfers and centralized Control Tower reporting across ${c.name}`,
    benefit: 'owners track branch revenue, stock valuation, and expiry exposure from one screen',
  },
  {
    key: 'cloud-migration-guide',
    category: 'Cloud Migration',
    title: (c) => `Upgrading from Legacy Desktop POS to Cloud Software in ${c.name}`,
    excerpt: (c) =>
      `Move your medicine catalog, batch expiry dates, and supplier balances in ${c.name} to Ease Pharma in a single afternoon.`,
    readTime: '5 min read',
    focus: (c) => `zero-downtime CSV and Excel data migration for pharmacies across ${c.hub}`,
    benefit: 'stores go live the same afternoon with zero manual SKU re-entry',
  },
  {
    key: 'zento-ai-reordering',
    category: 'Inventory & FEFO',
    title: (c) => `AI Demand Forecasting & Smart Reordering for ${c.name} Pharmacies`,
    excerpt: (c) =>
      `How Zento AI helps ${c.name} medical stores predict weekly distributor orders and spot slow-moving inventory before expiry.`,
    readTime: '4 min read',
    focus: (c) => `automated purchase order drafting and salt-substitute search for ${c.name} teams`,
    benefit: 'pharmacists reduce stockouts on fast movers and avoid over-ordering slow stock',
  },
  {
    key: 'salt-generic-search',
    category: 'Counter & Billing',
    title: (c) => `Instant Salt & Generic Substitute Search for ${c.name} Counters`,
    excerpt: (c) =>
      `Never turn away a prescription when a brand is short in ${c.name}. Search by generic formula, rack code, or barcode in milliseconds.`,
    readTime: '4 min read',
    focus: (c) => `50,000+ medicine database and generic salt lookup in ${c.name}`,
    benefit: 'counter staff offer accurate generic alternatives and retain every walk-in patient',
  },
  {
    key: 'grn-supplier-ledger',
    category: 'Inventory & FEFO',
    title: (c) => `GRN Intake, Bonus Units & Distributor Ledgers in ${c.name}`,
    excerpt: (c) =>
      `Record distributor invoices with batch numbers, bonus strips, trade discounts, and payable balances accurately in ${c.name}.`,
    readTime: '5 min read',
    focus: (c) => `Goods Received Notes (GRN) and supplier payable reconciliation in ${c.name}`,
    benefit: 'every purchase invoice updates batch cost, retail MRP, and distributor khata together',
  },
  {
    key: 'hospital-opd-dispensary',
    category: 'Pharmacy Growth',
    title: (c) => `Hospital OPD Dispensary & Clinic Pharmacy Software in ${c.name}`,
    excerpt: (c) =>
      `High-speed prescription dispensing, role-based staff permissions, and batch traceability for hospital pharmacies in ${c.name}.`,
    readTime: '5 min read',
    focus: (c) => `OPD pharmacy queue speed and controlled dispensing workflows in ${c.name}`,
    benefit: 'dispensaries process peak clinic hours without billing bottlenecks or stock leakage',
  },
  {
    key: 'shift-cash-reconciliation',
    category: 'Pharmacy Growth',
    title: (c) => `Preventing Counter Shrinkage & Cash Variance in ${c.name} Pharmacies`,
    excerpt: (c) =>
      `Use blind shift closes, discount PIN overrides, and user-level audit trails to protect profits at ${c.name} counters.`,
    readTime: '4 min read',
    focus: (c) => `cashier shift accountability and discount audit logs across ${c.hub}`,
    benefit: 'owners catch unauthorized discounts and cash discrepancies at every shift change',
  },
  {
    key: 'google-drive-backups',
    category: 'FBR & Compliance',
    title: (c) => `Automated Encrypted Google Drive Backups for ${c.name} Pharmacies`,
    excerpt: (c) =>
      `Why ${c.name} pharmacy owners keep nightly encrypted snapshots in their own Google Drive instead of trusting single local hard drives.`,
    readTime: '4 min read',
    focus: (c) => `cloud data ownership and disaster-proof pharmacy backups in ${c.name}`,
    benefit: 'your entire sales, Khata, and batch history stays safe even if a counter PC fails',
  },
  {
    key: 'thermal-printer-hardware',
    category: 'Counter & Billing',
    title: (c) => `Best 80mm Thermal Printers & Barcode Scanners for ${c.name} Pharmacies`,
    excerpt: (c) =>
      `Run Ease Pharma on existing Windows PCs, Android tablets, USB barcode scanners, and 58mm/80mm thermal printers in ${c.name}.`,
    readTime: '4 min read',
    focus: (c) => `zero hardware lock-in and standard USB/Bluetooth POS setup in ${c.name}`,
    benefit: 'pharmacies upgrade software without replacing working printers or scanners',
  },
  {
    key: 'cold-chain-insulin-vaccines',
    category: 'FBR & Compliance',
    title: (c) => `Cold-Chain Temperature Tracking for Insulin & Vaccines in ${c.name}`,
    excerpt: (c) =>
      `Log refrigerator temperatures at intake and print cold-chain status on receipts for patients in ${c.name} (${c.province}).`,
    readTime: '4 min read',
    focus: (c) => `refrigerated medicine storage compliance during hot summers in ${c.name}`,
    benefit: 'temperature logs stay timestamped and audit-ready for every cold-chain batch',
  },
  {
    key: 'whatsapp-refill-reminders',
    category: 'Pharmacy Growth',
    title: (c) => `Boosting Repeat Revenue with WhatsApp Refill Reminders in ${c.name}`,
    excerpt: (c) =>
      `Turn one-time prescription buyers in ${c.name} into loyal monthly patients with automated chronic refill follow-ups.`,
    readTime: '4 min read',
    focus: (c) => `chronic disease refill retention for pharmacies in ${c.hub}`,
    benefit: 'patients reorder blood pressure, diabetes, and cardiac refills from your store every month',
  },
  {
    key: 'drap-recall-batch-lock',
    category: 'Inventory & FEFO',
    title: (c) => `Instant DRAP Batch Recall Locking Across Counters in ${c.name}`,
    excerpt: (c) =>
      `Lock recalled medicine batches in one click across every counter and branch in ${c.name} so no restricted strip is dispensed.`,
    readTime: '4 min read',
    focus: (c) => `rapid batch quarantine and recall compliance in ${c.name}`,
    benefit: 'recalled batches are blocked immediately at every terminal before checkout',
  },
]

function buildCityPost(city, tpl, idx) {
  const day = String((idx % 28) + 1).padStart(2, '0')
  const month = idx % 2 === 0 ? '11' : '10'
  return {
    slug: `${tpl.key}-${city.slug}`,
    category: tpl.category,
    city: city.name,
    province: city.province,
    title: tpl.title(city),
    excerpt: tpl.excerpt(city),
    publishedAt: `2026-${month}-${day}`,
    updatedAt: `2026-12-01`,
    readTime: tpl.readTime,
    author: 'Ease Pharma Editorial Team',
    takeaways: [
      `Built specifically for retail pharmacies, medical stores, and dispensaries in ${city.name} (${city.province}).`,
      `Focuses on ${tpl.focus(city)}.`,
      `Ensures ${tpl.benefit}, with zero manual spreadsheets.`,
    ],
    sections: [
      {
        heading: `Why pharmacies in ${city.name} need modern cloud workflows`,
        body: [
          `Community pharmacies and medical stores serving ${city.hub} in ${city.name} handle high evening prescription volume alongside strict FBR Tier-1 and DRAP compliance expectations. Legacy desktop tools trap store data on a single back-office PC and slow down counter staff during rush hours.`,
          `Ease Pharma is designed around ${tpl.focus(city)}, ensuring that ${tpl.benefit}.`,
        ],
      },
      {
        heading: `How Ease Pharma solves this for ${city.name} stores`,
        body: [
          `With keyboard-first shortcuts (F1 search, Alt+U box-to-strip proration, F12 checkout), automatic FEFO batch selection, and offline-first billing during broadband or power interruptions, your counter team in ${city.name} bills faster from day one.`,
          `Owners get live visibility across every counter and branch from their phone, backed by nightly encrypted backups to their own Google Drive and same-afternoon data migration from existing Excel or desktop records.`,
        ],
      },
    ],
  }
}

const programmaticPosts = pakistanCities.flatMap((city, cIdx) =>
  cityTopicTemplates.map((tpl, tIdx) => buildCityPost(city, tpl, cIdx * 19 + tIdx))
)

export const blogPosts = [...flagshipPosts, ...programmaticPosts]

export const blogPostSummaries = blogPosts.map(
  ({ slug, category, title, excerpt, publishedAt, readTime, city }) => ({
    slug,
    category,
    title,
    excerpt,
    publishedAt,
    readTime,
    city: city || null,
  })
)

export function getBlogPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug)
}
