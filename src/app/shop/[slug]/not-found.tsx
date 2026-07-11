import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">
      <h1 className="text-2xl font-bold text-foreground">
        Mahsulot topilmadi
      </h1>
      <p className="mt-2 text-muted">
        Qidirilayotgan compound mavjud emas yoki o&apos;chirilgan.
      </p>
      <Link href="/shop">
        <Button className="mt-6">Do&apos;konga qaytish</Button>
      </Link>
    </main>
  );
}
