import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-primary">
        <Compass className="size-7" />
      </span>
      <h1 className="mt-5 text-3xl font-extrabold">صفحه پیدا نشد</h1>
      <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
        آدرسی که دنبالش بودید وجود ندارد یا جابه‌جا شده است. از مسیر یادگیری
        شروع کنید یا به فهرست تمرین‌ها سر بزنید.
      </p>
      <div className="mt-7 flex gap-3">
        <Button render={<Link href="/roadmap" />}>نقشه راه</Button>
        <Button variant="outline" render={<Link href="/" />}>
          صفحه اصلی
        </Button>
      </div>
    </div>
  );
}
