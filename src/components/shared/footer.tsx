"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const shopLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/coa", label: "COA" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/coa", label: "Certificates of Analysis" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-10 text-center text-xs text-muted">
        All products on this website are intended for research use only and
        are not for human or animal consumption. These statements have not
        been evaluated by the U.S. Food and Drug Administration. Products are
        not intended to diagnose, treat, cure, or prevent any disease.
        PepMarket is a chemical supplier and is not a compounding pharmacy or
        outsourcing facility as defined under sections 503A/503B of the
        Federal Food, Drug, and Cosmetic Act.
      </div>

      <div className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Get <span className="text-primary">20% off</span> your first order
            </h3>
            <p className="mt-1 text-sm text-muted">
              Join the research list for batch drops, COA updates, and a
              one-time code — straight to your inbox.
            </p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex w-full max-w-sm gap-2">
            <Input
              type="email"
              placeholder="you@lab.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="shrink-0">
              {sent ? "Yuborildi!" : "Get my code"}
            </Button>
          </form>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <span className="text-lg font-bold text-foreground">PEPMARKET</span>
          <p className="mt-3 text-sm text-muted">
            Engineered for controlled research. Precision peptides
            synthesized under strict quality controls — independently
            third-party tested and batch-verified.
          </p>
          <a href="mailto:support@pepmarket.net" className="mt-3 inline-block text-sm text-primary hover:underline">
            support@pepmarket.net
          </a>
        </div>

        <div>
          <h4 className="font-semibold text-foreground">Shop</h4>
          <ul className="mt-3 flex flex-col gap-2">
            {shopLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-muted hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground">Legal</h4>
          <ul className="mt-3 flex flex-col gap-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-muted hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
