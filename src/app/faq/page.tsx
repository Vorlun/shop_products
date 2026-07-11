"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Mahsulotlaringiz nima uchun ishlatiladi?",
    answer:
      "Barcha compoundlar faqat laboratoriya tadqiqotlari va analitik baholash uchun mo'ljallangan. Inson yoki hayvon iste'moli uchun emas.",
  },
  {
    question: "Tozalik qanday tekshiriladi?",
    answer:
      "Har bir partiya HPLC (Yuqori Samarali Suyuqlik Xromatografiyasi) va Mass-Spectrometry orqali mustaqil uchinchi tomon laboratoriyasida tekshiriladi.",
  },
  {
    question: "Yetkazib berish qancha vaqt oladi?",
    answer:
      "AQSh ichida standart yetkazib berish odatda 3-5 ish kuni. Barcha jo'natmalar diskret qadoqlashda amalga oshiriladi.",
  },
  {
    question: "Certificate of Analysis (COA) nima?",
    answer:
      "COA — bu mustaqil laboratoriya tomonidan berilgan hujjat bo'lib, mahsulotning tarkibi va tozaligini tasdiqlaydi. Har bir partiya uchun COA sahifamizda mavjud.",
  },
  {
    question: "Qaytarish siyosatingiz qanday?",
    answer:
      "Mahsulot yetkazib berish jarayonida shikastlangan yoki noto'g'ri jo'natilgan bo'lsa, biz bilan support@pepmarket.net orqali bog'laning.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">
        Ko&apos;p so&apos;raladigan savollar
      </h1>

      <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-surface">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="px-6">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="font-medium text-foreground">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-4 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
