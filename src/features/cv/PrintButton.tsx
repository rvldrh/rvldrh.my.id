"use client";

import { Printer } from "@/components/ui/Icons";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent shadow-glow transition-colors hover:bg-accent-strong"
    >
      <Printer /> Print or save as PDF
    </button>
  );
}
