"use client";

import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">Bog&apos;lanish</h1>
      <p className="mt-2 text-muted">
        Savollaringiz bormi? Bizga yozing — imkon qadar tez javob beramiz.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="flex flex-col gap-4"
        >
          <Input placeholder="Ismingiz" required />
          <Input type="email" placeholder="Email" required />
          <textarea
            placeholder="Xabaringiz"
            required
            rows={5}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none focus:border-primary"
          />
          <Button type="submit" size="lg">
            {sent ? "Yuborildi!" : "Xabar yuborish"}
          </Button>
        </form>

        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-3">
            <Mail className="mt-1 h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Email</p>
              <a href="mailto:support@pepmarket.net" className="text-sm text-muted hover:text-primary">support@pepmarket.net</a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Manzil</p>
              <p className="text-sm text-muted">
                United States · Distribution center
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
