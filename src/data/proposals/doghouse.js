const doghouse = {
  slug: 'doghouse',
  password: 'doghouse2026',
  meta: {
    title: 'Growth Plan -- The Dog House Bali -- Vonzie Studio',
    client: 'The Dog House',
    company: 'The Dog House Bali',
    from: 'Giovanni',
    fromCompany: 'vonzie.studio',
    date: 'April 2026',
  },
  labels: {
    gateTitle: 'Proposal',
    gateDescription: 'This document is confidential. Enter the access code to continue.',
    gatePlaceholder: 'Access code',
    gateError: 'Incorrect code. Try again.',
    gateButton: 'View proposal',
    gateConfidential: 'Confidential',
    paymentHeading: 'Payment terms',
    monthlyLabel: 'Monthly costs',
    footerConfidential: 'Confidential',
    totalLabel: 'One-time setup total',
    coverFor: 'For:',
    coverFrom: 'From:',
    coverDate: 'Date:',
  },
  cover: {
    overline: 'proposal // april 2026',
    title: 'The Dog House',
    subtitle: 'Growth Plan Q2 2026',
    description:
      'One person. One dashboard. Same budget. Everything your marketing needs, consolidated under one roof.',
  },
  sections: [
    {
      id: 'intro',
      overline: '01 // The Pitch',
      title: 'Same budget, full visibility',
      content: [
        'You are spending 14M/month across two people who cannot see each other\'s data. I will take over both channels for the same total cost, with full visibility on what every rupiah is doing.',
        'On top of that, I will build the things that are missing: a donation funnel for the rescue mission, event pages that capture leads, and email capture so you actually own your audience. The website itself gets revised to fully support the new story, positioning, and funnel structure. These are one-time builds, separate from the monthly.',
      ],
    },
    {
      id: 'builds',
      overline: '02 // One-Time Builds',
      title: 'What I build',
      content: [
        'These are one-time projects that create the infrastructure your marketing is currently missing.',
      ],
      groups: [
        {
          heading: 'Donation funnel',
          items: [
            'Donation page with Midtrans (cards, QRIS, GoPay, bank transfer)',
            'Interactive slider for donation amounts',
            'QR codes for the tables so guests can donate on the spot',
            'Ready for when the series launches',
          ],
        },
        {
          heading: 'Event system',
          items: [
            'Reusable event landing page template',
            'Every event captures emails before showing details',
          ],
        },
        {
          heading: 'Website revision',
          items: [
            'Charity partners section on the site',
            'Email capture across the site, connected to a custom CRM that ties into your reservation data',
            'Organic content strategy to capitalize on the new positioning and funnel',
            'Blog content that drives search traffic and feeds the whole system',
            'Full site revision to align with the updated story, mission, and conversion flow',
          ],
        },
      ],
    },
    {
      id: 'investment',
      overline: '03 // One-Time Investment',
      title: 'One-time setup',
      content: [
        'Fixed project price for everything listed above. No hourly rate, no open ends.',
      ],
    },
    {
      id: 'monthly',
      overline: '04 // Monthly',
      title: 'Monthly management',
      content: [
        'Google Maps and local search ads become the primary channel. High-intent traffic: people searching "brunch Canggu" or "dog friendly cafe" who are minutes from your door. Meta shifts from broad boosting to retargeting and event promotion.',
        'The 10M ad budget goes directly into the platforms. The 4M management fee covers strategy, setup, optimization, reporting, and the unified dashboard. Everything in one place: ad performance, website traffic, reservations, and email signups.',
      ],
      footnote:
        'This is the starting budget based on what you are currently spending. The goal is to get better results, not to spend more. If we identify opportunities to lower the budget while maintaining or improving performance, we will.',
    },
    {
      id: 'free-wins',
      overline: '05 // Quick Wins',
      title: 'Free wins I handle in Week 1',
      checklist: [
        'Claim your TripAdvisor listing (free, 10 minutes, you don\'t have one yet)',
        'Submit to LocalFats.com (biggest seed-oil-free restaurant directory, you\'re not on it)',
        'Optimize Google Business Profile to make sure you show up right',
        'Explore Google Reserve to enable direct bookings from search results',
        'Automated review collection across all channels: cafe guests, event attendees, and charity supporters',
      ],
    },
    {
      id: 'timeline',
      overline: '06 // Timeline',
      title: 'Timeline',
      roadmap: [
        'Week 1-2: Audit ad accounts, set up unified tracking, quick wins above, start donation funnel build',
        'Week 3-4: Launch donation funnel, event pages, email capture. Reallocate ad budget',
        'Month 2: Welcome email sequence, first blog post, first full-funnel event promotion',
        'Month 3: Optimize based on 2 months of unified data. Prepare series launch infrastructure',
      ],
    },
    {
      id: 'results',
      overline: '07 // Expected Results',
      title: 'What to expect in 3-6 months',
      groups: [
        {
          heading: 'Growth targets',
          items: [
            'Consistent Google Maps visibility for Canggu cafe searches',
            '500+ email contacts from events and website',
            'Working donation channel for the rescue mission',
            '300+ Google reviews, TripAdvisor presence live',
            'Everything ready to capture and convert attention when the social series launches',
          ],
        },
      ],
    },
    {
      id: 'next',
      overline: '08 // Next Steps',
      title: 'Next steps',
      content: [
        'Ready when you are. Let me know and we start the transition this month.',
      ],
    },
  ],
  pricing: {
    lineItems: [
      { num: '1', label: 'Donation page with Midtrans integration (cards, QRIS, GoPay, bank transfer)' },
      { num: '2', label: 'Event landing page system with email capture' },
      { num: '3', label: 'Charity partners section' },
      { num: '4', label: 'Email capture + custom CRM integration' },
      { num: '5', label: 'Content strategy + blog infrastructure' },
      { num: '6', label: 'Full website revision (story, mission, conversion flow)' },
    ],
    totalExcl: 'IDR 10.000.000',
  },
  payment: {
    terms: [
      { label: 'One-time setup', amount: 'IDR 10.000.000', note: 'Due on agreement' },
      { label: 'Monthly (starts same date)', amount: 'IDR 14.000.000', note: 'Per month' },
    ],
  },
  monthlyPricing: {
    lineItems: [
      { num: '1', label: 'Marketing management (Google + Meta) -- IDR 4.000.000/mo' },
      { num: '2', label: 'Ad budget (allocated directly into platforms) -- IDR 10.000.000/mo' },
    ],
    totalLabel: 'Monthly total',
    totalExcl: 'IDR 14.000.000/mo',
  },
  closing: {
    greeting: 'Ready when you are.',
    name: 'Giovanni',
    url: 'vonzie.studio',
  },
};

export default doghouse;
