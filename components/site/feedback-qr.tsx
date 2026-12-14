"use client";

import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight, Phone, ScanLine } from "lucide-react";
import { TiltCard } from "@/components/site/interactive";

export const FEEDBACK_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfIevZ8mqlPHVM8kX1EZCrYfX9gbc3K-SKVq_E_U5s118sRFA/viewform";

const TEAM = [
  { name: "Sheba", role: "Manager", phone: "+91 63841 9171" },
  { name: "Priyadharshini Kavi", role: "Team Lead", phone: "+91 81486 70455" },
];

export function FeedbackQr() {
  return (
    <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-4 md:grid-cols-[auto_1fr]">
      <TiltCard max={8} className="rounded-[2rem] border border-primary/40 bg-card p-6 text-center shadow-[0_0_60px_-20px] shadow-primary">
        <a href={FEEDBACK_FORM_URL} target="_blank" rel="noreferrer" aria-label="Open the workshop form" className="mx-auto block w-fit rounded-2xl bg-white p-4">
          <QRCodeSVG value={FEEDBACK_FORM_URL} size={208} level="M" fgColor="#0b1a4a" bgColor="#ffffff" />
        </a>
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
          <ScanLine className="size-4 text-primary" aria-hidden="true" /> Scan with your phone camera
        </p>
      </TiltCard>

      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-border bg-card/70 p-8 text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Before you go</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Scan the QR and fill in the form</h3>
          <p className="mt-2 text-muted-foreground">It takes a minute. Share your feedback and details so our team can help you take UI/UX further.</p>
          <a href={FEEDBACK_FORM_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
            Open the form <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {TEAM.map((t) => (
            <li key={t.name} className="rounded-2xl border border-border bg-background/50 p-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}, Pumo Technovation</p>
              <a href={`tel:${t.phone.replace(/[^+\d]/g, "")}`} className="mt-2 inline-flex items-center gap-1.5 text-sm tabular-nums text-primary hover:underline">
                <Phone className="size-3.5" aria-hidden="true" /> {t.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
