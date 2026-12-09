import type { Lesson } from "@/data/types";

/** مرحله ۱ — مقدمات: چرا راست، نصب، اولین پروژه، ابزارها */
export const lessonsStage1: Lesson[] = [
  {
    slug: "why-rust",
    title: "چرا زبان Rust؟",
    en: "Why Rust?",
    stage: 1,
    minutes: 10,
    summary:
      "راست زبانی سیستمی است که ایمنی حافظه را بدون Garbage Collector تضمین می‌کند؛ در این درس می‌فهمیم چرا شرکت‌هایی مثل مایکروسافت، گوگل و آمازون به آن مهاجرت کرده‌اند.",
    blocks: [
      {
        type: "p",
        text: "راست (Rust) در سال ۲۰۱۵ نسخه ۱٫۰ خود را منتشر کرد و طی چند سال کوتاه به «محبوب‌ترین زبان برنامه‌نویسی» در نظرسنجی‌های معتبر تبدیل شد. ایده اصلی راست ساده است اما انقلابی: بگذار کامپایلر در زمان کامپایل، ایمنی حافظه را اثبات کند. به این ترتیب نه به Garbage Collector نیاز داریم و نه به دست و پنجه نرم کردن با خطاهای وابسته به حافظه مثل Null Pointer یا Use-After-Free.",
      },
      { type: "h3", text: "سه وعده اصلی راست" },
      {
        type: "list",
        items: [
          "ایمنی حافظه: سیستم مالکیت (Ownership) خطاهای حافظه را در زمان کامپایل حذف می‌کند، نه در Production!",
          "سرعت هم‌تراز C و ++C: بدون زباله‌جمع‌کن، بدون Runtime سنگین، با هزینه انتزاع صفر (Zero-Cost Abstractions).",
          "هم‌روندی بدون ترس (Fearless Concurrency): کامپایلر از Data Race جلوگیری می‌کند؛ چیزی که هیچ زبان دیگری در سطح زبان تضمین نمی‌کند.",
        ],
      },
      {
        type: "p",
        text: "امنیت حافظه فقط یک بحث آکادمیک نیست. مهندسان مایکروسافت گزارش کرده‌اند که حدود ۷۰ درصد از آسیب‌پذیری‌های جدی محصولاتشان ناشی از خطاهای حافظه بوده است. همین آمار باعث شد تیم ویندوز شروع به بازنویسی بخش‌هایی از هسته با راست کند و لینوکس هم راست را به‌عنوان زبان دومِ رسمی هسته بپذیرد.",
      },
      { type: "h3", text: "راست در مقایسه با زبان‌های دیگر" },
      {
        type: "code",
        lang: "text",
        title: "مقایسه کلی",
        text: `C / ++C        → سریع ولی خطرناک؛ مدیریت حافظه با دست
Go             → ایمن و ساده ولی دارای GC و Runtime
Java / C#      → ایمن ولی با GC و مصرف حافظه بالاتر
Python / JS    → راحت ولی بسیار کندتر (۱۰ تا ۱۰۰ برابر)
Rust           → به‌اندازه C سریع، به‌اندازه Go امن، بدون GC`,
      },
      { type: "h3", text: "از راست چه می‌سازند؟" },
      {
        type: "list",
        items: [
          "ابزارهای خط فرمان: ripgrep، bat، fd، alacritty — همه جایگزین‌های سریع‌تر ابزارهای قدیمی یونیکس.",
          "بک‌اند و زیرساخت: Cloudflare، Discord، AWS Lambda و Firebase بخش‌هایی از زیرساخت خود را با راست بازنویسی کرده‌اند.",
          "WebAssembly: راست اولین شهروند درجه‌یک دنیای WASM است.",
          "سیستم‌عامل و Embedded: از هسته لینوکس و ویندوز گرفته تا میکروکنترلرها با اکوسیستم embedded-hal.",
          "بلاک‌چین و رمزارز: بیشتر بلاک‌چین‌های جدید (Solana، Polkadot) با راست نوشته شده‌اند.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "اگر قبلاً با C یا ++C کار کرده‌ای، راست را به‌عنوان «همان قدرت، ولی کامپایلر پدربزرگ‌نما» درک کن. اگر از دنیای Python یا JS آمده‌ای، مهم‌ترین چیزی که یاد می‌گیری مدل مالکیت است — بقیه زبان آشنا خواهد بود.",
      },
      {
        type: "p",
        text: "در این آکادمی مسیر را از صفر مطلق تا موضوعات پیشرفته‌ای مثل async، ماکروها و FFI طی می‌کنیم. هر درس کد و مثال واقعی دارد و در انتها با تمرین‌های عملی دانش خود را محک می‌زنید.",
      },
    ],
    keyPoints: [
      "راست ایمنی حافظه را در زمان کامپایل تضمین می‌کند، بدون Garbage Collector",
      "سرعت اجرا هم‌تراز C/++C با هزینه انتزاع صفر",
      "مدل مالکیت، Data Race را در سطح زبان ناممکن می‌کند",
      "اکوسیستم مستقل با Cargo و crates.io — همه‌چیز رسمی و یکپارچه",
      "استفاده‌جدی در ویندوز، لینوکس، AWS، Cloudflare، Discord و بلاک‌چین‌ها",
    ],
    tags: ["معرفی", "مقدمات"],
  },
  {
    slug: "rustup-install",
    title: "نصب Rust با rustup",
    en: "Installing Rust with rustup",
    stage: 1,
    minutes: 15,
    summary:
      "rustup مدیر نسخه رسمی راست است؛ با آن کامپایلر، ابزارها و نسخه‌های مختلف راست را نصب و مدیریت می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "رشته‌ابزار رسمی راست از سه بخش تشکیل شده: rustc (کامپایلر)، cargo (مدیر پروژه و بسته‌ها) و rustfmt/clippy (فرمت‌کننده و لینتر). ابزار rustup این‌ها را نصب و به‌روز نگه می‌دارد و به شما اجازه می‌دهد چند نسخه از راست را کنار هم داشته باشید (stable، beta و nightly).",
      },
      { type: "h3", text: "نصب روی لینوکس و مک" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# بعد از اتمام، برای فعال‌سازی در ترمینال جاری:
source "$HOME/.cargo/env"

# بررسی نصب موفق:
rustc --version
cargo --version`,
      },
      { type: "h3", text: "نصب روی ویندوز" },
      {
        type: "p",
        text: "روی ویندوز اول rustup-init.exe را از سایت rustup.rs دانلود و اجرا کنید. راست برای لینک‌کردن به Visual C++ به «Build Tools for Visual Studio» نیاز دارد؛ نصاب rustup خودش این را تشخیص می‌دهد و اگر نبود، لینک دانلود می‌دهد. فقط خواسته گزینه‌ی «Desktop development with C++» نصب شود.",
      },
      { type: "h3", text: "به‌روزرسانی و مدیریت نسخه‌ها" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `rustup update          # به‌روزرسانی کل رشته‌ابزار
rustup check           # بررسی وجود نسخه جدید
rustup toolchain install nightly    # نصب نسخه شبانه
rustup default nightly # تغییر نسخه پیش‌فرض
rustup doc             # باز کردن مستندات آفلاین`,
      },
      {
        type: "note",
        tone: "info",
        text: "اگر پروژه‌ای nightly می‌خواهد ولی نمی‌خواهید کل سیستم‌تان تغییر کند، فایلی به اسم rust-toolchain.toml در ریشه پروژه بسازید و داخل آن toolchain را مشخص کنید؛ rustup خودش نسخه درست را انتخاب می‌کند.",
      },
      {
        type: "code",
        lang: "toml",
        title: "rust-toolchain.toml",
        text: `[toolchain]
channel = "1.80.0"   # یا "stable" یا "nightly-2024-09-01"`,
      },
      { type: "h3", text: "چه چیزهایی کجا نصب می‌شود؟" },
      {
        type: "list",
        items: [
          "~/.cargo/bin — فایل‌های اجرایی: rustc، cargo، rustup و ابزارهایی که با cargo install نصب می‌کنید.",
          "~/.cargo/registry — کش لوکال کریت‌های دانلودشده از crates.io.",
          "~/.rustup — خود رشته‌ابزارها و مستندات آفلاین.",
        ],
      },
    ],
    keyPoints: [
      "rustup نصب، به‌روزرسانی و چندنسخه‌ای‌بودن راست را مدیریت می‌کند",
      "پس از نصب، rustc و cargo در PATH باید در دسترس باشند",
      "با rust-toolchain.toml هر پروژه نسخه خودش را قفل می‌کند",
      "rustup doc مستندات کامل را آفلاین باز می‌کند",
    ],
    tags: ["نصب", "rustup", "مقدمات"],
  },
  {
    slug: "hello-cargo",
    title: "اولین برنامه: Hello, World! با Cargo",
    en: "Hello, World! with Cargo",
    stage: 1,
    minutes: 12,
    summary:
      "از ساخت یک پروژه با cargo new تا کامپایل و اجرا؛ همچنین نگاهی به ساختار فایل‌های پروژه و نقش Cargo.toml.",
    blocks: [
      { type: "h3", text: "دو روش شروع" },
      {
        type: "p",
        text: "می‌توانید با هر ویرایشگری یک فایل main.rs بسازید و مستقیم با rustc کامپایلش کنید، یا از همان اول با Cargo کار کنید که راه رسمی و پیشنهادی است.",
      },
      {
        type: "code",
        lang: "rust",
        title: "main.rs — روش دستی با rustc",
        text: `fn main() {
    println!("Hello, world!");
}`,
      },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `rustc main.rs   # خروجی: فایل اجرایی main
./main          # اجرا`,
      },
      { type: "h3", text: "روش استاندارد: cargo new" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo new hello_rust
cd hello_rust
cargo run       # کامپایل + اجرا با یک دستور`,
      },
      {
        type: "p",
        text: "ساختار پروژه‌ای که Cargo می‌سازد شبیه این است: فایل Cargo.toml مشخصات پکیج و وابستگی‌ها را نگه می‌دارد و تمام کد شما در پوشه src قرار می‌گیرد؛ نقطه ورود برنامه فایل src/main.rs است.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[package]
name = "hello_rust"
version = "0.1.0"
edition = "2024"

[dependencies]`,
      },
      { type: "h3", text: "ساختار پروژه" },
      {
        type: "code",
        lang: "text",
        title: "درخت فایل‌ها",
        text: `hello_rust/
├── Cargo.toml      # شناسنامه پکیج و وابستگی‌ها
├── Cargo.lock      # نسخه دقیق وابستگی‌ها (خودکار)
└── src/
    └── main.rs     # نقطه ورود برنامه`,
      },
      { type: "h3", text: "سه دستور پرکاربرد" },
      {
        type: "list",
        items: [
          "cargo run — کامپایل می‌کند و اجرا می‌کند؛ در پروژه‌های بزرگ از cargo run --release استفاده کنید.",
          "cargo build — فقط کامپایل؛ خروجی debug در target/debug.",
          "cargo check — بدون تولید فایل اجرایی فقط خطاها را بررسی می‌کند؛ سریع‌ترین راه گرفتن بازخورد.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "در طول توسعه دائماً از cargo check استفاده کنید؛ سریع‌تر از build است چون کد ماشین تولید نمی‌کند. فقط وقتی می‌خواهید واقعاً برنامه را اجرا کنید، cargo run بزنید.",
      },
      { type: "h3", text: "چند نکته درباره println!" },
      {
        type: "p",
        text: "علامت تعجب انتهای println! یعنی این یک ماکرو است نه تابع معمولی. ماکروها در زمان کامپایل باز می‌شوند و به همین دلیل می‌توانند تعداد آرگومان‌های متغیر داشته باشند — چیزهایی که تابع عادی نمی‌تواند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let name = "مهدی";
    let age = 27;
    // مثل print با فرمت‌دهی:
    println!("{name} دارد {age} سال دارد.");
    // با جای‌گذاری موقعیتی:
    println!("{} — {}", name, age);
    // با نام‌گذاری آرگومان:
    println!("{name:>10} | {age:>3}", name = name, age = age);
}`,
      },
    ],
    keyPoints: [
      "cargo new پروژه را با ساختار استاندارد می‌سازد",
      "کد در src/ و شناسنامه پکیج در Cargo.toml است",
      "cargo check سریع‌ترین بازخورد کامپایل را می‌دهد",
      "println! یک ماکرو است و آرگومان متغیر می‌پذیرد",
      "Cargo.lock نسخه دقیق وابستگی‌ها را قفل می‌کند",
    ],
    tags: ["cargo", "شروع", "hello-world"],
  },
  {
    slug: "editor-setup",
    title: "راه‌اندازی ویرایشگر و rust-analyzer",
    en: "Editor setup with rust-analyzer",
    stage: 1,
    minutes: 10,
    summary:
      "تجربه توسعه حرفه‌ای راست با rust-analyzer، پسوند رسمی Rust برای VS Code و ابزارهای clippy و rustfmt.",
    blocks: [
      {
        type: "p",
        text: "شاید بتوان با Notepad هم راست نوشت، اما بدون پشتیبانی سرور زبان (LSP) نصف قدرت راست را از دست می‌دهید. rust-analyzer کامپایلر را در پس‌زمینه همیشه اجرا می‌کند و خطاها، تکمیل خودکار، پرش به تعریف و مستندات درون‌خطی را همان لحظه که تایپ می‌کنید نشان می‌دهد.",
      },
      { type: "h3", text: "VS Code (پیشنهادی)" },
      {
        type: "list",
        items: [
          "پسوند رسمی rust-analyzer را نصب کنید (در مارکت‌پلیس جستجو کنید: rust-analyzer).",
          "پسوند Even Better TOML برای رنگ‌بندی و اعتبارسنجی Cargo.toml.",
          "پسوند CodeLLDB برای دیباگ با Breakpoint.",
        ],
      },
      {
        type: "p",
        text: "بعد از باز کردن پوشه پروژه در VS Code، rust-analyzer شروع به ایندکس می‌کند. با زدن Ctrl+Space تکمیل کد، با hover کردن روی هر چیز مستنداتش را می‌بینید و با F5 دیباگ می‌کنید.",
      },
      { type: "h3", text: "دو ابزار همیشه‌همراه" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `# فرمت‌بندی استاندارد کد (مثل gofmt):
cargo fmt

# لینتر قدرتمند — بیش از ۷۰۰ قانون نرمه:
cargo clippy`,
      },
      {
        type: "note",
        tone: "tip",
        text: "فایل rustfmt.toml را در ریشه پروژه بگذارید تا تنظیمات فرمت تیم شما یکسان بماند. مثلاً hard_tabs = false و max_width = 100.",
      },
      { type: "h3", text: "ویرایشگرهای دیگر" },
      {
        type: "list",
        items: [
          "RustRover — IDE اختصاصی JetBrains برای راست (رایگان برای استفاده غیرتجاری).",
          "Neovim / Helix — با rust-analyzer تجربه کاملی می‌دهند؛ helix به‌صورت پیش‌فرض LSP دارد.",
          "Zed — ویرایشگر سریع و مدرن که خودش با راست نوشته شده.",
        ],
      },
      {
        type: "p",
        text: "هر ویرایشگری که LSP را پشتیبانی کند می‌تواند با rust-analyzer کار کند؛ چیزی که مهم است این است که خطاها را قبل از کامپایل ببینید و قابلیت Go to Definition داشته باشید.",
      },
    ],
    keyPoints: [
      "rust-analyzer موتور اصلی تجربه توسعه راست است",
      "cargo fmt کد را مطابق استاندارد رسمی فرمت می‌کند",
      "cargo clippy صدها بدعادت رایج کدنویسی را می‌گیرد",
      "برای دیباگ واقعی به CodeLLDB یا gdb/lldb نیاز دارید",
    ],
    tags: ["ابزارها", "editor", "rust-analyzer"],
  },
  {
    slug: "rust-fundamentals-tour",
    title: "تور سریع: نگاه به یک برنامه کامل راست",
    en: "A quick tour of a Rust program",
    stage: 1,
    minutes: 12,
    summary:
      "قبل از ورود به جزئیات، با یک برنامه کوچک واقعی آشنا می‌شویم: تابع main، متغیرها، توابع، ماکروها و کامنت‌ها — و کدی که می‌بینید را خط به خط می‌خوانیم.",
    blocks: [
      {
        type: "p",
        text: "این برنامه کوچک میانگین چند عدد را محاسبه می‌کند. فعلاً لازم نیست همه جزئیات را بفهمید؛ فقط ببینید یک برنامه راست چه شکلی است. در درس‌های بعدی هر خط را عمیقاً بررسی می‌کنیم.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// پکیج استاندارد را وارد می‌کنیم تا از IO استفاده کنیم
use std::io;

fn main() {
    // متغیر تغییرناپذیر — پیش‌فرض راست
    let numbers = vec![12.5, 8.0, 19.5, 7.25];

    // جمع با iterator — بدون حلقه for
    let sum: f64 = numbers.iter().sum();

    let count = numbers.len() as f64;
    let average = sum / count;

    println!("اعداد: {:?}", numbers);
    println!("میانگین: {:.2}", average);

    // خواندن از ورودی کاربر
    println!("یک عدد جدید وارد کنید:");
    let mut input = String::new();

    io::stdin()
        .read_line(&mut input)
        .expect("خواندن ورودی شکست خورد");

    let new_number: f64 = input.trim().parse().unwrap_or(0.0);

    if new_number != 0.0 {
        println!("با عدد جدید: {:.2}", (sum + new_number) / (count + 1.0));
    }
}`,
      },
      { type: "h3", text: "خط به خط چه دیدیم؟" },
      {
        type: "list",
        items: [
          "use std::io — وارد کردن ماژول ورودی/خروجی از کتابخانه استاندارد.",
          "let numbers = ... — تعریف متغیر؛ نوعش خودکار استنتاج می‌شود (f64).",
          "vec![] — ماکرو ساخت وکتور، معادل آرایه پویا در زبان‌های دیگر.",
          "numbers.iter().sum() — برنامه‌نویسی تابعی؛ iterator ها پایه سبک کد راست هستند.",
          "&mut input — قرض‌دادن تغییرپذیر؛ چشم شما اولین برخورد با مالکیت است!",
          "input.trim().parse() — زنجیره متدها؛ parse نوع هدف را از تعریف متغیر می‌فهمد.",
          "if بدون پرانتز — در راست شرط‌ها پرانتز لازم ندارند ولی آکولاد اجباری است.",
        ],
      },
      {
        type: "note",
        tone: "info",
        text: "مفاهیمی مثل &mut، ownership و iterator در فصل‌های بعدی به‌طور مفصل بررسی می‌شوند. حالا فقط ببینید که کد راست چقدر خوانا و صریح است — تقریباً هیچ چیز پنهانی در آن وجود ندارد.",
      },
      { type: "h3", text: "کامنت‌ها و مستندات" },
      {
        type: "code",
        lang: "rust",
        text: `// کامنت معمولی تک‌خطی
/* کامنت چندخطی
   که تا اینجا ادامه دارد */

/// کامنت مستند برای موردِ بلافاصله بعدی — به مستندات تبدیل می‌شود
/// و با cargo doc به HTML رندر می‌شود
pub fn average(nums: &[f64]) -> f64 {
    nums.iter().sum::<f64>() / nums.len() as f64
}`,
      },
    ],
    keyPoints: [
      "نقطه ورود برنامه همیشه تابع main است",
      "متغیرها پیش‌فرض تغییرناپذیرند؛ برای تغییر به mut نیاز داریم",
      "ماکروها با ! مشخص می‌شوند: println!، vec!، format!",
      "&mut اولین برخورد با مدل مالکیت راست است",
      "کامنت‌های /// به مستندات رسمی HTML تبدیل می‌شوند",
    ],
    tags: ["مرور", "مقدمات", "syntax"],
  },
];
