import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';

/* ────────────────────────────────────────────
   Reusable proposal template for vonzie.studio
   Feed it a data object, get a branded proposal.
   ──────────────────────────────────────────── */

// ── Default labels (Dutch) -- override via data.labels ──

const defaultLabels = {
  gateTitle: 'Voorstel',
  gateDescription: 'Dit document is vertrouwelijk. Voer de toegangscode in om verder te gaan.',
  gatePlaceholder: 'Toegangscode',
  gateError: 'Onjuiste code. Probeer het opnieuw.',
  gateButton: 'Bekijk voorstel',
  gateConfidential: 'Vertrouwelijk',
  paymentHeading: 'Betalingsvoorwaarden',
  monthlyLabel: 'Maandelijkse kosten na livegang',
  footerConfidential: 'Vertrouwelijk',
  totalLabel: 'Totaal excl. BTW',
  coverFor: 'Voor:',
  coverFrom: 'Van:',
  coverDate: 'Datum:',
};

// ── Tiny helpers ──

const Overline = ({ children }) => (
  <span className="block font-data text-[0.65rem] font-bold tracking-[0.15em] uppercase text-accent mb-1.5">
    {children}
  </span>
);

const Divider = () => (
  <div className="w-8 h-0.5 bg-accent mb-6" />
);

const RichText = ({ html }) => (
  <p
    className="text-primary/90 leading-relaxed max-w-[36rem] mb-3"
    dangerouslySetInnerHTML={{ __html: html }}
  />
);

// ── Cover ──

const Cover = ({ cover, meta, labels }) => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.cover-overline', { y: -12, opacity: 0, duration: 0.5 }, 0.2)
        .from('.cover-line', { scaleX: 0, transformOrigin: 'left', duration: 0.4 }, 0.3)
        .from('.cover-title', { y: 40, opacity: 0, duration: 0.8 }, 0.5)
        .from('.cover-subtitle', { y: 20, opacity: 0, duration: 0.6 }, 0.8)
        .from('.cover-desc', { y: 20, opacity: 0, duration: 0.6 }, 1.0)
        .from('.cover-meta-row', { y: 10, opacity: 0, stagger: 0.08, duration: 0.4 }, 1.2)
        .from('.cover-badge', { scale: 0.9, opacity: 0, duration: 0.4 }, 1.3);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="min-h-screen bg-background flex flex-col justify-between px-8 sm:px-12 md:px-16 py-12 md:py-16 relative overflow-hidden"
    >
      {/* Film grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20256%20256%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.9%22%20numOctaves=%224%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />

      {/* Accent bar */}
      <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-accent to-primary" />

      {/* Top */}
      <div className="relative z-10">
        <span className="cover-overline block font-data text-[0.6rem] font-bold tracking-[0.15em] uppercase text-smoke mb-3">
          {cover.overline}
        </span>
        <div className="cover-line w-12 h-0.5 bg-accent mb-12" />
      </div>

      {/* Center */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <h1 className="cover-title font-drama font-normal italic text-primary text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-4">
          {cover.title}
        </h1>
        <p className="cover-subtitle font-heading font-semibold text-primary/70 text-lg md:text-xl tracking-tight mb-8">
          {cover.subtitle}
        </p>
        <p className="cover-desc text-primary/80 max-w-md leading-relaxed">
          {cover.description}
        </p>
      </div>

      {/* Bottom */}
      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div className="flex flex-col gap-1">
          <span className="cover-meta-row font-data text-[0.65rem] text-smoke">
            <strong className="text-primary font-bold">{labels.coverFor}</strong> {meta.client} | {meta.company}
          </span>
          <span className="cover-meta-row font-data text-[0.65rem] text-smoke">
            <strong className="text-primary font-bold">{labels.coverFrom}</strong> {meta.from} | {meta.fromCompany}
          </span>
          <span className="cover-meta-row font-data text-[0.65rem] text-smoke">
            <strong className="text-primary font-bold">{labels.coverDate}</strong> {meta.date}
          </span>
        </div>
        <span className="cover-badge bg-primary text-background font-data font-bold text-[0.6rem] tracking-[0.1em] uppercase px-5 py-2 rounded-full">
          vonzie.studio
        </span>
      </div>
    </section>
  );
};

// ── Section wrapper ──

const Section = ({ children, className = '' }) => (
  <section className={`px-8 sm:px-12 md:px-16 py-12 md:py-16 relative ${className}`}>
    <div className="pointer-events-none absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20256%20256%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.9%22%20numOctaves=%224%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
    <div className="relative z-10 max-w-3xl">{children}</div>
  </section>
);

// ── Deliverable groups (bullet lists with headings) ──

const DeliverableGroup = ({ heading, items }) => (
  <div className="mb-6">
    <h3 className="font-heading font-bold text-primary text-sm md:text-base mb-3">{heading}</h3>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-primary/85 leading-relaxed">
          <span className="mt-[0.45rem] w-1.5 h-1.5 min-w-[0.375rem] rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

// ── Pricing card ──

const PricingCard = ({ pricing, totalLabel = 'Totaal excl. BTW' }) => (
  <div className="bg-ivory border border-primary/10 rounded-[2rem] p-6 md:p-8 my-6">
    <table className="w-full text-sm">
      <tbody>
        {pricing.lineItems.map((item, i) => (
          <tr key={i} className="border-b border-primary/8 last:border-b-0">
            <td className="py-2.5 pr-3 font-data font-bold text-[0.65rem] text-smoke align-top w-6">
              {item.num}
            </td>
            <td className="py-2.5 text-primary/85">{item.label}</td>
          </tr>
        ))}
        <tr className="border-t-2 border-primary">
          <td className="pt-4" />
          <td className="pt-4 flex justify-between items-baseline">
            <span className="font-heading font-bold text-sm">{totalLabel}</span>
            <span className="font-heading font-extrabold text-xl md:text-2xl text-textdark">
              {pricing.totalExcl}
            </span>
          </td>
        </tr>
        {pricing.btw && (
          <tr>
            <td />
            <td className="flex justify-between text-smoke text-xs pt-1">
              <span>BTW (21%)</span>
              <span>{pricing.btw}</span>
            </td>
          </tr>
        )}
        {pricing.totalIncl && (
          <tr>
            <td />
            <td className="flex justify-between text-xs pt-1">
              <span className="text-smoke">Totaal incl. BTW</span>
              <span className="font-semibold text-textdark">{pricing.totalIncl}</span>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

// ── Payment grid ──

const PaymentGrid = ({ payment, labels = defaultLabels }) => (
  <div className="my-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
      {payment.terms.map((term, i) => (
        <div
          key={i}
          className="bg-ivory border border-primary/10 rounded-2xl p-5 md:p-6 text-center"
        >
          <div className="font-data font-bold text-[0.6rem] tracking-[0.1em] uppercase text-smoke mb-1">
            {term.label}
          </div>
          <div className="font-heading font-extrabold text-2xl text-textdark mb-0.5">
            {term.amount}
          </div>
          <div className="text-[0.7rem] text-smoke">{term.note}</div>
        </div>
      ))}
    </div>
    {payment.monthlyNote && (
      <div className="bg-ivory border border-primary/10 rounded-2xl p-5">
        <div className="font-data font-bold text-[0.6rem] tracking-[0.1em] uppercase text-accent mb-1.5">
          {labels.monthlyLabel}
        </div>
        <p
          className="text-primary/85 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: payment.monthlyNote }}
        />
      </div>
    )}
  </div>
);

// ── Roadmap (future phase items) ──

const Roadmap = ({ items }) => (
  <div className="space-y-3 my-4">
    {items.map((item, i) => (
      <div key={i} className="flex items-start gap-3">
        <span className="mt-1 w-5 h-5 min-w-[1.25rem] rounded-full border-[1.5px] border-primary/30 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        </span>
        <p className="text-primary/85 leading-relaxed">{item}</p>
      </div>
    ))}
  </div>
);

// ── Checklist ──

const Checklist = ({ items }) => (
  <ul className="space-y-2.5 my-4">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3 text-primary/85 leading-relaxed">
        <span className="mt-0.5 w-4 h-4 min-w-[1rem] rounded border-[1.5px] border-primary/30" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

// ── Info card ──

const InfoCard = ({ label, text }) => (
  <div className="bg-ivory border border-primary/10 rounded-2xl p-5 my-4">
    <div className="font-data font-bold text-[0.6rem] tracking-[0.1em] uppercase text-accent mb-1.5">
      {label}
    </div>
    <p
      className="text-primary/85 text-sm leading-relaxed"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  </div>
);

// ── Closing ──

const Closing = ({ closing }) => (
  <section className="min-h-[60vh] flex flex-col justify-center px-8 sm:px-12 md:px-16 py-16 relative">
    <div className="pointer-events-none absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20256%20256%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.9%22%20numOctaves=%224%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
    <div className="relative z-10">
      <div className="w-12 h-0.5 bg-accent mb-8" />
      <p className="font-drama font-normal italic text-primary text-3xl md:text-4xl leading-tight mb-6">
        {closing.greeting}
      </p>
      <p className="font-heading font-bold text-textdark text-lg mb-1">{closing.name}</p>
      <p className="font-data font-medium text-accent text-sm tracking-wide">{closing.url}</p>
    </div>
  </section>
);

// ── Password gate ──

const PasswordGate = ({ password, title, onUnlock, labels }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    // Check sessionStorage for previous unlock
    const key = `proposal-unlocked-${password}`;
    if (sessionStorage.getItem(key) === 'true') {
      onUnlock();
    }
  }, [password, onUnlock]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === password.toLowerCase()) {
      sessionStorage.setItem(`proposal-unlocked-${password}`, 'true');
      onUnlock();
    } else {
      setError(true);
      setInput('');
      inputRef.current?.focus();
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Film grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20256%20256%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.9%22%20numOctaves=%224%22%20stitchTiles=%22stitch%22/%3E%3C/svg%3E')]" />

      <div className="relative z-10 w-full max-w-sm text-center">
        <span className="block font-data text-[0.6rem] font-bold tracking-[0.15em] uppercase text-smoke mb-3">
          vonzie.studio
        </span>
        <div className="w-8 h-0.5 bg-accent mx-auto mb-8" />

        <h1 className="font-drama font-normal italic text-primary text-3xl md:text-4xl mb-2">
          {labels.gateTitle}
        </h1>
        <p className="text-smoke text-sm mb-8">
          {labels.gateDescription}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={labels.gatePlaceholder}
            autoFocus
            className={`w-full bg-ivory border ${
              error ? 'border-red-400' : 'border-primary/15'
            } rounded-xl px-4 py-3.5 text-center font-sans text-base text-textdark placeholder:text-smoke/60 outline-none transition-colors duration-200 focus:border-primary/40`}
          />
          {error && (
            <p className="text-red-500 text-xs font-medium">{labels.gateError}</p>
          )}
          <button
            type="submit"
            className="w-full bg-accent text-ivory font-sans font-semibold text-sm tracking-wide px-6 py-3.5 rounded-full transition-all duration-300 hover:bg-[#E8724F] hover:scale-[1.02] active:scale-[0.98] active:bg-[#A34628]"
          >
            {labels.gateButton}
          </button>
        </form>

        <p className="text-smoke/50 text-[0.6rem] font-data mt-10">
          {labels.gateConfidential}
        </p>
      </div>
    </div>
  );
};

// ── Main layout ──

const ProposalLayout = ({ data }) => {
  const labels = { ...defaultLabels, ...data.labels };
  const [unlocked, setUnlocked] = useState(!data.password);

  if (!unlocked) {
    return (
      <PasswordGate
        password={data.password}
        title={data.meta.title}
        onUnlock={() => setUnlocked(true)}
        labels={labels}
      />
    );
  }

  return (
    <div className="bg-background text-primary font-sans antialiased min-h-screen">
      <Helmet>
        <title>{data.meta.title}</title>
        <meta name="description" content={data.cover.description} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Cover cover={data.cover} meta={data.meta} labels={labels} />

      {data.sections.map((section) => {
        // Monthly section has its own pricing card (no payment grid)
        if (section.id === 'monthly') {
          return (
            <Section key={section.id}>
              <Overline>{section.overline}</Overline>
              <Divider />
              <h2 className="font-heading font-extrabold text-textdark text-2xl md:text-3xl tracking-tight mb-2">
                {section.title}
              </h2>
              {section.content?.map((p, i) => <RichText key={i} html={p} />)}
              <PricingCard pricing={data.monthlyPricing} totalLabel={data.monthlyPricing?.totalLabel || labels.totalLabel} />
              {section.footnote && (
                <p className="text-smoke text-xs mt-4">{section.footnote}</p>
              )}
            </Section>
          );
        }

        // Investment section has special pricing/payment rendering
        if (section.id === 'investment') {
          return (
            <Section key={section.id}>
              <Overline>{section.overline}</Overline>
              <Divider />
              <h2 className="font-heading font-extrabold text-textdark text-2xl md:text-3xl tracking-tight mb-2">
                {section.title}
              </h2>
              {section.content?.map((p, i) => <RichText key={i} html={p} />)}
              <PricingCard pricing={data.pricing} totalLabel={labels.totalLabel} />
              <h3 className="font-heading font-bold text-primary text-base md:text-lg mt-8 mb-3">
                {labels.paymentHeading}
              </h3>
              <PaymentGrid payment={data.payment} labels={labels} />
            </Section>
          );
        }

        return (
          <Section key={section.id}>
            <Overline>{section.overline}</Overline>
            <Divider />
            <h2 className="font-heading font-extrabold text-textdark text-2xl md:text-3xl tracking-tight mb-2">
              {section.title}
            </h2>
            {section.subtitle && (
              <h3 className="font-heading font-bold text-primary text-lg mb-3">
                {section.subtitle}
              </h3>
            )}
            {section.content?.map((p, i) => <RichText key={i} html={p} />)}
            {section.groups?.map((g, i) => (
              <DeliverableGroup key={i} heading={g.heading} items={g.items} />
            ))}
            {section.roadmap && <Roadmap items={section.roadmap} />}
            {section.footnote && (
              <p className="text-smoke text-xs mt-4">{section.footnote}</p>
            )}
            {section.infoCard && (
              <InfoCard label={section.infoCard.label} text={section.infoCard.text} />
            )}
            {section.checklist && <Checklist items={section.checklist} />}
          </Section>
        );
      })}

      <Closing closing={data.closing} />

      {/* Minimal footer */}
      <footer className="px-8 sm:px-12 md:px-16 py-6 border-t border-primary/8 flex justify-between">
        <span className="font-data font-medium text-[0.6rem] text-smoke tracking-wide">
          vonzie.studio
        </span>
        <span className="font-data font-medium text-[0.6rem] text-smoke tracking-wide">
          {labels.footerConfidential}
        </span>
      </footer>
    </div>
  );
};

export default ProposalLayout;
