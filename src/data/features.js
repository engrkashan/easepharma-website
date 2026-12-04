export const featureDetails = [
  {
    slug: 'keyboard-first-pos',
    category: 'Counter & Billing',
    name: 'Keyboard-First Pharmacy POS',
    headline: 'Bill a 4-item prescription in under 8 seconds.',
    summary:
      'Designed for busy Pakistani pharmacy counters where every second matters. Search by brand, generic salt, or barcode, switch between box and strip with Alt+U, and collect payment via Cash, Raast QR, or Patient Khata.',
    media: '/gifs/keyboard-billing.gif',
    mediaAlt: 'Ease Pharma keyboard-first billing POS demo',
    highlights: [
      {
        title: 'Zero-mouse shortcut workflow',
        body: 'F1 focuses search, Arrow keys select the batch, Alt+U switches box to strip or tablet, and F12 opens checkout.',
      },
      {
        title: 'Automatic loose-tablet proration',
        body: 'Sell a single strip of 10 or individual tablets from an open box while Ease Pharma deducts exact fractional stock.',
      },
      {
        title: 'Offline-first counter sync',
        body: 'Continue billing when broadband drops. Invoices queue locally in the browser and sync automatically when internet returns.',
      },
      {
        title: 'Thermal 58mm & 80mm printing',
        body: 'Prints crisp itemized slips with Drug Sale License, pharmacist PMDC number, batch expiry, and FBR QR code.',
      },
    ],
    specs: [
      ['Search keys', 'Brand name, salt formula, barcode, rack code'],
      ['Unit conversion', 'Box, strip, tablet, vial, bottle'],
      ['Payment modes', 'Cash, Raast P2M QR, PayPak / 1Link, EasyPaisa, JazzCash, Khata'],
      ['Hardware', 'Any Windows or Android PC, USB/Bluetooth scanner, 58mm/80mm printer'],
    ],
  },
  {
    slug: 'fefo-stock-and-expiry',
    category: 'Inventory Control',
    name: 'FEFO Batch & Expiry Control',
    headline: 'Never sell an expired strip or lose stock to silent expiry.',
    summary:
      'First-Expired, First-Out (FEFO) batch selection runs automatically at the counter. Get 90, 60, and 30-day expiry windows, suggested supplier returns, and instant DRAP recall batch locks across every terminal.',
    media: '/gifs/expiry.gif',
    mediaAlt: 'Ease Pharma FEFO batch and expiry control dashboard demo',
    highlights: [
      {
        title: 'Automatic FEFO at billing',
        body: 'Cashiers do not have to guess which shelf box to pick — Ease Pharma surfaces the nearest-expiry valid batch first.',
      },
      {
        title: 'Four-tier expiry alerts',
        body: 'Track stock expiring in 30, 60, 90, and 180 days with recommended markdowns or supplier return notes.',
      },
      {
        title: 'DRAP batch recall lock',
        body: 'Block a recalled batch in one click and prevent every counter and branch from dispensing it.',
      },
      {
        title: 'GRN & supplier ledger',
        body: 'Record Goods Received Notes with batch number, expiry date, trade price, retail MRP, and bonus units.',
      },
    ],
    specs: [
      ['Dispatch rule', 'Strict FEFO (First-Expired, First-Out)'],
      ['Alert windows', 'Expired, 30 days, 60 days, 90 days'],
      ['Multi-branch', 'Inter-branch stock transfers with batch traceability'],
      ['Audit trail', 'Every adjustment, return, and write-off logged by user'],
    ],
  },
  {
    slug: 'fbr-drap-compliance',
    category: 'Regulatory',
    name: 'FBR Tier-1 & DRAP Compliance',
    headline: 'Audit-ready receipts, registers, and cold-chain logs by default.',
    summary:
      'Stay compliant with Pakistan regulatory requirements without extra paperwork. Every Tier-1 receipt receives an FBR USIN and QR code, controlled drugs log the prescribing doctor PMDC number, and cold-chain readings are timestamped.',
    media: '/gifs/hero-pos.gif',
    mediaAlt: 'Ease Pharma FBR and DRAP compliant POS demo',
    highlights: [
      {
        title: 'FBR Tier-1 POS integration',
        body: 'Real-time fiscalization with USIN and scannable FBR QR printed directly on every thermal customer receipt.',
      },
      {
        title: 'Controlled-drug register',
        body: 'Prompt for patient name and prescribing doctor PMDC registration number on scheduled medications.',
      },
      {
        title: 'Cold-chain temperature log',
        body: 'Log refrigerator temperatures at stock intake and print cold-chain status on insulin and vaccine receipts.',
      },
      {
        title: 'Encrypted Google Drive backups',
        body: 'Nightly encrypted snapshots backed up straight to your pharmacy’s own Google Drive account.',
      },
    ],
    specs: [
      ['Tax compliance', 'FBR POS Integration Rules 2020 (Tier-1 USIN + QR)'],
      ['Pharmacy license', 'DSL Form 9 / Form 10 & Pharmacist PMDC printed on header'],
      ['Data ownership', 'Encrypted nightly backup to owner Google Drive'],
      ['Records export', 'One-click CSV and PDF registers for DRAP inspections'],
    ],
  },
  {
    slug: 'zento-ai-copilot',
    category: 'AI & Automation',
    name: 'Zento AI Pharmacy Copilot',
    headline: 'Ask plain questions about your stock, margins, and reorders.',
    summary:
      'Zento monitors sales velocity, upcoming expiries, and low-stock thresholds 24/7. Ask what to order this week, spot slow-moving inventory, and generate supplier purchase drafts in seconds.',
    media: '/gifs/zento.gif',
    mediaAlt: 'Zento AI pharmacy assistant demo',
    highlights: [
      {
        title: 'Smart reorder forecasting',
        body: 'Calculates weekly reorder quantities based on actual dispensing velocity rather than guesswork.',
      },
      {
        title: '24/7 expiry autopilot',
        body: 'Flags slow-moving batches early so you can return them to distributors before the return window closes.',
      },
      {
        title: 'Supplier WhatsApp order drafts',
        body: 'Converts low-stock alerts into clean purchase lists grouped by distributor for fast WhatsApp ordering.',
      },
      {
        title: 'Natural-language queries',
        body: 'Ask for top margin items, dead stock over 90 days, or branch-by-branch sales comparisons.',
      },
    ],
    specs: [
      ['Monitoring', 'Continuous velocity, stockout, and expiry scanning'],
      ['Outputs', 'Reorder lists, distributor PO drafts, margin breakdowns'],
      ['Languages', 'Plain English and Roman Urdu friendly queries'],
      ['Access', 'Built directly into web POS and Control Tower'],
    ],
  },
  {
    slug: 'patient-khata',
    category: 'Customer Credit',
    name: 'Digital Patient Khata & Refills',
    headline: 'Track chronic patient credit with limits and instant WhatsApp statements.',
    summary:
      'Replace paper notebooks with a live patient Khata linked directly to your POS counter. Set credit limits, warn cashiers before balances exceed thresholds, and send itemized ledger statements on WhatsApp.',
    media: '/gifs/khata.gif',
    mediaAlt: 'Ease Pharma digital patient Khata demo',
    highlights: [
      {
        title: 'Per-patient credit limits',
        body: 'Assign custom credit caps per family or regular patient and get instant alerts at billing.',
      },
      {
        title: 'Itemized bill history',
        body: 'Every credit purchase shows exact medicine names, quantities, dates, and partial payments.',
      },
      {
        title: 'WhatsApp statements & reminders',
        body: 'Send clean balance summaries and monthly chronic refill reminders directly to patients.',
      },
      {
        title: 'Partial & split settlements',
        body: 'Accept part cash, part Raast, or settle multiple pending bills in a single receipt.',
      },
    ],
    specs: [
      ['Credit controls', 'Configurable soft warning or hard block at limit'],
      ['Lookup', 'Phone number, patient name, or family account'],
      ['Settlements', 'Cash, Raast QR, bank transfer, or EasyPaisa/JazzCash'],
      ['Receipts', 'Thermal slip or WhatsApp PDF statement'],
    ],
  },
  {
    slug: 'control-tower-insights',
    category: 'Analytics',
    name: 'Control Tower & 30+ Reports',
    headline: 'See gross margin, shift cash variance, and branch health from anywhere.',
    summary:
      'Monitor every counter and branch in real time without calling your store manager. Reconcile opening and closing cash drawers, audit discounts, and review 30+ pharmacy-specific financial and stock reports.',
    media: '/gifs/reporting.gif',
    mediaAlt: 'Ease Pharma Control Tower analytics and reporting demo',
    highlights: [
      {
        title: 'Shift cash reconciliation',
        body: 'Track opening float, mid-shift cash drops, and blind-close drawer variance per cashier.',
      },
      {
        title: 'Real-time margin & discount audit',
        body: 'Spot unauthorized line-item discounts and track net profit by category, salt, or manufacturer.',
      },
      {
        title: 'Hourly rush-hour heatmaps',
        body: 'Staff your counters around real prescription peak hours instead of assumptions.',
      },
      {
        title: 'Multi-branch consolidation',
        body: 'Compare revenue, stock valuation, and expiry exposure across all outlets on one screen.',
      },
    ],
    specs: [
      ['Report library', '30+ sales, margin, GST/FBR, stock, and Khata reports'],
      ['Shift controls', 'Blind cash close, manager PIN override logs'],
      ['Exports', 'Excel/CSV and accountant-ready PDF summaries'],
      ['Mobile access', 'Live owner dashboard from phone or tablet'],
    ],
  },
  {
    slug: 'data-migration',
    category: 'Onboarding',
    name: 'Free Data Migration & Setup',
    headline: 'Switch from legacy desktop POS in a single afternoon.',
    summary:
      'Moving off legacy desktop pharmacy software or Excel spreadsheets does not require manual re-entry. Upload your raw stock export and our onboarding team maps columns, batches, and opening balances for free.',
    media: '/screenshots/pos-main.png',
    mediaAlt: 'Ease Pharma cloud pharmacy workspace',
    highlights: [
      {
        title: 'Raw export accepted as-is',
        body: 'No need to clean or reformat your existing software or Excel export before sending it to our team.',
      },
      {
        title: 'Batch & expiry preservation',
        body: 'Existing batch numbers, expiry dates, trade prices, and retail prices carry over cleanly.',
      },
      {
        title: 'Side-by-side verification',
        body: 'Review total stock valuation and item counts in a staging preview before going live.',
      },
      {
        title: 'Zero counter downtime',
        body: 'Go live between shifts with live remote or Islamabad-based onboarding support.',
      },
    ],
    specs: [
      ['Supported sources', 'Legacy desktop POS exports, SQL/CSV backups, and Excel sheets'],
      ['Turnaround', 'Same-afternoon import and preview'],
      ['Migration cost', 'Free with every Ease Pharma plan'],
      ['Staff training', 'Included live counter walkthrough for cashiers and pharmacists'],
    ],
  },
]

export function getFeatureBySlug(slug) {
  return featureDetails.find((f) => f.slug === slug)
}
