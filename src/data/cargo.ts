import type { CargoDoc } from "@/data/types";

/**
 * مستندات کتاب Cargo — ۱۷ صفحه مطابق ساختار کتاب رسمی doc.rust-lang.org/cargo.
 * محتوا به فارسی بازنویسی شده و برای مطالعه درون‌سایتی است.
 */
export const cargoDocs: CargoDoc[] = [
  {
    slug: "installation",
    title: "نصب Cargo",
    en: "Installing Cargo",
    section: "شروع کار",
    summary:
      "Cargo به‌صورت پیش‌فرض همراه خود Rust با rustup نصب می‌شود؛ در این صفحه نصب، بررسی نسخه و به‌روزرسانی را مرور می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "Cargo سه نقش دارد: مدیر پروژه، ابزار build و مدیر وابستگی‌ها. برای شروع کار با راست به نصب جداگانه‌ای برای Cargo نیاز ندارید؛ rustup آن را همراه کامپایلر نصب می‌کند و از آن پس هر چیزی که به پروژه ربط داشته باشد از دستور cargo شروع می‌شود.",
      },
      { type: "h3", text: "بررسی نصب" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo --version
# cargo 1.82.0 (8f40fc59f 2024-08-21)

rustc --version
# rustc 1.82.0 (f6e511eec 2024-10-15)`,
      },
      { type: "h3", text: "اگر هنوز Rust ندارید: نصب با rustup" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `# لینوکس و مک
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# بعد از نصب، ترمینال را ببندید و باز کنید یا مسیر را فعال کنید
source "$HOME/.cargo/env"`,
      },
      {
        type: "p",
        text: "روی ویندوز فایل rustup-init.exe را از سایت rustup.rs دانلود و اجرا کنید. برای لینک‌کردن به Visual C++ به Build Tools نیاز دارید که نصاب rustup خودش در صورت نبود، لینک آن را می‌دهد. بعد از نصب، cargo و rustc باید در PowerShell و CMD در دسترس باشند.",
      },
      { type: "h3", text: "به‌روزرسانی" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `rustup update        # به‌روزرسانی کل رشته‌ابزار شامل Cargo
rustup check         # فقط بررسی اینکه نسخه جدید هست یا نه`,
      },
      { type: "h3", text: "چه چیزهایی با Cargo نصب می‌شود؟" },
      {
        type: "list",
        items: [
          "~/.cargo/bin — فایل‌های اجرایی: cargo، rustc و ابزارهایی که با cargo install نصب می‌کنید.",
          "~/.cargo/registry — کش کریت‌های دانلودشده از crates.io.",
          "~/.cargo/config.toml — پیکربندی سراسری Cargo (اختیاری و ساخته‌شده توسط خودتان).",
          "~/.rustup — خود رشته‌ابزارها و مستندات آفلاین که با rustup doc باز می‌شوند.",
        ],
      },
    ],
    keyPoints: [
      "Cargo با rustup خودکار نصب می‌شود و نصب جداگانه ندارد",
      "با cargo --version از صحت نصب مطمئن شوید",
      "rustup update هم کامپایلر و هم Cargo را به‌روز می‌کند",
      "کش کریت‌ها و ابزارهای نصب‌شده در ~/.cargo نگهداری می‌شوند",
    ],
  },
  {
    slug: "first-project",
    title: "اولین پروژه",
    en: "Your first project",
    section: "شروع کار",
    summary:
      "ساخت یک پروژه جدید با cargo new و آشنایی با چهار دستور پایه: build و run و check و نظم کار روزانه.",
    blocks: [
      { type: "h3", text: "ساخت پروژه" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo new hello-rust
cd hello-rust
cargo run
# Compiling hello-rust v0.1.0
# Finished dev profile in 0.42s
#  Running target/debug/hello-rust
# Hello, world!`,
      },
      {
        type: "code",
        lang: "text",
        title: "ساختار پروژه",
        text: `hello-rust/
├── Cargo.toml      # شناسنامه پکیج و وابستگی‌ها
├── Cargo.lock      # قفل نسخه دقیق وابستگی‌ها (خودکار)
├── .gitignore      # پیش‌فرض شامل پوشه target
└── src/
    └── main.rs     # نقطه ورود برنامه`,
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[package]
name = "hello-rust"
version = "0.1.0"
edition = "2024"

[dependencies]`,
      },
      { type: "h3", text: "چهار دستور پایه" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build      # کامپایل؛ خروجی در target/debug
cargo run        # کامپایل در صورت نیاز و اجرا
cargo check      # فقط بررسی خطا بدون تولید فایل اجرایی
cargo build --release   # کامپایل با بهینه‌سازی؛ خروجی در target/release`,
      },
      {
        type: "p",
        text: "تفاوت مهم build و check در سرعت است: check فقط تا مرحله بررسی نوع‌ها و خطاها پیش می‌رود و فایل اجرایی نمی‌سازد؛ به همین دلیل در چرخه توسعه، بازخورد گرفتن با check سریع‌تر است و فقط برای اجرا سراغ run یا build می‌روید.",
      },
      {
        type: "note",
        tone: "tip",
        text: "دستور cargo run هر فلگی بعد از -- بگیرد، مستقیم به برنامه شما می‌رسد: cargo run -- --help یعنی فلگ help برای برنامه خودتان است نه برای Cargo.",
      },
      {
        type: "p",
        text: "خروجی کامپایل در پوشه target قرار می‌گیرد که کاملاً تولیدشده است؛ هر وقت خواستید کلید کامپایل را از صفر بزنید، با cargo clean پاکش می‌کنید. این پوشه در git کامیت نمی‌شود چون .gitignore پیش‌فرض آن را نادیده می‌گیرد.",
      },
    ],
    keyPoints: [
      "cargo new پروژه را با ساختار استاندارد و git می‌سازد",
      "cargo check سریع‌ترین راه گرفتن بازخورد کامپایل است",
      "خروجی debug در target/debug و release در target/release قرار می‌گیرد",
      "فلگ‌های بعد از -- به برنامه شما می‌رسند نه به Cargo",
    ],
  },
  {
    slug: "why-cargo",
    title: "چرا Cargo وجود دارد",
    en: "Why Cargo exists",
    section: "راهنما",
    summary:
      "بدون Cargo باید کامپایل، وابستگی‌ها و انتشار را دستی مدیریت کنید؛ Cargo همه این‌ها را با یک دستور و یک فایل یکپارچه می‌کند.",
    blocks: [
      {
        type: "p",
        text: "کامپایلر rustc فقط یک فایل یا یک درخت ماژول را کامپایل می‌کند؛ دانلود کتابخانه‌های دیگر، کامپایل آن‌ها، مرتب‌کردن ترتیب وابستگی‌ها و لینک‌کردن همه بر عهده شماست. در دنیای واقعی هیچ پروژه‌ای بدون کتابخانه بیرونی نوشته نمی‌شود و مدیریت دستی این‌ها بی‌ثبات و خطاخیز است.",
      },
      { type: "h3", text: "دنیای بدون Cargo در برابر دنیای با Cargo" },
      {
        type: "code",
        lang: "bash",
        title: "مقایسه کامپایل",
        text: `# بدون Cargo — کامپایل دستی
rustc --edition 2021 src/main.rs -o app

# برای هر وابستگی: دانلود سورس، کامپایل جدا، سپس لینک دستی
rustc --edition 2021 --extern serde=libserde.rlib src/main.rs -o app

# با Cargo — همه‌چیز از یک فایل خوانده می‌شود
cargo build`,
      },
      { type: "h3", text: "چه کارهایی را Cargo بر عهده می‌گیرد؟" },
      {
        type: "list",
        items: [
          "مدیریت وابستگی‌ها: دانلود خودکار از crates.io با نسخه‌های سازگار.",
          "بازتولیدپذیری: فایل Cargo.lock همه اعضای تیم و CI را روی همان نسخه‌ها قفل می‌کند.",
          "چرخه build: کامپایل افزایشی، کش وابستگی‌ها و تشخیص تغییرات.",
          "اجرای تست: cargo test همه تست‌های unit و integration را می‌سازد و اجرا می‌کند.",
          "مستندسازی: cargo doc مستندات HTML از کامنت‌های /// تولید می‌کند.",
          "انتشار: انتشار کریت در crates.io با یک دستور cargo publish.",
          "استانداردسازی ساختار: هر پروژه راستی در دنیا شکل یکسانی دارد؛ ورود به هر مخزن آسان است.",
        ],
      },
      {
        type: "p",
        text: "اکوسیستم crates.io با بیش از صد هزار کریت، ستون این یکپارچگی است: یک فایل Cargo.toml، یک دستور cargo build و همه وابستگی‌ها به‌صورت خودکار دانلود و کامپایل می‌شوند. این تجربه‌ای است که در C و ++C با مدیر پکیج اختصاصی زبان وجود ندارد.",
      },
      {
        type: "note",
        tone: "info",
        text: "Cargo بخشی از توزیع رسمی Rust است؛ یعنی ابزار build و مدیر پکیج و کامپایلر همه از یک تیم و با یک نسخه‌بندی منتشر می‌شوند و هیچ ناسازگاری بین آن‌ها پیش نمی‌آید.",
      },
    ],
    keyPoints: [
      "rustc فقط کامپایل می‌کند؛ Cargo مدیریت کل پروژه را بر عهده دارد",
      "وابستگی‌ها، تست، مستندات و انتشار همه از یک فایل Cargo.toml خوانده می‌شوند",
      "Cargo.lock بازتولیدپذیری build را برای تیم و CI تضمین می‌کند",
      "crates.io اکوسیستم مرکزی کریت‌هاست و با Cargo یکپارچه است",
    ],
  },
  {
    slug: "creating-project",
    title: "ایجاد پروژه جدید",
    en: "Creating a new project",
    section: "راهنما",
    summary:
      "تفاوت cargo new و cargo init، انتخاب بین برنامه اجرایی و کتابخانه با --lib و گزینه‌های مهم هر دستور.",
    blocks: [
      { type: "h3", text: "new در برابر init" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `# new: پوشه جدید می‌سازد و داخلش پروژه راه می‌اندازد
cargo new my-app
cargo new my-lib --lib

# init: پوشه فعلی را تبدیل به پکیج می‌کند
mkdir stats && cd stats
cargo init          # برای برنامه اجرایی با src/main.rs
cargo init --lib    # برای کتابخانه با src/lib.rs`,
      },
      {
        type: "p",
        text: "قاعده ساده: وقتی از هیچ شروع می‌کنید از new استفاده کنید و وقتی پوشه‌ای دارید که می‌خواهید پکیج شود (مثلاً یک مخزن git موجود) از init. هر دو دستور به‌صورت پیش‌فرض یک مخزن git می‌سازند.",
      },
      { type: "h3", text: "برنامه اجرایی یا کتابخانه؟" },
      {
        type: "code",
        lang: "text",
        title: "تفاوت ساختار خروجی",
        text: `cargo new my-app        # پیش‌فرض: برنامه اجرایی (bin)
my-app/
└── src/main.rs         # تابع fn main نقطه ورود است

cargo new my-lib --lib  # کتابخانه (lib)
my-lib/
└── src/lib.rs          # بدون تابع main؛ برای استفاده دیگران`,
      },
      {
        type: "code",
        lang: "toml",
        title: "نوع پکیج در Cargo.toml",
        text: `[package]
name = "my-lib"
version = "0.1.0"
edition = "2024"

# پیش‌فرض بدون این بخش‌ها: bin اگر main.rs و lib اگر lib.rs باشد
[lib]
path = "src/lib.rs"`,
      },
      { type: "h3", text: "گزینه‌های پرکاربرد" },
      {
        type: "list",
        items: [
          "--lib — ساخت کتابخانه به‌جای برنامه اجرایی.",
          "--bin name — ساخت پکیج با یک برنامه اجرایی مشخص.",
          "--vcs none — جلوگیری از ساخت مخزن git (پیش‌فرض git است).",
          "--name — تعیین نام پکیج هنگام استفاده از init در پوشه‌ای با نام متفاوت.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `# پروژه بدون git — مناسب وقتی خودتان مخزن را جدا مدیریت می‌کنید
cargo new trial --vcs none

# یک پکیج با چند برنامه اجرایی را بعداً با پوشه src/bin اضافه می‌کنید`,
      },
    ],
    keyPoints: [
      "cargo new پوشه جدید می‌سازد و cargo init پوشه فعلی را پکیج می‌کند",
      "پیش‌فرض bin است؛ با --lib کتابخانه می‌سازید",
      "src/main.rs نقطه ورود برنامه و src/lib.rs کتابخانه است",
      "دو دستور به‌صورت پیش‌فرض git می‌سازند؛ با --vcs none خاموش می‌شود",
    ],
  },
  {
    slug: "dependencies",
    title: "مدیریت وابستگی‌ها",
    en: "Managing dependencies",
    section: "راهنما",
    summary:
      "افزودن وابستگی با cargo add، فهم SemVer، به‌روزرسانی با update و تفاوت وابستگی‌های normal و dev و build.",
    blocks: [
      { type: "h3", text: "افزودن وابستگی" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo add serde                          # آخرین نسخه پایدار
cargo add serde --features derive        # با feature های دلخواه
cargo add rand@0.8.5                     # نسخه مشخص
cargo add tokio --features full
cargo add my-utils --path ../my-utils    # وابستگی محلی
cargo remove serde                       # حذف`,
      },
      {
        type: "p",
        text: "هر add، مدخل مربوطه را در بخش [dependencies] فایل Cargo.toml می‌نویسد و در اولین build بعدی، Cargo آن را دانلود و کامپایل می‌کند. نوشتن دستی هم مجاز است؛ فقط پس از آن Cargo.lock خودش به‌روز می‌شود.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
serde = "1.0"                       # هر نسخه سازگار با 1.0
tokio = { version = "1", features = ["full"] }
rand = "=0.8.5"                     # دقیقاً این نسخه
my-utils = { path = "../my-utils" }`,
      },
      { type: "h3", text: "سه نوع وابستگی" },
      {
        type: "code",
        lang: "toml",
        title: "نحوه تعریف هر نوع",
        text: `[dependencies]
serde = "1.0"

[dev-dependencies]
# فقط برای تست و example ها کامپایل می‌شود
criterion = "0.5"

[build-dependencies]
# فقط برای اجرای build.rs در زمان build
cc = "1.0"`,
      },
      {
        type: "p",
        text: "وابستگی normal کد اصلی برنامه است، dev-dependencies فقط در تست‌ها و example ها و bench ها در دسترس است و به فایل اجرایی نهایی راه پیدا نمی‌کند، و build-dependencies در اسکریپت build.rs اجرا می‌شوند که مثلاً برای کامپایل کد C استفاده می‌شود.",
      },
      { type: "h3", text: "به‌روزرسانی" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo update                     # همه به جدیدترین نسخه مجاز
cargo update serde               # فقط serde
cargo update --precise 1.0.210 serde   # قفل روی یک نسخه دقیق
cargo update --dry-run           # فقط نشان بده چه می‌شود`,
      },
      {
        type: "note",
        tone: "info",
        text: "قاعده SemVer: مشخصه 1.0 یعنی بالاتر یا برابر 1.0.0 و کمتر از 2.0.0؛ پس Cargo تا وقتی شما اجازه ندهید هرگز به نسخه‌ای با تغییر سازگاری‌شکن نمی‌رود. به‌روزرسانی فقط در محدوده‌ای که شما اجازه داده‌اید انجام می‌شود.",
      },
    ],
    keyPoints: [
      "cargo add وابستگی را هم در Cargo.toml می‌نویسد و هم در کش ثبت می‌کند",
      "نسخه‌ها به سبک SemVer نوشته می‌شوند و پیش‌فرض سازگار است",
      "dev-dependencies برای تست و build-dependencies برای build.rs است",
      "cargo update در محدوده مجاز شما به‌روز می‌کند و Cargo.lock را تغییر می‌دهد",
    ],
  },
  {
    slug: "package-layout",
    title: "ساختار پکیج",
    en: "Package layout",
    section: "راهنما",
    summary:
      "مقررات پوشه‌های یک پکیج کامل: src و tests و examples و benches و src/bin و نقش هر کدام در build.",
    blocks: [
      {
        type: "p",
        text: "Cargo بر اساس مقررات ثابت، هر پوشه را با نقش مشخصی شناسایی می‌کند؛ لازم نیست چیزی در Cargo.toml تعریف کنید مگر اینکه مسیر غیرمتعارف بخواهید. این قرارداد باعث می‌شود هر مخزن راستی در دنیا شکل آشنایی داشته باشد.",
      },
      {
        type: "code",
        lang: "text",
        title: "درخت کامل یک پکیج",
        text: `my-package/
├── Cargo.toml
├── Cargo.lock
├── build.rs            # (اختیاری) اسکریپت زمان build
├── src/
│   ├── main.rs         # برنامه اجرایی
│   ├── lib.rs          # کتابخانه؛ می‌تواند کنار main.rs باشد
│   ├── bin/
│   │   └── tool.rs     # هر فایل اینجا یک برنامه اجرایی جدا است
│   └── utils.rs        # ماژول داخلی
├── tests/
│   └── integration.rs  # هر فایل = یک crate تست یکپارچه
├── examples/
│   └── demo.rs         # اجرا با cargo run --example demo
└── benches/
    └── bench.rs        # اجرا با cargo bench`,
      },
      { type: "h3", text: "نقش هر پوشه" },
      {
        type: "list",
        items: [
          "src — کد اصلی؛ main.rs برای اجرایی و lib.rs برای کتابخانه.",
          "src/bin — هر فایل داخل این پوشه به یک برنامه اجرایی مستقل تبدیل می‌شود.",
          "tests — تست‌های یکپارچه که پکیج شما را مثل مصرف‌کننده بیرونی تست می‌کنند.",
          "examples — مثال‌های اجرایی که با cargo run --example اجرا می‌شوند.",
          "benches — بنچمارک‌ها که با cargo bench اجرا می‌شوند.",
          "build.rs — اسکریپت Rust که قبل از کامپایل پکیج اجرا می‌شود.",
        ],
      },
      { type: "h3", text: "دستورات مرتبط با این پوشه‌ها" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo run                        # اجرای برنامه اصلی
cargo run --bin tool             # اجرای یکی از برنامه‌های src/bin
cargo run --example demo         # اجرای یک example
cargo test                       # اجرای همه تست‌ها
cargo bench                      # اجرای بنچمارک‌ها`,
      },
      { type: "h3", text: "مسیرهای سفارشی" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[lib]
name = "my_package"
path = "src/lib.rs"

[[bin]]
name = "server"
path = "src/main.rs"

[[bin]]
name = "tool"
path = "src/bin/tool.rs"`,
      },
      {
        type: "note",
        tone: "tip",
        text: "اگر هم lib.rs و هم main.rs دارید، main.rs معمولاً فقط نقطه ورود نازک است و منطق اصلی در lib.rs قرار می‌گیرد؛ این کار تست‌پذیری و استفاده مجدد از کد را ساده می‌کند.",
      },
    ],
    keyPoints: [
      "Cargo پوشه‌ها را با مقررات ثابت شناسایی می‌کند و تعریف اجباری ندارد",
      "src/bin برای داشتن چند برنامه اجرایی در یک پکیج است",
      "tests و examples و benches نقش‌های جداگانه با دستور اجرای خودشان دارند",
      "مسیرهای غیرمتعارف با [lib] و [[bin]] در Cargo.toml تعریف می‌شوند",
    ],
  },
  {
    slug: "workspaces",
    title: "Workspace ها",
    en: "Workspaces",
    section: "راهنما",
    summary:
      "مدیریت چند پکیج مرتبط در یک مخزن با یک Cargo.toml ریشه، قفل مشترک و وابستگی‌های هم‌رسیده در سطح workspace.",
    blocks: [
      {
        type: "p",
        text: "Workspace گروهی از پکیج‌هاست که با هم version گذاری، build و تست می‌شوند. کاربرد اصلی پروژه‌های چندجزئی است: یک core کتابخانه‌ای، یک server و یک app که همه با هم یک مخزن و یک قفل وابستگی مشترک دارند.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml ریشه workspace",
        text: `[workspace]
resolver = "2"
members = ["core", "server", "app"]`,
      },
      { type: "h3", text: "اعضای workspace" },
      {
        type: "code",
        lang: "toml",
        title: "app/Cargo.toml",
        text: `[package]
name = "app"
version = "0.1.0"
edition = "2024"

[dependencies]
core = { path = "../core" }
serde = { workspace = true }     # نسخه از ریشه workspace می‌آید`,
      },
      { type: "h3", text: "وابستگی‌های مشترک در ریشه" },
      {
        type: "code",
        lang: "toml",
        title: "تعریف یک‌بار، استفاده در همه اعضا",
        text: `[workspace.dependencies]
serde = "1.0"
tokio = { version = "1", features = ["full"] }

# در هر عضو فقط می‌نویسید:
# serde = { workspace = true }`,
      },
      {
        type: "p",
        text: "در workspace فقط یک Cargo.lock و یک پوشه target مشترک وجود دارد: در ریشه. یعنی یک وابستگی در همه اعضا فقط یک‌بار دانلود و کامپایل می‌شود و نسخه آن در همه اعضا یکسان است؛ این همان چیزی است که از ناسازگاری نسخه‌ها جلوگیری می‌کند.",
      },
      { type: "h3", text: "کار با اعضا" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build --workspace          # build همه اعضا
cargo run -p app                 # اجرای فقط یک عضو
cargo test -p core               # تست فقط یک عضو
cargo test --workspace           # تست همه اعضا
cargo tree -p server             # درخت وابستگی یک عضو`,
      },
      {
        type: "note",
        tone: "tip",
        text: "عضوها می‌توانند هم‌زمان با glob مشخص شوند: members = [\"crates/*\"] برای هر پکیجی داخل پوشه crates. فایل‌های اعضا نباید داخل پوشه دیگری از اعضا قرار بگیرند.",
      },
    ],
    keyPoints: [
      "ریشه workspace با بخش [workspace] تعریف می‌شود و members فهرست اعضاست",
      "یک Cargo.lock و یک target مشترک برای کل workspace وجود دارد",
      "workspace.dependencies نسخه وابستگی‌ها را یک‌بار در ریشه متمرکز می‌کند",
      "با -p روی یک عضو کار می‌کنید و با --workspace روی همه",
    ],
  },
  {
    slug: "toml-vs-lock",
    title: "Cargo.toml در برابر Cargo.lock",
    en: "Cargo.toml vs Cargo.lock",
    section: "راهنما",
    summary:
      "Cargo.toml خواسته‌های شما را می‌نویسد و Cargo.lock دقیقاً همان چیزی را که build شد قفل می‌کند؛ قاعده کامیت‌کردن هر یک فرق دارد.",
    blocks: [
      {
        type: "p",
        text: "دو فایل با نقش متفاوت: Cargo.toml نوشته و ویرایش‌شده توسط شماست و محدوده مجاز نسخه‌ها را تعیین می‌کند؛ Cargo.lock کاملاً خودکار است و نسخه دقیقی که واقعاً انتخاب شد را با همه وابستگی‌های غیرمستقیم ثبت می‌کند.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml — محدوده مجاز",
        text: `[dependencies]
serde = "1.0"`,
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.lock — نسخه دقیق انتخاب‌شده",
        text: `[[package]]
name = "serde"
version = "1.0.203"
source = "registry+https://github.com/rust-lang/crates.io-index"`,
      },
      { type: "h3", text: "قفل و بازکردن قفل" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build                      # در محدوده مجاز از lock می‌خواند
cargo update                     # بازکردن قفل و گرفتن جدیدترین‌ها
cargo update --precise 1.0.210 serde   # قفل روی نسخه مشخص`,
      },
      {
        type: "p",
        text: "چرا lock مهم است: اگر serde در crates.io نسخه جدیدی منتشر کند، شما هم‌چنان نسخه قفل‌شده را build می‌کنید تا خودتان دستور update بدهید. به همین دلیل build دو نفر از تیم یا ماشین CI با شما دقیقاً یکی است.",
      },
      { type: "h3", text: "قاعده کامیت" },
      {
        type: "list",
        items: [
          "برنامه اجرایی (bin): Cargo.lock را کامیت کنید تا build همه دقیقاً یکسان باشد.",
          "کتابخانه (lib): معمولاً lock را کامیت نمی‌کنند چون مصرف‌کننده‌ها قفل خودشان را دارند.",
          "Cargo.lock را دستی ویرایش نکنید؛ از update و add استفاده کنید.",
          "تناقض نسخه‌ها را با cargo tree --duplicates بررسی کنید.",
        ],
      },
      {
        type: "note",
        tone: "warn",
        text: "کامیت‌نکردن Cargo.lock در پروژه‌های اجرایی، خطای build های ناشناخته تولید می‌کند: روزی می‌رسد که یک وابستگی غیرمستقیم نسخه جدیدی منتشر می‌کند و CI شما بدون هیچ تغییری می‌شکند.",
      },
    ],
    keyPoints: [
      "Cargo.toml محدوده مجاز است و Cargo.lock انتخاب دقیق و خودکار",
      "lock هم‌چنان معتبر می‌ماند تا خودتان دستور update بدهید",
      "برای bin ها lock را کامیت کنید؛ برای lib ها معمولاً نه",
      "Cargo.lock را هرگز دستی ویرایش نکنید",
    ],
  },
  {
    slug: "manifest-format",
    title: "فرمت کامل Cargo.toml",
    en: "The manifest format",
    section: "مرجع",
    summary:
      "مرجع فیلدهای فایل مانیفست: بخش package، تعریف lib و bin ها، features و profiles و انتخاب edition.",
    blocks: [
      {
        type: "p",
        text: "Cargo.toml با فرمت TOML نوشته می‌شود و بخش‌های آن کل رفتار پکیج را کنترل می‌کنند. یک مانیفست کامل با بخش‌های پرکاربرد شبیه این است:",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml کامل",
        text: `[package]
name = "my-app"
version = "2.1.0"
edition = "2021"
rust-version = "1.75"                      # حداقل نسخه کامپایلر (MSRV)
authors = ["Sara Ahmadi <sara@example.com>"]
description = "یک ابزار کوچک خط فرمان"
license = "MIT OR Apache-2.0"
repository = "https://github.com/user/my-app"
keywords = ["cli", "tool"]
categories = ["command-line-utilities"]
readme = "README.md"
default-run = "my-app"                     # وقتی چند bin دارید

[lib]
name = "my_app"
path = "src/lib.rs"

[[bin]]
name = "my-app"
path = "src/main.rs"

[features]
default = ["json"]
json = ["dep:serde_json"]

[dependencies]
serde = "1.0"
serde_json = { version = "1.0", optional = true }

[dev-dependencies]
assert_cmd = "2.0"

[profile.release]
lto = true
strip = true`,
      },
      { type: "h3", text: "فیلدهای اجباری و اختیاری" },
      {
        type: "list",
        items: [
          "name و version اجباری‌اند؛ بقیه فیلدهای [package] اختیاری.",
          "edition پیش‌فرض 2015 است و بهتر است صریح بنویسید.",
          "description و license برای انتشار در crates.io اجباری‌اند.",
          "rust-version حداقل نسخه کامپایلر مورد نیاز را اعلام می‌کند.",
          "publish = false انتشار پکیج را در crates.io غیرفعال می‌کند.",
        ],
      },
      { type: "h3", text: "ویرایش‌ها (Editions)" },
      {
        type: "list",
        items: [
          "2015 — ویرایش اول؛ کدهای قدیمی.",
          "2018 — مسیرهای ماژول ساده‌تر و async در راه.",
          "2021 — حلقه for روی آرایه‌ها و TryFrom در prelude.",
          "2024 — از Rust 1.85؛ سخت‌گیرتر در unsafe و تغییرات جزئی زبان.",
        ],
      },
      {
        type: "note",
        tone: "info",
        text: "ویرایش هرگز کد قبلی را نمی‌شکند: هر ویرایش مجموعه‌ای از افزوده‌ها است و پکیج‌های مختلف با ویرایش‌های مختلف می‌توانند در یک پروژه هم‌زیستی کنند.",
      },
    ],
    keyPoints: [
      "فقط name و version در [package] اجباری‌اند",
      "[[bin]] آرایه است چون می‌توانید چند bin تعریف کنید",
      "description و license پیش‌نیاز انتشار در crates.io هستند",
      "ویرایش‌ها سازگار رو به جلو هستند و به‌روزرسانی‌شان امن است",
    ],
  },
  {
    slug: "dependency-spec",
    title: "مشخص‌کردن وابستگی‌ها",
    en: "Specifying dependencies",
    section: "مرجع",
    summary:
      "همه شکل‌های نوشتن وابستگی: الزامات نسخه مثل علامت‌های توان و مد و ستاره، منبع‌های git و path، features و default-features و workspace.",
    blocks: [
      {
        type: "p",
        text: "هر وابستگی دو جزء دارد: منبع (crates.io یا git یا path) و الزام نسخه. رایج‌ترین شکل فقط رشته نسخه است که با قواعد SemVer تفسیر می‌شود:",
      },
      {
        type: "code",
        lang: "toml",
        title: "الزامات نسخه",
        text: `[dependencies]
serde = "1.0"          # یعنی ^1.0: بالای 1.0.0 و زیر 2.0.0
regex = "1.*"          # هر نسخه از شاخه 1
log = ">=1.0, <2.0"    # بازه دستی
rand = "=0.8.5"        # دقیقاً این نسخه
tool-pre = ">=1.0.0-alpha"   # اجازه نسخه پیش‌انتشار`,
      },
      { type: "h3", text: "معنی پیشوندها" },
      {
        type: "list",
        items: [
          "^1.2.3 (پیش‌فرض وقتی فقط عدد می‌نویسید): بالای 1.2.3 و زیر 2.0.0.",
          "~1.2.3: بالای 1.2.3 و زیر 1.3.0؛ فقط تغییرات patch مجاز است.",
          "=1.2.3: دقیقاً همان نسخه؛ هیچ انعطافی نیست.",
          "1.2 یعنی ^1.2 و عدد تنها مثل 1 یعنی ^1.",
          "*: هر نسخه؛ توصیه نمی‌شود چون بازتولیدپذیری از بین می‌رود.",
        ],
      },
      { type: "h3", text: "منبع‌های دیگر: path و git و workspace" },
      {
        type: "code",
        lang: "toml",
        title: "انواع منبع",
        text: `[dependencies]
# مسیر محلی — معمولاً برای اعضای workspace یا پکیج‌های کنار هم
my-utils = { path = "../my-utils" }

# مخزن git — با شاخه یا برچسب یا هاش کامیت
json-core = { git = "https://github.com/example/json-core", branch = "main" }
json-fork = { git = "https://github.com/example/json-core", tag = "v1.0.0" }

# بدون feature های پیش‌فرض
small = { version = "0.4", default-features = false }

# با feature های اضافه
tokio = { version = "1", features = ["rt", "macros"] }

# نسخه از تعریف مشترک workspace می‌آید
shared = { workspace = true }`,
      },
      { type: "h3", text: "feature های پیش‌فرض" },
      {
        type: "code",
        lang: "toml",
        title: "کنترل features هنگام تعریف وابستگی",
        text: `[dependencies]
# feature پیش‌فرض را خاموش و فقط مورد نیاز را روشن کن
serde = { version = "1.0", default-features = false, features = ["derive"] }

# همه feature ها یکجا
full-crate = { version = "2", features = ["full"] }`,
      },
      {
        type: "note",
        tone: "warn",
        text: "میان‌بر git را فقط برای وصله‌های موقت یا کریت‌های خصوصی استفاده کنید؛ در غیر این صورت از crates.io و نسخه SemVer بروید چون build بازتولیدپذیرتر و سریع‌تر می‌شود.",
      },
    ],
    keyPoints: [
      "رشته ساده نسخه یعنی ^ و سازگاری با SemVer",
      "~ فقط patch را باز می‌گذارد و = کاملاً قفل می‌کند",
      "path برای محلی و git برای مخزن و workspace برای متمرکزکردن نسخه",
      "default-features = false برای سبک‌کردن وابستگی‌ها",
    ],
  },
  {
    slug: "features",
    title: "Feature ها",
    en: "Features",
    section: "مرجع",
    summary:
      "feature فلگ‌های زمان کامپایل برای سبک یا سنگ‌کردن پکیج‌هاست: تعریف در Cargo.toml، مصرف با cfg(feature) و قانون یکسان‌سازی.",
    blocks: [
      {
        type: "p",
        text: "Feature ها به مصرف‌کننده اجازه می‌دهند فقط بخش‌های مورد نیاز یک کریت را کامپایل کند؛ مثلاً پشتیبانی json یا async که پیش‌فرض خاموش است. تعریف در Cargo.toml و مصرف در کد با cfg(feature) انجام می‌شود.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[features]
default = ["std"]
std = []
json = ["dep:serde_json"]     # روشن‌کردن وابستگی اختیاری
full = ["std", "json"]        # ترکیب feature ها

[dependencies]
serde_json = { version = "1.0", optional = true }`,
      },
      { type: "h3", text: "مصرف در کد" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `#[cfg(feature = "json")]
pub mod json_support {
    pub fn parse(text: &str) -> String {
        format!("parsed: {text}")
    }
}

#[cfg(not(feature = "json"))]
pub mod json_support {
    pub fn parse(_text: &str) -> String {
        String::from("json پشتیبانی نمی‌شود")
    }
}

pub fn hello() -> &'static str {
    "hello"
}`,
      },
      { type: "h3", text: "روشن و خاموش‌کردن هنگام build" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build --features json
cargo build --no-default-features              # بدون پیش‌فرض‌ها
cargo build --no-default-features --features full
cargo test --all-features                      # با همه feature ها`,
      },
      {
        type: "p",
        text: "قانون یکسان‌سازی (Feature Unification): اگر دو وابستگی از یک کریت با feature های متفاوت استفاده کنند، Cargo هر دو مجموعه را با هم روشن می‌کند و کریت فقط یک‌بار کامپایل می‌شود. یعنی نمی‌توانید از سطح بالا مطمئن باشید یک feature خاموش مانده است.",
      },
      {
        type: "list",
        items: [
          "feature ها باید additive باشند: روشن‌کردن هرگز نباید کد را بشکند.",
          "وابستگی اختیاری با optional = true تعریف و با dep:name در feature اشاره می‌شود.",
          "پیش‌فرض‌ها را سبک نگه دارید تا مصرف‌کننده را مجبور به سنگین‌شدن نکنید.",
          "برای دیدن چرا یک کریت با چه feature هایی آمده: cargo tree -e features.",
        ],
      },
    ],
    keyPoints: [
      "feature ها فلگ‌های زمان کامپایل با cfg(feature) در کد هستند",
      "dep:name وابستگی اختیاری را به یک feature وصل می‌کند",
      "یکسان‌سازی feature ها یعنی union در کل درخت وابستگی‌ها",
      "قانون طلایی: feature ها additive باشند و کد را نشکنند",
    ],
  },
  {
    slug: "profiles",
    title: "پروفایل‌های build",
    en: "Build profiles",
    section: "مرجع",
    summary:
      "پروفایل dev برای توسعه سریع و release برای خروجی نهایی؛ تنظیم opt-level و lto و strip و codegen-units و panic.",
    blocks: [
      {
        type: "p",
        text: "Cargo دو پروفایل پیش‌فرض دارد: dev که با cargo build و cargo run اجرا می‌شود و برای سرعت کامپایل بهینه است، و release که با فلگ --release اجرا می‌شود و برای سرعت اجرای نهایی بهینه است. هر دو را می‌توانید در Cargo.toml تنظیم کنید.",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[profile.dev]
opt-level = 0            # بدون بهینه‌سازی؛ سریع‌ترین کامپایل
debug = true             # اطلاعات دیباگ کامل

[profile.release]
opt-level = 3            # بیشترین بهینه‌سازی
lto = true               # Link-Time Optimization بین کل درخت
codegen-units = 1        # یک واحد کدنویسی؛ بهینه‌سازی بهتر و کامپایل کندتر
strip = true             # حذف symbol ها؛ خروجی کوچک‌تر
panic = "abort"          # به‌جای unwinding؛ خروجی کوچک‌تر و سریع‌تر`,
      },
      { type: "h3", text: "فیلدهای پرکاربرد" },
      {
        type: "list",
        items: [
          "opt-level — سطح بهینه‌سازی: 0 تا 3، و s برای حجم کم.",
          "lto — بهینه‌سازی در مرحله لینک؛ true یا fat یا thin.",
          "codegen-units — تعداد واحد موازی؛ کمتر یعنی بهینه‌سازی بهتر.",
          "strip — حذف اطلاعات(symbol ها) از فایل اجرایی نهایی.",
          "debug — تولید اطلاعات دیباگ برای gdb و lldb.",
          "panic — استراتژی panic: unwind پیش‌فرض یا abort.",
        ],
      },
      { type: "h3", text: "استفاده" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build --release
cargo run --release
cargo test --release
cargo run --release -- --serve     # فلگ بعد از -- به برنامه می‌رسد`,
      },
      {
        type: "note",
        tone: "warn",
        text: "کد debug تا ده‌ها برابر کندتر از release است؛ هرگز عملکرد واقعی را با cargo run نسنجید. سنجه‌های سرعت همیشه با --release گرفته می‌شوند.",
      },
      {
        type: "p",
        text: "پروفایل سفارشی هم می‌سازید: هر [profile.NAME] جدید مثل release-lto از روی release ارث می‌برد و با cargo build --profile release-lto استفاده می‌شود.",
      },
    ],
    keyPoints: [
      "dev برای چرخه توسعه سریع و release برای خروجی نهایی",
      "lto و codegen-units = 1 بهترین بهینه‌سازی را می‌دهند ولی کامپایل را کند می‌کنند",
      "strip خروجی نهایی را کوچک‌تر می‌کند",
      "سنجش عملکرد همیشه با --release و نه با build پیش‌فرض",
    ],
  },
  {
    slug: "commands",
    title: "مرجع دستورات",
    en: "Command reference",
    section: "مرجع",
    summary:
      "جدول کامل دستورات cargo با توضیح کوتاه فارسی و فلگ‌های مهمی که در کار روزمره به کار می‌آیند.",
    blocks: [
      {
        type: "p",
        text: "این جدول، مرجع سریع دستورات پرکاربرد cargo است؛ توضیح فارسی بعد از هر دستور نقش آن را می‌گوید:",
      },
      {
        type: "code",
        lang: "bash",
        title: "دستورات Cargo",
        text: `cargo new <name>            — ساخت پروژه جدید با ساختار استاندارد
cargo init                  — تبدیل پوشه فعلی به پکیج Cargo
cargo build [--release]     — کامپایل؛ خروجی در target/debug یا target/release
cargo run [--release]       — کامپایل در صورت نیاز و اجرا
cargo test                  — اجرای همه تست‌ها
cargo check                 — بررسی سریع خطاها بدون تولید فایل اجرایی
cargo clippy [-- -D warnings] — لینتر رسمی با صدها قانون نرمه
cargo fmt                   — فرمت‌بندی کد طبق استاندارد رسمی
cargo add <crate>           — افزودن وابستگی به Cargo.toml
cargo remove <crate>        — حذف وابستگی از Cargo.toml
cargo update                — به‌روزرسانی Cargo.lock در محدوده مجاز
cargo tree [--duplicates]   — نمایش درخت وابستگی‌ها
cargo doc [--open]          — ساخت مستندات HTML از کامنت‌های ///
cargo clean                 — پاک‌کردن پوشه target
cargo fix                   — اعمال خودکار پیشنهادهای کامپایلر
cargo login <token>         — ذخیره توکن crates.io
cargo publish               — انتشار پکیج در crates.io
cargo pack [--list]         — ساخت فایل .crate برای انتشار
cargo install <crate>       — نصب فایل اجرایی در ~/.cargo/bin
cargo search <term>         — جستجوی کریت در crates.io`,
      },
      { type: "h3", text: "فلگ‌های پرکاربرد سراسری" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build --release          # پروفایل release با بهینه‌سازی
cargo build --offline          # بدون شبکه؛ فقط از کش محلی
cargo build --target x86_64-pc-windows-gnu   # کامپایل برای هدف دیگر
cargo run --release -- --help  # فلگ بعد از -- به برنامه خودتان می‌رسد
cargo test -- --nocapture      # خروجی println در تست‌ها را نشان بده
cargo build -p my-lib          # فقط یک پکیج از workspace`,
      },
      { type: "h3", text: "دستورات کمتر شناخته‌شده اما مفید" },
      {
        type: "list",
        items: [
          "cargo tree — دیدن اینکه هر وابستگی از کجا آمده و کدام تکراری است.",
          "cargo fix — تصحیح خودکار هشدارها؛ در چرخه ارتقای نسخه کامپایلر بسیار مفید.",
          "cargo doc --open — ساخت و بازکردن مستندات خود پروژه و وابستگی‌ها.",
          "cargo install — نصب ابزارهای خط فرمان راستی مثل ripgrep و cargo-watch.",
          "cargo verify-project — اعتبارسنجی ساختار و مانیفست پکیج.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "cargo help <command> و فلگ --help روی هر دستور، مرجع کامل همان دستور را می‌دهد؛ مثلاً cargo help build همه فلگ‌های build را توضیح می‌دهد.",
      },
    ],
    keyPoints: [
      "check و clippy برای بازخورد سریع و fmt برای استانداردسازی کد",
      "add و remove و update چرخه کامل مدیریت وابستگی را می‌سازند",
      "--release و --offline و --target سه فلگ پرکاربرد سراسری",
      "همه فلگ‌ها بعد از -- به برنامه شما می‌روند نه به Cargo",
    ],
  },
  {
    slug: "publishing",
    title: "انتشار در crates.io",
    en: "Publishing to crates.io",
    section: "مرجع",
    summary:
      "از آماده‌سازی متادیتا و بسته‌بندی تا انتشار واقعی و yank؛ همچنین قانون تغییرناپذیری نسخه‌های منتشرشده.",
    blocks: [
      {
        type: "p",
        text: "انتشار یک کریت در crates.io چند گام دارد: ورود با توکن، آماده‌سازی متادیتای کامل، بررسی بسته و در نهایت publish. نسخه‌های منتشرشده هرگز قابل حذف نیستند؛ فقط با yank می‌توان آن‌ها را از دسترس مصرف‌کننده‌های جدید خارج کرد.",
      },
      { type: "h3", text: "متادیتای لازم در Cargo.toml" },
      {
        type: "code",
        lang: "toml",
        title: "حداقل متادیتای قابل انتشار",
        text: `[package]
name = "my-utils"
version = "0.1.0"
edition = "2024"
description = "ابزارهای کوچک برای کار با رشته‌ها"
license = "MIT OR Apache-2.0"
repository = "https://github.com/username/my-utils"
readme = "README.md"`,
      },
      {
        type: "p",
        text: "فیلدهای description و license اجباری‌اند و بدون آن‌ها cargo publish خطا می‌دهد. نام پکیج باید در crates.io یکتا باشد؛ اگر گرفته شده باشد باید نام دیگری انتخاب کنید.",
      },
      { type: "h3", text: "چرخه انتشار" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo login                        # توکن را از crates.io/me بگیرید و اینجا بچسبانید
cargo pack --list                  # چه فایل‌هایی داخل بسته می‌روند؟
cargo publish --dry-run            # شبیه‌سازی کامل بدون انتشار واقعی
cargo publish                      # انتشار واقعی و تغییرناپذیر
cargo yank my-utils@0.1.1          # خارج‌کردن نسخه خراب از دسترس جدیدها`,
      },
      { type: "h3", text: "چک‌لیست پیش از publish" },
      {
        type: "list",
        items: [
          "cargo test سبز است و cargo clippy بدون هشدار.",
          "description و license و repository تنظیم شده‌اند.",
          "README.md مفید است و مثال استفاده دارد.",
          "با cargo pack --list مطمئن شوید فایل اضافه‌ای داخل بسته نمی‌رود.",
          "نسخه را نسبت به انتشار قبلی بالا برده‌اید.",
        ],
      },
      {
        type: "note",
        tone: "warn",
        text: "yank نسخه را حذف نمی‌کند: پروژه‌هایی که قبلاً آن را در Cargo.lock دارند می‌توانند build کنند ولی پروژه‌های جدید آن را نمی‌گیرند. yank فقط برای نسخه‌های خراب یا آسیب‌پذیر است.",
      },
    ],
    keyPoints: [
      "description و license برای publish اجباری‌اند",
      "همیشه اول --dry-run و pack --list را اجرا کنید",
      "نسخه منتشرشده تغییرناپذیر است و حذف وجود ندارد",
      "yank فقط جلوی گرفتن نسخه خراب توسط پروژه‌های جدید را می‌گیرد",
    ],
  },
  {
    slug: "config",
    title: "پیکربندی Cargo",
    en: "Configuration",
    section: "مرجع",
    summary:
      "فایل config.toml در پوشه .cargo: تعریف alias ها، جایگزینی registry و تنظیمات هدف‌های کامپایل.",
    blocks: [
      {
        type: "p",
        text: "Cargo پیکربندی را از فایل‌های .cargo/config.toml می‌خواند: در پوشه پروژه برای تنظیمات آن پروژه و در پوشه خانگی برای تنظیمات سراسری. این فایل جدا از Cargo.toml است و توسط شما ساخته می‌شود نه cargo new.",
      },
      {
        type: "code",
        lang: "toml",
        title: ".cargo/config.toml",
        text: `[alias]
r = "run"
rr = "run --release"
t = "test --workspace"
lint = "clippy -- -D warnings"

[net]
retry = 3

[build]
jobs = 8

[target.x86_64-unknown-linux-gnu]
linker = "clang"
rustflags = ["-C", "link-arg=-fuse-ld=lld"]`,
      },
      { type: "h3", text: "استفاده از alias ها" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo r          # همان cargo run
cargo rr         # همان cargo run --release
cargo t          # همان cargo test --workspace
cargo lint       # همان cargo clippy -- -D warnings`,
      },
      { type: "h3", text: "جایگزینی registry" },
      {
        type: "code",
        lang: "toml",
        title: "آینه‌سازی crates.io برای شبکه‌های محدود",
        text: `[source.crates-io]
replace-with = "my-mirror"

[source.my-mirror]
registry = "sparse+https://mirror.example.com/index/"`,
      },
      {
        type: "p",
        text: "ترتیب اولویت خواندن پیکربندی: فلگ‌های خط فرمان، سپس config.toml پوشه پروژه، سپس config.toml پوشه‌های والد تا ریشه، و در نهایت config.toml پوشه خانگی. یعنی تنظیم پروژه بر تنظیم سراسری غلبه می‌کند.",
      },
      {
        type: "note",
        tone: "info",
        text: "با دستور cargo config get می‌توانید مقدار نهایی هر کلید پیکربندی را ببینید؛ مثلاً cargo config get build.jobs. این دستور از نسخه ۱.۸۴ به بعد پایدار است.",
      },
    ],
    keyPoints: [
      "پیکربندی در .cargo/config.toml و جدا از Cargo.toml است",
      "alias ها میان‌برهای شخصی برای دستورات طولانی می‌سازند",
      "با source های جایگزین می‌توان crates.io را به آینه داخلی ریدایرکت کرد",
      "پیکربندی پروژه بر پیکربندی سراسری غلبه می‌کند",
    ],
  },
  {
    slug: "environment-variables",
    title: "متغیرهای محیطی",
    en: "Environment variables",
    section: "مرجع",
    summary:
      "متغیرهایی که رفتار Cargo را کنترل می‌کنند مثل CARGO_HOME و RUSTFLAGS و CARGO_TARGET_DIR و متغیرهایی که Cargo به کد شما می‌دهد.",
    blocks: [
      {
        type: "p",
        text: "Cargo برای پیکربندی رفتار بدون دست‌زدن به فایل‌ها، مجموعه‌ای از متغیرهای محیطی را می‌خواند. پرکاربردترین‌ها:",
      },
      {
        type: "code",
        lang: "bash",
        title: "متغیرهای کنترل رفتار Cargo",
        text: `CARGO_HOME=$HOME/.cargo            # محل کش registry و ابزارهای نصب‌شده
CARGO_TARGET_DIR=/tmp/shared-target  # تغییر محل پوشه target
RUSTFLAGS="-C target-cpu=native"     # فلگ‌های اضافه برای rustc
CARGO_BUILD_TARGET=x86_64-unknown-linux-musl   # هدف پیش‌فرض build
CARGO_INCREMENTAL=0                  # خاموش‌کردن کامپایل افزایشی
CARGO_HTTP_TIMEOUT=120               # مهلت درخواست‌های شبکه به ثانیه

# برای برنامه‌های خودتان هنگام اجرا:
RUST_BACKTRACE=1                     # نمایش backtrace هنگام panic
RUST_LOG=debug                       # سطح لاگ برای کریت‌هایی مثل env_logger`,
      },
      {
        type: "p",
        text: "جهت دیگر هم وجود دارد: Cargo هنگام build، مجموعه‌ای از متغیرها را برای پکیج ست می‌کند که کد شما می‌تواند آن‌ها را بخواند؛ رایج‌ترین کاربرد، چاپ نسخه و نام پکیج در زمان اجرا است.",
      },
      {
        type: "code",
        lang: "rust",
        title: "خواندن متغیرهایی که Cargo ست می‌کند",
        text: `fn main() {
    // این متغیرها هنگام build توسط Cargo ست می‌شوند
    println!("پکیج: {}", env!("CARGO_PKG_NAME"));
    println!("نسخه: {}", env!("CARGO_PKG_VERSION"));
    println!("مسیر مانیفست: {}", env!("CARGO_MANIFEST_DIR"));
}`,
      },
      { type: "h3", text: "متغیرهای پرکاربرد در build.rs" },
      {
        type: "list",
        items: [
          "CARGO_PKG_NAME و CARGO_PKG_VERSION — نام و نسخه پکیج.",
          "CARGO_MANIFEST_DIR — مسیر پوشه Cargo.toml پکیج.",
          "OUT_DIR — پوشه خروجی اسکریپت build برای فایل‌های تولیدشده.",
          "TARGET — سه‌گانه هدف کامپایل مثل x86_64-unknown-linux-gnu.",
          "CARGO_FEATURE_NAME — برای هر feature فعال یک متغیر CARGO_FEATURE_... ست می‌شود.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "برای سنجش دقیق محیط build در اسکریپت‌ها، از متغیرهای CARGO_... استفاده کنید نه از فراخوانی دستورات سیستم؛ این کار build را در CI و کش قابل پیش‌بینی‌تر می‌کند.",
      },
    ],
    keyPoints: [
      "CARGO_HOME محل کش و ابزارها و CARGO_TARGET_DIR محل خروجی‌هاست",
      "RUSTFLAGS فلگ‌های اضافه به کامپایلر را بدون تغییر Cargo.toml می‌دهد",
      "متغیرهای CARGO_PKG_NAME و CARGO_PKG_VERSION در زمان build برای کد ست می‌شوند",
      "RUST_BACKTRACE و RUST_LOG مربوط به اجرای برنامه‌اند نه کامپایل",
    ],
  },
  {
    slug: "build-cache",
    title: "کش build و پوشه target",
    en: "Build cache and target directory",
    section: "مرجع",
    summary:
      "چگونه Cargo فقط تغییرات را دوباره کامپایل می‌کند، ساختار پوشه target چیست و چطور کش را پاک یا هم‌رسان کنید.",
    blocks: [
      {
        type: "p",
        text: "Cargo همه خروجی‌های build را در پوشه target نگه می‌دارد و با اثرانگشت (fingerprint) تشخیص می‌دهد کدام پکیج تغییر کرده است؛ فقط همان‌ها دوباره کامپایل می‌شوند. به همین دلیل build دوم تقریباً فوری است.",
      },
      {
        type: "code",
        lang: "text",
        title: "ساختار پوشه target",
        text: `target/
├── debug/                        # خروجی cargo build و cargo run
│   ├── deps/                     # فایل‌های میانی هر وابستگی
│   ├── build/                    # خروجی اسکریپت‌های build.rs
│   └── my-app                    # فایل اجرایی نهایی
├── release/                      # خروجی cargo build --release
└── x86_64-pc-windows-gnu/        # خروجی وقتی --target می‌دهید`,
      },
      { type: "h3", text: "کامپایل افزایشی" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[profile.dev]
incremental = true     # پیش‌فرض در dev فعال است

[profile.release]
incremental = false    # پیش‌فرض در release خاموش؛ بهینه‌سازی کامل‌تر`,
      },
      {
        type: "p",
        text: "کامپایل افزایشی یعنی فقط واحدهای تغییریافته دوباره کامپایل شوند؛ این ویژگی در چرخه ویرایش-اجرا بیشترین سود را می‌دهد. در release به‌صورت پیش‌فرض خاموش است چون بهینه‌سازی سراسری مثل LTO با تکه‌تکه‌کردن سازگار نیست.",
      },
      { type: "h3", text: "پاک‌کردن و هم‌رساندن کش" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo clean                          # پاک‌کردن کامل target
cargo clean -p my-app                # فقط خروجی‌های یک پکیج
CARGO_TARGET_DIR=/tmp/shared-target cargo build   # کش مشترک بین مخزن‌ها
cargo build --target x86_64-unknown-linux-gnu     # خروجی در زیرپوشه همان هدف`,
      },
      {
        type: "list",
        items: [
          "پوشه target کاملاً تولیدشده است و با cargo clean از نو ساخته می‌شود.",
          "هر --target جدا یک زیرپوشه جدا می‌سازد؛ به همین دلیل کراس‌کامپایل با build معمولی تداخل ندارد.",
          "با CARGO_TARGET_DIR می‌توانید یک کش مشترک برای چند مخزن بسازید.",
          "حجم target می‌تواند چند گیگابایت شود؛ در CI پاک‌سازی منظم منطقی است.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "اگر build غیرمنتظره رفتار می‌کند و فایل‌های تولیدشده مشکوک‌اند، اولین گام cargo clean است؛ مشکل کش‌شده‌ها اغلب با یک پاک‌سازی حل می‌شود.",
      },
    ],
    keyPoints: [
      "Cargo با fingerprint فقط پکیج‌های تغییریافته را دوباره کامپایل می‌کند",
      "incremental در dev فعال و در release خاموش است",
      "cargo clean کش را کامل پاک می‌کند و build بعدی از صفر شروع می‌شود",
      "هر --target خروجی خودش را در زیرپوشه جدا نگه می‌دارد",
    ],
  },
];
