import { Layout } from "@/components/layout";
import { EDITIONS } from "@/lib/editions";
import { useRoute, Link, useSearch } from "wouter";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Download,
  Copy,
  Check,
  AlertTriangle,
  BookOpen,
  Printer,
} from "lucide-react";

export default function TheoryLabEdition() {
  const [, params] = useRoute("/theory-lab/:slug");
  const searchString = useSearch();
  const [copied, setCopied] = useState(false);

  const edition = EDITIONS.find((e) => e.slug === params?.slug);

  // Automatically open Save-as-PDF dialog if opened via ?print=true from syllabus
  useEffect(() => {
    if (edition && searchString.includes("print=true")) {
      const timer = setTimeout(() => {
        window.print();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [edition, searchString]);

  if (!edition) {
    return (
      <Layout>
        <div className="py-24 px-4 max-w-2xl mx-auto text-center space-y-6">
          <h1 className="text-3xl font-serif font-bold text-foreground">
            Edition Coming Soon
          </h1>
          <p className="text-muted-foreground">
            The web essay for this edition has not been published yet. Return to the master syllabus to view available weeks and slide decks.
          </p>
          <Link
            href="/theory-lab"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#e26d36] hover:underline"
          >
            <ArrowLeft size={16} /> Back to The Theory Lab Syllabus
          </Link>
        </div>
      </Layout>
    );
  }

  const handleCopyApa = () => {
    navigator.clipboard.writeText(edition.apaCitation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const badgeColors: Record<string, string> = {
    Documented: "bg-emerald-50 text-emerald-800 border-emerald-200",
    Contested: "bg-amber-50 text-amber-800 border-amber-200",
    Illustrative: "bg-sky-50 text-sky-800 border-sky-200",
  };

  return (
    <Layout>
      {/* Print-only styling to hide website chrome and format cleanly as a PDF */}
      <style>{`
        @media print {
          nav, header.site-header, footer, .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            color: #111827 !important;
            font-size: 11pt !important;
          }
          article {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          section, figure, table, .avoid-break {
            break-inside: avoid;
          }
        }
      `}</style>

      <article className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {/* Top Navigation & PDF Actions (Hidden in Print/PDF) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border">
          <Link
            href="/theory-lab"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={15} /> Back to 24-Week Syllabus
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 bg-[#e26d36] hover:bg-[#d05c26] text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-lg shadow-xs transition-colors"
            >
              <Printer size={14} /> Save Essay as PDF
            </button>

            {edition.pdfPath && (
              <a
                href={edition.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-muted hover:bg-muted/80 text-foreground text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg border border-border transition-colors"
                title="Open companion slide deck PDF if uploaded"
              >
                <Download size={14} /> Slide Deck PDF
              </a>
            )}
          </div>
        </div>

        {/* Print-only Academic Masthead */}
        <div className="hidden print:flex justify-between items-center border-b-2 border-[#2E3A59] pb-3 mb-6 text-xs text-slate-600">
          <span className="font-serif font-bold text-sm text-[#2E3A59]">
            THE THEORY LAB • Series 1: Understanding Scholarly Contribution
          </span>
          <span>Dr. Diwakar Singh • EDII</span>
        </div>

        {/* Header Metadata */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#e26d36] bg-[#e26d36]/10 px-3 py-1 rounded-full">
              Week {edition.wk} • {edition.day}
            </span>
            <span className="text-xs font-mono font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full">
              {edition.seriesLabel}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground leading-tight mb-3">
            {edition.title}
          </h1>
          <p className="text-sm sm:text-base font-medium text-muted-foreground">
            Anchor Text: {edition.paperShort}
          </p>
        </header>

        {/* Core Takeaway Box */}
        <div className="avoid-break bg-amber-50/70 border-l-4 border-[#e26d36] p-5 rounded-r-xl mb-10">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#e26d36] block mb-1">
            Core Architectural Insight
          </span>
          <p className="text-sm sm:text-base font-serif text-foreground leading-relaxed">
            {edition.coreTakeaway}
          </p>
        </div>

        {/* Main Essay Sections */}
        <div className="space-y-10 mb-12">
          {edition.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                {sec.heading}
              </h2>

              {sec.body.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base text-foreground/90 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Optional Visual Diagram / Figure */}
              {sec.figure && (
                <figure className="avoid-break my-6 p-5 sm:p-6 bg-slate-900 text-slate-50 rounded-xl border border-slate-800 shadow-sm">
                  <figcaption className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400 mb-3">
                    {sec.figure.caption}
                  </figcaption>
                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    {sec.figure.nodes.map((node, nIdx) => (
                      <div
                        key={nIdx}
                        className="p-3.5 rounded-lg bg-slate-800/90 border border-slate-700 space-y-1"
                      >
                        <span className="text-[10px] font-mono uppercase text-amber-300 block">
                          {node.tag}
                        </span>
                        <div className="font-serif font-bold text-sm text-white">
                          {node.title}
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </figure>
              )}

              {/* Optional Structured Table */}
              {sec.table && (
                <div className="avoid-break my-6 overflow-x-auto rounded-xl border border-border shadow-2xs">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-muted/70 border-b border-border">
                        {sec.table.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="py-3 px-4 font-mono font-bold text-xs uppercase tracking-wider text-foreground"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-muted/30 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 leading-relaxed ${
                                cIdx === 0
                                  ? "font-semibold text-foreground"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Typed Examples */}
        <section className="mb-12 space-y-4">
          <h3 className="text-lg font-serif font-bold text-foreground border-b border-border pb-2">
            Scholar–Curator Evidence &amp; Tensions
          </h3>
          <div className="space-y-4">
            {edition.examples.map((ex, i) => (
              <div
                key={i}
                className="avoid-break p-4 sm:p-5 bg-card border border-border rounded-xl space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border ${
                      badgeColors[ex.type] || "bg-muted text-foreground"
                    }`}
                  >
                    {ex.type}
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {ex.label}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {ex.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Honest Limits */}
        <section className="avoid-break p-5 bg-muted/40 border border-border rounded-xl mb-10 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-1">
              Scope &amp; Boundary Conditions
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {edition.limitations}
            </p>
          </div>
        </section>

        {/* Full APA 7 Citation & Copy */}
        <section className="avoid-break p-5 bg-card border border-border rounded-xl mb-10">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-foreground">
              <BookOpen size={14} className="text-[#e26d36]" /> Reference (APA 7)
            </span>
            <button
              type="button"
              onClick={handleCopyApa}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border bg-muted/40 hover:bg-muted text-xs font-medium text-foreground transition-colors"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-green-600" /> Copied
                </>
              ) : (
                <>
                  <Copy size={13} /> Copy Citation
                </>
              )}
            </button>
          </div>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed select-all">
            {edition.apaCitation}
          </p>
        </section>

        {/* Bottom Footer CTA (Hidden in Print/PDF) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
          <Link
            href="/theory-lab"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={15} /> Return to Syllabus
          </Link>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 bg-[#e26d36] hover:bg-[#d05c26] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-lg shadow-xs transition-colors"
          >
            <Printer size={14} /> Save Essay as PDF
          </button>
        </div>
      </article>
    </Layout>
  );
}