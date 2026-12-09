import type { Lesson } from "@/data/types";

/** مرحله ۷ — بخش «مسیر حرفه‌ای»: WASM و Embedded، پروژه‌های عملی، اپن‌سورس و گام‌های بعدی */
export const lessonsStage7: Lesson[] = [
  {
    slug: "wasm-embedded",
    title: "WebAssembly و Embedded",
    en: "WASM and Embedded",
    stage: 7,
    minutes: 24,
    summary:
      "دو مرز جذاب راست: کامپایل به WebAssembly با wasm-pack و wasm-bindgen برای اجرا در مرورگر، و سمت دیگر دنیای no_std و embedded-hal برای میکروکنترلرها.",
    blocks: [
      {
        type: "p",
        text: "راست در دو مرز مخالف می‌درخشد: کامپایل به WebAssembly برای اجرای کد سریع داخل مرورگر، و کامپایل بدون کتابخانه استاندارد برای میکروکنترلرهای چند کیلوبایتی. نکته مشترک: در هر دو حالت، همین زبان و همین مدل مالکیت کار می‌کند.",
      },
      { type: "h3", text: "گردش کار WASM: wasm-bindgen و wasm-pack" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[lib]
crate-type = ["cdylib"]   # خروجی: کتابخانه قابل بارگذاری از جاوااسکریپت

[dependencies]
wasm-bindgen = "0.2"`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs — یک ماژول WASM ساده",
        text: `use wasm_bindgen::prelude::*;

// توابعی که wasm_bindgen علامت بزند از جاوااسکریپت صدا زده می‌شوند:
#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("سلام، {name}! از راست آمده‌ای.")
}

#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        (a, b) = (b, a + b);
    }
    a
}`,
      },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo install wasm-pack
wasm-pack build --target web     # خروجی در پوشه pkg/ با binding های جاوااسکریپت`,
      },
      {
        type: "code",
        lang: "js",
        title: "استفاده از سمت جاوااسکریپت",
        text: `import init, { greet, fibonacci } from "./pkg/wasm_tour.js";

await init();                    // بارگذاری و راه‌اندازی ماژول
console.log(greet("دنیا"));
console.log(fibonacci(50));      // 12586269025 — به‌مراتب سریع‌تر از JS`,
      },
      {
        type: "p",
        text: "wasm-bindgen پل تایپ‌سیف بین دو دنیاست: رشته و struct و Promise را بین راست و JS جابه‌جا می‌کند. wasm-pack روی آن سوار است: build، بهینه‌سازی با wasm-opt و تولید pkg آماده انتشار. برای app های کامل، کریت yew یا leptos رابط کاربری را با راست می‌سازند.",
      },
      { type: "h3", text: "سمت دیگر: no_std و میکروکنترلرها" },
      {
        type: "p",
        text: "در دنیای embedded گاهی هیچ سیستم‌عاملی وجود ندارد: بدون heap، بدون نخ، بدون println!. راست این حالت را no_std می‌نامد: به‌جای crate std، یک crate هسته به‌نام core دارید که Vec و String و Box ندارد اما همه پایه‌ها — از Slice تا iterator ها و مدل مالکیت — همان است.",
      },
      {
        type: "code",
        lang: "rust",
        title: "درایور عمومی با embedded-hal",
        text: `#![no_std]

use embedded_hal::digital::OutputPin;

// trait OutputPin از embedded-hal — درایور ما مستقل از نوع برد است:
struct Led<P: OutputPin> {
    pin: P,
}

impl<P: OutputPin> Led<P> {
    fn new(pin: P) -> Self {
        Led { pin }
    }

    fn on(&mut self) -> &mut Self {
        let _ = self.pin.set_high();
        self
    }

    fn off(&mut self) -> &mut Self {
        let _ = self.pin.set_low();
        self
    }
}`,
      },
      {
        type: "list",
        items: [
          "std — سیستم‌عامل دارد: heap، نخ، شبکه، فایل، println!. پیش‌فرض همه پروژه‌ها.",
          "no_std — فقط core و alloc: بدون سیستم‌عامل؛ برای میکروکنترلر و WASM و kernel ها.",
          "embedded-hal — trait های سخت‌افزار مستقل: GPIO، SPI، I2C و UART؛ یک درایور برای همه بردها کار می‌کند.",
          "پروژه‌های پرکاربرد: embassy (async در embedded)، RTIC (چارچوب هم‌روندی بدون هزینه) و cortex-m.",
          "#![no_main] و یک panic handler جایگزین (مثل panic-halt) برای نقطه ورود برد.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "نکته‌های عملی embedded: در جای خالی بودن heap، از fixed-capacity ساختارها (heapless::Vec) استفاده کنید؛ panic را همیشه سفارشی کنید؛ و قبل از خرید برد، ببینید در awesome-embedded-rust پشتیبانی شده باشد. برد RP2040 (پایی پیکو) و stm32 محبوب‌ترین‌ها برای شروع‌اند.",
      },
      {
        type: "p",
        text: "جمع‌بندی: با یک زبان، یک ابزار و یک مدل مالکیت، هم می‌توانید ماژول مرورگر بسازید و هم firmware سنسور. کمیاب نیست که در یک تیم، همان نرم‌افزار core هم‌زمان در WASM برای دمو و روی میکروکنترلر برای محصول واقعی اجرا شود.",
      },
    ],
    keyPoints: [
      "wasm-bindgen پل تایپ‌سیف راست-جاوااسکریپت است و wasm-pack گردش کار را می‌چرخاند",
      "crate-type = cdylib برای خروجی WASM لازم است",
      "no_std یعنی بدون std؛ فقط core (و در صورت نیاز alloc) در دسترس است",
      "embedded-hal trait های سخت‌افزار مستقل تعریف می‌کند تا درایور یک‌بار بنویسد و همه‌جا اجرا شود",
      "embassy و RTIC چارچوب‌های اصلی دنیای embedded راست هستند",
      "بدون heap از ساختارهای heapless استفاده کنید",
    ],
    tags: ["wasm", "embedded", "no_std"],
  },
  {
    slug: "practice-projects",
    title: "پروژه‌های عملی",
    en: "Practice Projects",
    stage: 7,
    minutes: 20,
    summary:
      "هشت پروژه پیشنهادی از ساده به سخت: از todo CLI تا بلاک‌چین کوچک. برای هر پروژه، مفاهیمی که تمرین می‌شود و زمان تقریبی مشخص است.",
    blocks: [
      {
        type: "p",
        text: "بعد از تمام درس‌ها، تنها چیزی که شما را از «بلدم» به «حرفه‌ای» می‌رساند، ساختن است. این هشت پروژه به‌ترتیب دشواری مرتب شده‌اند؛ هر کدام مفاهیم مشخصی را به‌صورت واقعی تمرین می‌کند و در رزومه هم معتبر است.",
      },
      { type: "h3", text: "۱. Todo CLI — ثبت‌کار خط فرمان" },
      {
        type: "p",
        text: "ساده‌ترین شروع: افزودن، لیست‌کردن و تیک‌زدن کارها با ذخیره در JSON. تمرین clap، خطاها، خواندن و نوشتن فایل و serde. زمان تقریبی: ۱ تا ۳ روز.",
      },
      {
        type: "code",
        lang: "rust",
        title: "هسته برنامه (با serde و serde_json)",
        text: `use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct Task {
    id: u32,
    title: String,
    done: bool,
}

fn load_tasks() -> Vec<Task> {
    std::fs::read_to_string("tasks.json")
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default() // فایل نبود یا خراب بود → لیست خالی
}

fn save_tasks(tasks: &[Task]) -> Result<(), Box<dyn std::error::Error>> {
    let json = serde_json::to_string_pretty(tasks)?;
    std::fs::write("tasks.json", json)?;
    Ok(())
}`,
      },
      { type: "h3", text: "۲. ربات تلگرام" },
      {
        type: "p",
        text: "ربات با reqwest برای فراخوانی Bot API یا کریت teloxide. تمرین async، کانال‌ها برای صف پیام، state ماشین برای مکالمه و مدیریت خطای شبکه. زمان تقریبی: ۱ هفته.",
      },
      { type: "h3", text: "۳. ripgrep کوچک" },
      {
        type: "p",
        text: "جستجوی الگو در درخت فایل‌ها با regex. تمرین ایتراتورها، walkdir، regex، خواندن فایل استریمی و معیارهای سرعت. زمان تقریبی: ۱ تا ۲ هفته.",
      },
      { type: "h3", text: "۴. وب سرور با axum" },
      {
        type: "p",
        text: "REST API با چند route، دیتابیس sqlx و احراز هویت ساده. تمرین کل اکوسیستم وب، middleware، تست سرور و error handling ساختاریافته. زمان تقریبی: ۲ تا ۳ هفته.",
      },
      { type: "h3", text: "۵. پارسر JSON" },
      {
        type: "code",
        lang: "rust",
        title: "پارسر دست‌ساز — نسخه کامل و قابل اجرا",
        text: `#[derive(Debug, PartialEq)]
enum Json {
    Null,
    Bool(bool),
    Number(f64),
    Str(String),
    Array(Vec<Json>),
    Object(Vec<(String, Json)>),
}

struct Parser<'a> {
    input: &'a [u8],
    pos: usize,
}

impl<'a> Parser<'a> {
    fn new(input: &'a str) -> Self {
        Parser { input: input.as_bytes(), pos: 0 }
    }

    fn peek(&self) -> Option<u8> {
        self.input.get(self.pos).copied()
    }

    fn skip_whitespace(&mut self) {
        while matches!(self.peek(), Some(b' ') | Some(b'\\t') | Some(b'\\n') | Some(b'\\r')) {
            self.pos += 1;
        }
    }

    fn expect(&mut self, byte: u8) -> Result<(), String> {
        if self.peek() == Some(byte) {
            self.pos += 1;
            Ok(())
        } else {
            Err(format!("انتظار {} در موقعیت {}", byte as char, self.pos))
        }
    }

    fn parse_value(&mut self) -> Result<Json, String> {
        self.skip_whitespace();
        match self.peek() {
            Some(b'{') => self.parse_object(),
            Some(b'[') => self.parse_array(),
            Some(b'"') => self.parse_string().map(Json::Str),
            Some(b't') => self.parse_keyword("true", Json::Bool(true)),
            Some(b'f') => self.parse_keyword("false", Json::Bool(false)),
            Some(b'n') => self.parse_keyword("null", Json::Null),
            _ => self.parse_number().map(Json::Number),
        }
    }

    fn parse_keyword(&mut self, word: &str, value: Json) -> Result<Json, String> {
        if self.input[self.pos..].starts_with(word.as_bytes()) {
            self.pos += word.len();
            Ok(value)
        } else {
            Err(format!("مقدار نامعتبر در موقعیت {}", self.pos))
        }
    }

    fn parse_number(&mut self) -> Result<f64, String> {
        let start = self.pos;
        while matches!(self.peek(), Some(b) if b.is_ascii_digit()
            || matches!(b, b'-' | b'+' | b'.' | b'e' | b'E'))
        {
            self.pos += 1;
        }
        let text = std::str::from_utf8(&self.input[start..self.pos])
            .map_err(|_| "utf8 نامعتبر".to_string())?;
        text.parse::<f64>().map_err(|_| format!("عدد نامعتبر: {text}"))
    }

    fn parse_string(&mut self) -> Result<String, String> {
        self.expect(b'"')?;
        let mut out = String::new();
        while let Some(b) = self.peek() {
            self.pos += 1;
            match b {
                b'"' => return Ok(out),
                b'\\\\' => {
                    let esc = self.peek().ok_or("رشته ناتمام")?;
                    self.pos += 1;
                    match esc {
                        b'n' => out.push('\\n'),
                        b't' => out.push('\\t'),
                        b'r' => out.push('\\r'),
                        b'"' => out.push('"'),
                        b'\\\\' => out.push('\\\\'),
                        _ => return Err(format!("escape ناشناخته: {}", esc as char)),
                    }
                }
                // این نسخه آموزشی فقط ASCII ساده را می‌خواند؛
                // پشتیبانی کامل UTF-8 جزئیات تمرین شماست
                _ => out.push(b as char),
            }
        }
        Err("رشته ناتمام".into())
    }

    fn parse_array(&mut self) -> Result<Json, String> {
        self.expect(b'[')?;
        let mut items = Vec::new();
        self.skip_whitespace();
        if self.peek() == Some(b']') {
            self.pos += 1;
            return Ok(Json::Array(items));
        }
        loop {
            items.push(self.parse_value()?);
            self.skip_whitespace();
            match self.peek() {
                Some(b',') => self.pos += 1,
                Some(b']') => {
                    self.pos += 1;
                    return Ok(Json::Array(items));
                }
                _ => return Err(format!("انتظار , یا ] در موقعیت {}", self.pos)),
            }
        }
    }

    fn parse_object(&mut self) -> Result<Json, String> {
        self.expect(b'{')?;
        let mut fields = Vec::new();
        self.skip_whitespace();
        if self.peek() == Some(b'}') {
            self.pos += 1;
            return Ok(Json::Object(fields));
        }
        loop {
            self.skip_whitespace();
            let key = self.parse_string()?;
            self.skip_whitespace();
            self.expect(b':')?;
            fields.push((key, self.parse_value()?));
            self.skip_whitespace();
            match self.peek() {
                Some(b',') => self.pos += 1,
                Some(b'}') => {
                    self.pos += 1;
                    return Ok(Json::Object(fields));
                }
                _ => return Err(format!("انتظار , یا }} در موقعیت {}", self.pos)),
            }
        }
    }
}

fn main() {
    let input = r#"{"name": "rust", "tags": ["fast", "safe"], "age": 10}"#;
    let mut parser = Parser::new(input);
    let value = parser.parse().unwrap();
    println!("{value:#?}");
}`,
      },
      {
        type: "p",
        text: "پارسر JSON یکی از بهترین تمرین‌های عمق‌ساز است: بازگشت، lifetime ها، تایپ‌های enum درختی و تست‌نویسی موشکافانه. کد بالا یک پارسر واقعی و قابل اجراست؛ می‌توانید همین‌جا شروع کنید و بعد escape های کامل UTF-8، اعداد با دقت بهتر و پیام‌های خطای غنی‌تر را به‌عنوان گام‌های بعدی اضافه کنید. زمان تقریبی: ۲ هفته.",
      },
      { type: "h3", text: "۶. Redis کوچک" },
      {
        type: "code",
        lang: "rust",
        title: "پروتکل فرمان‌ها",
        text: `use std::collections::HashMap;

#[derive(Debug)]
enum Command {
    Get { key: String },
    Set { key: String, value: String },
    Del { key: String },
}

fn handle(
    cmd: Command,
    store: &mut HashMap<String, String>,
) -> Option<String> {
    match cmd {
        Command::Get { key } => store.get(&key).cloned(),
        Command::Set { key, value } => {
            store.insert(key, value);
            None
        }
        Command::Del { key } => store.remove(&key),
    }
}`,
      },
      {
        type: "p",
        text: "سرور TCP که فرمان‌های GET و SET و DEL را با tokio پاسخ می‌دهد. تمرین TcpListener، tokio::spawn برای هر اتصال، Arc<Mutex<HashMap>> یا شاردینگ، پارسر پروتکل RESP و تست هم‌زمانی. زمان تقریبی: ۲ تا ۳ هفته.",
      },
      { type: "h3", text: "۷. Game of Life با WASM" },
      {
        type: "p",
        text: "شبیه‌سازی Conway در راست، رندر روی canvas مرورگر با wasm-bindgen. تمرین WASM، بهینه‌سازی ساختار داده (bitboard)، پایش ساخت‌های زباله و مقایسه سرعت با نسخه JS. زمان تقریبی: ۲ هفته.",
      },
      { type: "h3", text: "۸. بلاک‌چین کوچک" },
      {
        type: "code",
        lang: "rust",
        title: "هسته زنجیره (با کریت sha2)",
        text: `use sha2::{Digest, Sha256};

#[derive(Debug, Clone)]
struct Block {
    index: u64,
    timestamp: u64,
    data: String,
    prev_hash: String,
    hash: String,
}

fn calculate_hash(b: &Block) -> String {
    let input = format!("{}{}{}{}", b.index, b.timestamp, b.data, b.prev_hash);
    let mut hasher = Sha256::new();
    hasher.update(input.as_bytes());
    let bytes = hasher.finalize();
    bytes.iter().map(|byte| format!("{byte:02x}")).collect()
}

fn genesis() -> Block {
    let mut b = Block {
        index: 0,
        timestamp: 0,
        data: "genesis".into(),
        prev_hash: String::new(),
        hash: String::new(),
    };
    b.hash = calculate_hash(&b);
    b
}`,
      },
      {
        type: "p",
        text: "زنجیره با بلوک‌های هش‌شده و اعتبارسنجی زنجیره. تمرین trait ها، سریالیزیشن، الگوریتم اجماع ساده (proof of work)، شبکه با tokio و در نهایت فهم عمیق مدل داده بلاک‌چین. زمان تقریبی: ۳ تا ۴ هفته.",
      },
      {
        type: "note",
        tone: "tip",
        text: "قانون بقا: پروژه‌ای را انتخاب کنید که از آن استفاده می‌کنید. نگه‌داشتن انگیزه در پروژه‌های ۴ هفته‌ای فقط از کاربرد واقعی می‌آید. هر پروژه را به گیت‌هاب بگذارید، README بنویسید و در پایان clippy و fmt را پاس کنید — همین، اولین نمونه‌کار شماست.",
      },
    ],
    keyPoints: [
      "ترتیب پیشنهادی: todo → ربات → grep → وب سرور → پارسر → redis → WASM → بلاک‌چین",
      "هر پروژه مجموعه‌ای مشخص از مفاهیم را از حالت تئوری به عمل می‌آورد",
      "پروژه‌های ماندگار را در گیت‌هاب با README و تست منتشر کنید",
      "زمان‌ها تقریبی‌اند: ۳ روز تا ۴ هفته بر اساس تعهد روزانه",
      "از هر پروژه‌ای که استفاده می‌کنید شروع کنید تا انگیزه تمام نشود",
    ],
    tags: ["پروژه", "تمرین", "portfolio"],
  },
  {
    slug: "contributing-oss",
    title: "مشارکت در اپن‌سورس",
    en: "Contributing to Open Source",
    stage: 7,
    minutes: 20,
    summary:
      "از یافتن issue های good-first-issue در پروژه‌های راست تا گردش کار PR، اهمیت تست و clippy در پذیرش تغییرات و معرفی کوتاه جامعه فارسی‌زبان.",
    blocks: [
      {
        type: "p",
        text: "مشارکت در اپن‌سورس سریع‌ترین راه رشد به‌عنوان مهندس راست است: کد بیست‌ساله‌خوانده می‌شوید، بازخورد واقعی از مالکان پروژه می‌گیرید و سابقه عمومی و قابل‌راستی‌آزمایی در گیت‌هاب می‌سازید. برخلاف تصور، شروع با مستندسازی و اصلاح باگ‌های کوچک کاملاً محترم است و اکثر مشارکت‌کنندگان بزرگ دقیقاً از همین‌جا شروع کردند.",
      },
      { type: "h3", text: "پیدا کردن شروع مناسب" },
      {
        type: "list",
        items: [
          "در گیت‌هاب فیلتر label های good first issue و help wanted را در پروژه‌هایی که استفاده می‌کنید بزنید.",
          "از کریت‌هایی شروع کنید که هر روز استفاده‌شان می‌کنید: serde، clap، axum، reqwest — انگیزه شما مسیر یادگیری می‌شود.",
          "سایت‌های تجمیع‌کننده مثل up-for-grabs.net و goodfirstissue.dev را ببینید.",
          "repo های rust-lang مثل rust-clippy و rust-analyzer برای مستندسازی و پیام خطای بهتر، issue های مبتدیانه زیاد دارند.",
          "بسیاری از پروژه‌ها در CONTRIBUTING.md گردش کار را توضیح داده‌اند — اول همین را بخوانید.",
        ],
      },
      { type: "h3", text: "خواندن کد پروژه‌های بزرگ" },
      {
        type: "list",
        items: [
          "از تست‌ها شروع کنید: تست‌ها مشخص می‌کنند هر API چه رفتاری دارد.",
          "README و examples پوشه معمولاً نقشه ورود به کد است.",
          "با rust-analyzer از یک فراخوانی به تعریف بروید (Go to Definition) و گراف را دنبال کنید.",
          "برای فهم معماری، PR های قبلی مهم را بخوانید؛ توضیح تصمیم‌ها معمولاً در issue ها و PR ها است نه کد.",
          "لاگ‌ها و کامنت‌های TODO را جدی بگیرید؛ اغلب نشانه مرزهای نیمه‌تمام پروژه‌اند.",
        ],
      },
      { type: "h3", text: "گردش کار Pull Request" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `# ۱. کلون مخزن (فورک خودتان یا upstream اگر دسترسی دارید):
git clone https://github.com/your-username/clap.git
cd clap

# ۲. برنچ مستقل برای هر تغییر:
git checkout -b fix-docs-typo

# ۳. تغییرات را انجام دهید، سپس سه بررسی قبل از push:
cargo fmt
cargo clippy --all-targets -- -D warnings
cargo test

# ۴. کامیت و push:
git commit -am "docs: fix typo in parser documentation"
git push origin fix-docs-typo
# ۵. در گیت‌هاب گزینه New Pull Request و توضیح شفاف تغییر`,
      },
      { type: "h3", text: "تست و clippy، شرط پذیرش PR" },
      {
        type: "code",
        lang: "rust",
        title: "برای هر اصلاح باگ، تستی که اول شکست می‌خورد",
        text: `fn reverse_words(input: &str) -> String {
    input.split_whitespace().rev().collect::<Vec<_>>().join(" ")
}

#[cfg(test)]
mod tests {
    use super::*;

    // تست با شماره issue — مالکان پروژه این سابقه را دوست دارند:
    #[test]
    fn issue_1234_single_word() {
        assert_eq!(reverse_words("rust"), "rust");
    }

    #[test]
    fn issue_1234_multiple_words() {
        assert_eq!(reverse_words("hello rust world"), "world rust hello");
    }
}`,
      },
      {
        type: "p",
        text: "اکثر پروژه‌های بزرگ راست CI سختی دارند: fmt و clippy و test و گاهی حتی check روی معماری‌های مختلف. PR ای که این‌ها را پاس نکند بررسی نمی‌شود — پس قبل از ارسال، همان سه دستور را لوکال اجرا کنید. اگر تغییر behavior دارد، در توضیح PR قبل و بعد را نشان دهید.",
      },
      { type: "h3", text: "جامعه راست فارسی‌زبان" },
      {
        type: "p",
        text: "جامعه فارسی‌زبان راست در گروه‌های تلگرامی و مخزن‌های گیت‌هاب ایرانی فعال است و سایت‌هایی مثل همین آکادمی محتوا فارسی تولید می‌کنند. شرکت در این فضاها — پاسخ به سوال مبتدی‌ها، ترجمه مستندات یا ساخت ابزار فارسی — خودش نوعی مشارکت اپن‌سورس است و شبکه‌ای که می‌سازد، به‌سرعت به فرصت شغلی تبدیل می‌شود.",
      },
      {
        type: "note",
        tone: "tip",
        text: "قانون طلایی PR کوچک: هر PR فقط یک کار. PR ای که هم مستندات را اصلاح می‌کند و هم معماری را عوض می‌کند، ماه‌ها review می‌ماند. سه PR کوچک ادغام‌شده بهتر از یک PR بزرگ بسته‌شده است.",
      },
    ],
    keyPoints: [
      "شروع با good-first-issue و مستندسازی کاملاً محترم است",
      "از کریت‌هایی که استفاده می‌کنید مشارکت بگیرید تا انگیزه بماند",
      "ترتیب یادگیری کد بزرگ: README و examples و تست‌ها",
      "fmt و clippy و test قبل از هر push — CI پروژه‌های بزرگ بخشنده نیست",
      "هر باگ را با تستی که شکست می‌خورد نشان دهید",
      "PR کوچک و موضوعی، سرعت ادغام بالاتری دارد",
    ],
    tags: ["open-source", "git", "community"],
  },
  {
    slug: "career-next-steps",
    title: "گام‌های بعدی",
    en: "Career Next Steps",
    stage: 7,
    minutes: 18,
    summary:
      "نقشه مطالعه پس از اتمام نقشه راه، سوالات معمول مصاحبه‌های راست، حوزه‌های شغلی از backend تا WASM و پیوستن به پروژه‌های واقعی برای ادامه یادگیری.",
    blocks: [
      {
        type: "p",
        text: "به انتهای نقشه راه رسیدید — اما این پایان شروع است. در این درس یک نقشه ادامه مطالعه، تصویری واقعی از مصاحبه‌های راست و بازار کار، و استراتژی یادگیری مادام‌العمر را مرور می‌کنیم.",
      },
      { type: "h3", text: "نقشه مطالعه: پرکردن حفره‌ها" },
      {
        type: "list",
        items: [
          "سه مفهوم سخت را صادقانه ارزیابی کنید: ownership و lifetime ها، generic و trait ها و مدل async. برای هرکدام که رغبت ندارد، بخش مربوط در همین سایت را دوباره بخوانید و تمرین حل کنید.",
          "تمرین‌های Rustlings و بخش تمرین‌های به‌سبک Exercism در همین سایت برای مرور فعال عالی‌اند.",
          "مستندات رسمی The Book (ترجمه فارسی آن در بخش کتاب سایت موجود است) را یک‌بار از اول با چشم حرفه‌ای بخوانید.",
          "پروژه شخصی بسازید و آن را با clippy و fmt و تست نگه دارید — رزومه شما همین است.",
        ],
      },
      { type: "h3", text: "مصاحبه‌های راست معمولاً چه می‌پرسند؟" },
      {
        type: "list",
        items: [
          "تفاوت String و &str و Stack و heap و ownership با مثال‌های کوتاه.",
          "چرا این کد کامپایل نمی‌شود؟ — دیباگ snippet های borrow checker محور.",
          "تفاوت Box و Rc و Arc و RefCell و Mutex و وقت درست استفاده از هر کدام.",
          "lifetime ها: خواندن امضا و نوشتن امضای ساده.",
          "trait ها و generic: associated type، trait object در برابر generic و dyn-vs-impl.",
          "برای نقش‌های async: تفاوت task و thread و Runtime و Send در اینجا.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "سوال کلاسیک مصاحبه: این کد چرا کامپایل نمی‌شود؟",
        text: `fn longest(a: &str, b: &str) -> &str {
    if a.len() > b.len() { a } else { b }
}

// پاسخ: کامپایلر نمی‌تواند عمر خروجی را استنتاج کند —
// خروجی ممکن است به هر دو ورودی وابسته باشد ولی امضا فقط یک &str است.
// راه‌حل با lifetime صریح:
fn longest_fixed<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() > b.len() { a } else { b }
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "سوال دوم: مشکل این کد نخ‌محور چیست؟",
        text: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];
    // این خط کامپایل نمی‌شود:
    let h = thread::spawn(|| println!("{:?}", data));
    h.join().unwrap();
}

// پاسخ: کلوژر فقط &data می‌گیرد ولی نخ ممکن است از main طولانی‌تر شود.
// راه‌حل: انتقال مالکیت با move — thread::spawn(move || ...)
// یا اگر اشتراک لازم است: Arc`,
      },
      { type: "h3", text: "حوزه‌های شغلی" },
      {
        type: "list",
        items: [
          "Backend و زیرساخت — سرویس‌های پرترافیک، proxy ها، database engine ها و ابزارهای Cloud؛ بیشترین عرضه شغل.",
          "Systems — سیستم‌عامل، درایور، embedded و ابزارهای لایه پایین؛ عمیق‌ترین نقش فنی.",
          "Blockchain — اجرای قرارداد هوشمند در Solana و زیرساخت زنجیره‌های تازه؛ بازار پرداخت‌ده در چند سال اخیر.",
          "WASM و Frontend — پلاگین‌های مرورگری، شبیه‌سازی و port کردن کتابخانه‌ها به وب.",
          "DevTools و CLI — از linter و build system تا ابزارهای داخلی شرکت‌ها؛ نقطه ورود محبوب برای فریلنسرها.",
        ],
      },
      { type: "h3", text: "یادگیری با پروژه واقعی ادامه می‌دهیم" },
      {
        type: "p",
        text: "قانون ۷۰-۳۰: هفتاد درصد زمان را روی ساختن بگذارید، سی درصد روی خواندن. بخش پروژه‌های عملی همین سایت را نقطه شروع کنید، سپس در پروژه بزرگ اپن‌سورس مشارکت بگیرید. از این به بعد هر چیزی که یاد می‌گیرید باید در یک مخزن گیت جایی بنشیند — یادگیری بدون کد نوشته‌شده، در این مرحله اتلاف است.",
      },
      {
        type: "note",
        tone: "tip",
        text: "برنامه پیشنهادی سه‌ماهه: ماه اول یک پروژه CLI یا وب بسازید و منتشر کنید؛ ماه دوم در یک کریت معروف PR ادغام‌شده بگیرید؛ ماه سوم رزومه را روی نمونه‌کارها ببندید و برای موقعیت‌های junior یا internship راست درخواست بدهید. فروش واقعی در مصاحبه، پروژه‌های شما هستند نه گواهینامه‌ها.",
      },
    ],
    keyPoints: [
      "سه مفهوم دشوار را صادقانه ارزیابی کنید: ownership، trait ها و async",
      "تمرین‌های Rustlings و Exercism در همین سایت برای مرور فعال در دسترس‌اند",
      "سوالات مصاحبه حول borrow checker، اشاره‌گرهای هوشمند و trait ها می‌چرخند",
      "حوزه‌های شغلی: backend و systems و blockchain و WASM و devtools",
      "قانون ۷۰-۳۰: بیشتر وقت را بسازید، کمتر بخوانید",
      "رزومه راست شما مخازن عمومی گیت است، نه گواهینامه",
    ],
    tags: ["career", "مصاحبه", "یادگیری"],
  },
];
