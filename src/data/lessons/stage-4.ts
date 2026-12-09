import type { Lesson } from "@/data/types";

/** مرحله ۴ — بخش «مدیریت خطا و پروژه»: panic و Result، ماژول‌ها و کریت‌ها، تست‌نویسی، مستندسازی و گردش کار Cargo */
export const lessonsStage4: Lesson[] = [
  {
    slug: "error-handling",
    title: "مدیریت خطا: panic! و Result",
    en: "Error Handling",
    stage: 4,
    minutes: 25,
    summary:
      "راست خطاها را به دو دسته تقسیم می‌کند: غیرقابل بازیابی با panic! و قابل بازیابی با Result<T, E>. در این درس با عملگر ?، متدهای ترکیب‌کننده و Box<dyn Error> یاد می‌گیریم خطاها را حرفه‌ای مدیریت کنیم.",
    blocks: [
      {
        type: "p",
        text: "راست هیچ استثنا (Exception) و مقدار null ندارد. به‌جای آن خطاها را در دو دسته جدای زبانی می‌گذارد: خطاهای غیرقابل بازیابی که یعنی باگ داریم و برنامه باید متوقف شود (panic)، و خطاهای قابل پیش‌بینی مثل فایل ناموجود یا ورودی غلط کاربر که با نوع Result مدل می‌شوند و کامپایلر اجبار می‌کند آن‌ها را مدیریت کنید.",
      },
      { type: "h3", text: "panic! — خطاهای غیرقابل بازیابی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let v = vec![1, 2, 3];

    // خطای برنامه‌نویس مثل دسترسی خارج از محدوده، panic تولید می‌کند:
    // println!("{}", v[99]); // ← در اجرا: index out of bounds

    // فراخوانی صریح panic! برای وضعیت‌های غیرمنطقی:
    if v.len() < 10 {
        panic!("لیست باید حداقل ۱۰ عنصر داشته باشد، الان {} تا است", v.len());
    }
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی برنامه",
        text: `thread 'main' panicked at src/main.rs:9:9:
لیست باید حداقل ۱۰ عنصر داشته باشد، الان 3 تا است
note: run with RUST_BACKTRACE=1 environment variable to display a backtrace`,
      },
      {
        type: "p",
        text: "به‌صورت پیش‌فرض panic باعث unwind می‌شود: راست پشته را تمیز می‌کند و مقادیر را drop می‌کند. اگر در Cargo.toml برای پروفایل release مقدار panic = \"abort\" بگذارید، برنامه بدون تمیزکاری بلافاصله قطع می‌شود که برای باینری‌های کوچک‌تر مناسب است.",
      },
      { type: "h3", text: "Result<T, E> — خطاهای قابل بازیابی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs::File;
use std::io::{self, Read};

// تعریف این enum در کتابخانه استاندارد:
// enum Result<T, E> {
//     Ok(T),   // موفقیت — حاوی مقدار
//     Err(E),  // شکست — حاوی توضیح خطا
// }

fn read_username() -> Result<String, io::Error> {
    let mut file = File::open("username.txt")?; // خطا مستقیم به فراخوان برمی‌گردد
    let mut text = String::new();
    file.read_to_string(&mut text)?;
    Ok(text.trim().to_string())
}

fn main() {
    match read_username() {
        Ok(name) => println!("خوش آمدی {name}"),
        Err(e) => eprintln!("خواندن ناموفق بود: {e}"),
    }
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "Result فقط یک enum معمولی است! یعنی می‌توانید مثل هر مقدار دیگری آن را در متغیر نگه دارید، به تابع بفرستید یا در آرایه جمع کنید — قدرت اصلی مدل خطای راست همین است.",
      },
      { type: "h3", text: "عملگر ? — کوتاه‌ترین راه" },
      {
        type: "p",
        text: "نوشتن match برای هر مرحله خسته‌کننده است. عملگر ? روی یک Result این کار را می‌کند: اگر Ok باشد مقدارش را می‌دهد، اگر Err باشد فوراً از تابع خارج می‌شود و خطا را برمی‌گرداند. ضمناً ? از trait From برای تبدیل خودکار نوع خطا استفاده می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "خطای سفارشی با From",
        text: `use std::fmt;

#[derive(Debug)]
enum AppError {
    Parse(String),
    OutOfRange(u16),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::Parse(msg) => write!(f, "عدد نامعتبر: {msg}"),
            AppError::OutOfRange(v) => write!(f, "پورت {v} خارج از محدوده است"),
        }
    }
}

// بدون این impl، عملگر ? خطای parse را تبدیل نمی‌کرد:
impl From<std::num::ParseIntError> for AppError {
    fn from(e: std::num::ParseIntError) -> Self {
        AppError::Parse(e.to_string())
    }
}

fn parse_port(text: &str) -> Result<u16, AppError> {
    let port: u16 = text.trim().parse()?; // ParseIntError خودکار به AppError تبدیل می‌شود
    if port == 0 {
        return Err(AppError::OutOfRange(port));
    }
    Ok(port)
}

fn main() {
    println!("{:?}", parse_port("8080")); // Ok(8080)
    println!("{:?}", parse_port("abc"));  // Err(Parse("invalid digit found in string"))
    println!("{:?}", parse_port("0"));    // Err(OutOfRange(0))
}`,
      },
      { type: "h3", text: "متدهای کاربردی Result" },
      {
        type: "code",
        lang: "rust",
        title: "combinator ها",
        text: `fn main() {
    let ok = Ok::<i32, String>(5);
    let bad = Err::<i32, String>("bad data".into());

    println!("{}", ok.unwrap_or(0));            // 5 — در صورت Err مقدار جایگزین
    println!("{:?}", ok.map(|v| v * 10));       // Ok(50) — فقط مقدار موفق را تبدیل می‌کند
    println!("{:?}", bad.map_err(|e| e.len())); // Err(8) — فقط خطا را تبدیل می‌کند

    // unwrap و expect اگر Err باشد panic می‌کنند؛ فقط در نمونه‌ها و تست‌ها:
    let ok2 = Ok::<i32, String>(7);
    println!("{}", ok2.expect("عدد ضروری است")); // 7 — panic با پیام واضح‌تر
}`,
      },
      {
        type: "list",
        items: [
          "unwrap_or و unwrap_or_else و unwrap_or_default — مقدار جایگزین در صورت خطا",
          "map و map_err — تبدیل مقدار موفق یا خطا بدون تغییر ساختار Result",
          "unwrap و expect — استخراج مقدار یا panic؛ expect پیام توضیحی دارد",
          "is_ok و is_err و ok() و err() — بررسی وضعیت بدون مصرف مقدار",
          "and_then — زنجیره‌سازی عملیات‌هایی که خودشان Result برمی‌گردانند (مثل flatMap)",
        ],
      },
      { type: "h3", text: "Box<dyn Error> — خطای هرچه‌بود-باشه" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::error::Error;

// امضای رایج main در برنامه‌های واقعی:
fn main() -> Result<(), Box<dyn Error>> {
    // Box<dyn Error> یعنی «هر نوع خطایی» — ? تبدیل را خودش انجام می‌دهد:
    let port: u16 = std::env::var("PORT")?.parse()?;
    let addr = format!("0.0.0.0:{port}");
    std::fs::write("server_addr.txt", &addr)?;
    println!("سرور روی {addr} آماده است");
    Ok(())
}`,
      },
      {
        type: "p",
        text: "اگر main مقدار Err برگرداند، راست پیام خطا را چاپ می‌کند و با کد خروج غیرصفر خارج می‌شود. برای برنامه‌های کوچک عالی است؛ در پروژه‌های بزرگ‌تر معمولاً یک enum خطای اختصاصی تعریف می‌کنید یا از کریت‌های anyhow و thiserror استفاده می‌کنید.",
      },
      { type: "h3", text: "قواعد انتخاب: panic یا Result؟" },
      {
        type: "list",
        items: [
          "کتابخانه‌ها: تا حد ممکن Result برگردانید؛ تصمیم نهایی را به فراخوان واگذار کنید.",
          "خطاهای قابل پیش‌بینی مثل فایل ناموجود یا ورودی غلط کاربر: همیشه Result.",
          "وضعیت‌های غیرمنطقی که نشانه باگ‌اند: panic با expect و پیام روشن منطقی است.",
          "کد نمونه، تست و پروتوتایپ: unwrap و expect پذیرفتنی‌اند.",
          "expect همیشه بهتر از unwrap است چون توضیح می‌دهد چرا این مقدار «باید» وجود داشته باشد.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "در اکوسیستم دو کریت محبوب کار خطا را ساده می‌کنند: thiserror برای تعریف ارزان enum های خطا با derive و anyhow برای ساخت برنامه‌هایی که فقط می‌خواهند خطاها را با context به بالا بفرستند.",
      },
    ],
    keyPoints: [
      "panic برای باگ‌ها و وضعیت‌های غیرقابل بازیابی؛ Result برای خطاهای قابل پیش‌بینی",
      "عملگر ? خطا را به بالا می‌فرستد و با From تبدیل نوع خطا را خودکار انجام می‌دهد",
      "unwrap و expect فقط برای نمونه‌ها و تست‌ها؛ expect پیام واضح‌تری می‌دهد",
      "map و map_err و unwrap_or برای کار با Result بدون match نوشتن",
      "Box<dyn Error> و main که Result برمی‌گرداند، راه سریع مدیریت خطا در باینری‌ها",
      "thiserror برای کتابخانه‌ها و anyhow برای باینری‌ها",
    ],
    tags: ["error-handling", "panic", "result"],
  },
  {
    slug: "modules-packages-crates",
    title: "ماژول‌ها، پکیج‌ها و کریت‌ها",
    en: "Modules, Packages and Crates",
    stage: 4,
    minutes: 20,
    summary:
      "سه مفهوم هم‌شباه package و crate و module را از هم تفکیک می‌کنیم و یاد می‌گیریم درخت ماژول را در src بسازیم، با use و crate:: و super مسیردهی کنیم و با pub use موارد را re-export کنیم.",
    blocks: [
      {
        type: "p",
        text: "این سه واژه در راست دقیقاً تعریف دارند: package واحدی است که Cargo آن را مدیریت می‌کند و همیشه یک Cargo.toml دارد. crate واحد کامپایل است — یا کتابخانه است یا باینری. و module سازوکار تقسیم کد داخل یک crate به فضاهای نام است. یک package می‌تواند چند crate داشته باشد و هر crate می‌تواند درخت بزرگی از ماژول‌ها باشد.",
      },
      {
        type: "code",
        lang: "text",
        title: "درخت فایل‌های یک package",
        text: `my-project/                ← یک package: پوشه‌ای که Cargo.toml دارد
├── Cargo.toml
└── src/
    ├── main.rs            ← نقطه ورود binary crate
    ├── lib.rs             ← ریشه library crate (نام crate: my_project)
    ├── network.rs         ← root ماژول network
    ├── network/
    │   └── server.rs      ← زیرماژول network::server
    └── tools.rs           ← ماژول tools (خصوصی)`,
      },
      {
        type: "list",
        items: [
          "هر package می‌تواند حداکثر یک library crate داشته باشد (فایل src/lib.rs) و هر تعداد binary crate.",
          "src/main.rs یک binary crate با نام پکیج می‌سازد؛ src/lib.rs یک library crate.",
          "binary و library دو crate جدا هستند؛ binary فقط از طریق API عمومی library با آن کار می‌کند.",
          "با src/bin/name.rs می‌توانید باینری‌های اضافه بسازید.",
        ],
      },
      { type: "h3", text: "اعلام ماژول با mod و عمومی‌کردن با pub" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub mod network; // اعلام ماژول: بدنه از src/network.rs خوانده می‌شود
mod tools;       // خصوصی: از بیرون crate دیده نمی‌شود

// re-export: start_server در مسیر my_project::start_server هم پیدا می‌شود
pub use network::server::start_server;

pub fn describe_tools() -> String {
    format!("ابزارهای داخلی: {}", tools::tool_name())
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/network.rs",
        text: `pub mod server; // زیرماژول: بدنه از src/network/server.rs خوانده می‌شود

pub fn connect() -> &'static str {
    "متصل شد"
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/network/server.rs",
        text: `use super::connect; // super = یک پله بالا: ماژول network

pub fn start_server(port: u16) -> String {
    let status = connect();
    format!("{status} روی پورت {port}")
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/tools.rs",
        text: `// pub(crate): فقط داخل همین crate قابل استفاده
pub(crate) fn tool_name() -> &'static str {
    "internal-tools"
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "دو سبک معتبر برای تعریف زیرماژول‌ها وجود دارد: فایل هم‌نام (src/network.rs به‌همراه پوشه src/network/) یا فایل mod.rs (src/network/mod.rs). سبک اول مدرن‌تر و خواناتر است و clippy هم آن را پیشنهاد می‌دهد.",
      },
      { type: "h3", text: "مسیردهی با use، crate:: و super" },
      {
        type: "code",
        lang: "rust",
        title: "src/network.rs",
        text: `use crate::tools;               // مسیر مطلق: از ریشه crate شروع می‌شود
use self::server::start_server; // self یعنی همین ماژول (network)
use std::collections::HashMap;  // مسیر کتابخانه استاندارد

pub fn prepare() {
    let _map: HashMap<String, String> = HashMap::new();
    let _ = tools::tool_name();
    let _ = start_server(8080);
}`,
      },
      {
        type: "p",
        text: "قاعده سرانگشتی: مسیرها در کد (مثل نوع آرگومان تابع) مطلق‌اند و با crate:: شروع می‌شوند؛ اما مسیرهای داخل use به تعریف ماژول جاری وابسته‌اند. کلیدواژه‌های سه‌گانه را به خاطر بسپارید: crate:: از ریشه، self:: از همین ماژول، super:: از ماژول والد.",
      },
      { type: "h3", text: "re-export با pub use" },
      {
        type: "p",
        text: "عمیق‌شدن درخت ماژول طبیعی است، اما کاربر کتابخانه شما نباید مجبور باشد مسیرهای عمیق را حفظ کند. با pub use یک مورد را در مسیری جدید (معمولاً ریشه crate) دوباره صادر می‌کنید بدون اینکه کد جابه‌جا شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// binary crate جداگانه است؛ فقط با API عمومی library کار می‌کند
use my_project::{describe_tools, network::server::start_server};

fn main() {
    println!("{}", start_server(8080));
    println!("{}", describe_tools());

    // به لطف pub use در lib.rs، این مسیر کوتاه‌تر هم معتبر است:
    println!("{}", my_project::start_server(8080));
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "ترکیب pub use با گلو: pub use self::types::*; همه موارد عمومی یک ماژول را در ریشه صادر می‌کند — الگویی که crate های بزرگ مثل tokio برای API تمیز استفاده می‌کنند.",
      },
    ],
    keyPoints: [
      "package = پوشه با Cargo.toml؛ crate = واحد کامپایل؛ module = سازمان‌دهی کد داخل crate",
      "src/main.rs باینری و src/lib.rs کتابخانه است؛ هر package حداکثر یک library crate دارد",
      "mod فایل یا پوشه را به درخت ماژول وصل می‌کند؛ pub آن را عمومی می‌کند",
      "crate:: ریشه، self:: ماژول جاری، super:: ماژول والد",
      "pub use مسیرهای عمیق را در ریشه crate کوتاه می‌کند",
      "هرچیزی که از بیرون crate استفاده می‌شود باید زنجیره‌اش کاملاً pub باشد",
    ],
    tags: ["module", "crate", "package", "use"],
  },
  {
    slug: "testing",
    title: "تست‌نویسی در راست",
    en: "Testing",
    stage: 4,
    minutes: 22,
    summary:
      "تست در راست بخشی از زبان است: توابع #[test]، ماکروهای assert، تست‌های انتظار panic، تست‌های یکپارچگی در پوشه tests و داک‌تست‌هایی که مثال‌های مستندات را اجرا می‌کنند.",
    blocks: [
      {
        type: "p",
        text: "راست فریم‌ورک تست را داخل خود زبان دارد — بدون وابستگی خارجی. یک تست چیزی نیست جز یک تابع که با #[test] علامت خورده؛ اگر panic نکند پاس می‌شود. همه تست‌ها با یک دستور cargo test اجرا می‌شوند و تا سطح ماژول خصوصی به کد شما دسترسی دارند.",
      },
      { type: "h3", text: "تست واحد با ماکروهای assert" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

pub fn div(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        return Err("تقسیم بر صفر".into());
    }
    Ok(a / b)
}

#[cfg(test)] // این ماژول فقط در کامپایل تست وجود دارد
mod tests {
    use super::*; // دسترسی به همه موارد ماژول والد، حتی خصوصی‌ها

    #[test]
    fn test_add() {
        assert_eq!(add(2, 3), 5);
        assert_ne!(add(2, 2), 5);
        assert!(add(-1, 1) == 0, "جمع قرینه باید صفر شود"); // پیام سفارشی
    }

    #[test]
    fn test_div_ok() {
        assert_eq!(div(10, 2), Ok(5));
    }

    #[test]
    fn test_div_by_zero() {
        assert!(div(1, 0).is_err());
    }
}`,
      },
      {
        type: "p",
        text: "assert! شرط بولی را بررسی می‌کند، assert_eq! و assert_ne! دو مقدار را با PartialEq مقایسه می‌کنند و در صورت شکست هر دو طرف را چاپ می‌کنند. هر سه آرگومان اختیاری آخر به‌عنوان پیام سفارشی می‌پذیرند — مثل format! قابل فرمت‌دهی است.",
      },
      { type: "h3", text: "تست انتظار panic با should_panic" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub struct Queue {
    items: Vec<i32>,
}

impl Queue {
    pub fn new() -> Self {
        Queue { items: Vec::new() }
    }

    pub fn pop(&mut self) -> i32 {
        self.items.pop().expect("صف خالی است")
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    #[should_panic(expected = "صف خالی است")] // بررسی زیررشته پیام panic
    fn pop_empty_panics() {
        let mut q = Queue::new();
        q.pop();
    }

    // تست‌ها می‌توانند Result برگردانند و از ? استفاده کنند:
    #[test]
    fn with_result() -> Result<(), String> {
        let value = div(10, 2)?;
        assert_eq!(value, 5);
        Ok(())
    }
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "بدون پارامتر expected، هر panic تست را پاس می‌کند — حتی panic ناشی از باگ دیگری! همیشه expected بنویسید یا اصلاً به‌جای panic برگرداندن Result را ترجیح دهید.",
      },
      { type: "h3", text: "تست‌های یکپارچگی در پوشه tests/" },
      {
        type: "p",
        text: "هر فایل در پوشه tests یک کریت جداگانه است که فقط با API عمومی کتابخانه شما کار می‌کند — دقیقاً مثل کاربر واقعی. برای تست‌هایی که کاربر نهایی را شبیه‌سازی می‌کنند عالی است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "tests/integration.rs",
        text: `use my_project::add;

#[test]
fn add_from_outside() {
    // فقط موارد pub در دسترس‌اند — تست واقعی از نگاه بیرونی
    assert_eq!(add(40, 2), 42);
}`,
      },
      {
        type: "p",
        text: "اگر چند فایل تست به توابع کمکی مشترک نیاز دارند، الگوی متداول ساخت پوشه tests/common/mod.rs است؛ فایل‌های داخل زیرپوشه‌ها به‌عنوان تست مستقل اجرا نمی‌شوند.",
      },
      { type: "h3", text: "داک‌تست — مستنداتی که اجرا می‌شوند" },
      {
        type: "p",
        text: "بلوک‌های کد داخل کامنت‌های مستند (///) به‌عنوان تست اجرا می‌شوند! rustdoc هر بلوک را در یک کریت جدا کامپایل و اجرا می‌کند؛ یعنی مثال‌های مستندات شما هیچ‌وقت قدیمی و غلط نمی‌شوند. بلوک کد داخل داک‌کامنت را می‌توان با سه بک‌تیک محصور کرد یا با تورفتگی چهار فاصله نوشت — هر دو شکل یک داک‌تست واقعی می‌سازند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "داک‌تست با سبک تورفتگی",
        text: `/// کوچک‌ترین مضرب مشترک دو عدد.
///
/// # Examples
///
///     use my_math::lcm;
///
///     assert_eq!(lcm(4, 6), 12);
///     assert_eq!(lcm(3, 5), 15);
pub fn lcm(a: u64, b: u64) -> u64 {
    a * b / gcd(a, b)
}

fn gcd(a: u64, b: u64) -> u64 {
    if b == 0 { a } else { gcd(b, a % b) }
}`,
      },
      { type: "h3", text: "تست‌های طولانی را ignore کنید" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `#[test]
#[ignore = "زمان‌بر است و فقط به‌صورت دستی اجرا می‌شود"]
fn stress_test() {
    // حلقه‌های سنگین یا تست‌های نیازمند شبکه و دیتابیس
    assert!(std::path::Path::new("/proc").exists());
}`,
      },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo test                     # همه: واحد + یکپارچگی + داک‌تست‌ها
cargo test test_add            # فقط تست‌هایی که نامشان test_add دارد
cargo test -- --nocapture      # نمایش خروجی println داخل تست‌ها
cargo test -- --ignored        # فقط تست‌های ignore شده
cargo test --test integration  # فقط تست‌های یکپارچگیِ آن فایل`,
      },
      {
        type: "note",
        tone: "tip",
        text: "دو فیلتر پشت هم یعنی فلگ اول مال cargo است و فلگ بعد از -- مال باینری تست. با cargo test -- --test-threads=1 هم می‌توانید اجرای موازی تست‌ها را خاموش کنید.",
      },
    ],
    keyPoints: [
      "تست = تابع با #[test]؛ شکست یعنی panic؛ assert!/assert_eq!/assert_ne! پایه کارند",
      "ماژول #[cfg(test)] mod tests با use super::* به موارد خصوصی هم دسترسی دارد",
      "should_panic(expected) برای تست رفتار panic؛ تست‌ها می‌توانند Result برگردانند",
      "پوشه tests/ برای تست یکپارچگی با نگاه بیرونی به API عمومی",
      "داک‌تست‌ها مثال‌های مستندات را کامپایل و اجرا می‌کنند تا هرگز غلط نشوند",
      "با #[ignore] تست‌های سنگین را از اجرای روزمره خارج کنید",
    ],
    tags: ["test", "assert", "doc-test", "کیفیت"],
  },
  {
    slug: "documentation",
    title: "مستندسازی با rustdoc",
    en: "Documentation",
    stage: 4,
    minutes: 18,
    summary:
      "کامنت‌های /// و //! به مستندات HTML تبدیل می‌شوند، سکشن‌های استاندارد مثل Examples و Errors و Panics ساخت می‌دهند و کد داخل مستندات به‌عنوان تست واقعاً اجرا می‌شود.",
    blocks: [
      {
        type: "p",
        text: "راست دو نوع کامنت مستند دارد: /// برای مورد بلافاصله بعدش (تابع، struct، فیلد) و //! برای خود ماژول یا crate که معمولاً اول فایل می‌آید. cargo doc این کامنت‌ها را به یک سایت HTML کامل با جستجو، لینک‌های خودکار و اجرای مثال‌ها تبدیل می‌کند.",
      },
      { type: "h3", text: "سکشن‌های استاندارد با #" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `/// یک صف اولین‌ورود-اولین‌خروج ساده.
///
/// # Examples
///
///     use my_queue::SimpleQueue;
///
///     let mut q = SimpleQueue::new();
///     q.push(1);
///     q.push(2);
///     assert_eq!(q.pop(), Some(1));
pub struct SimpleQueue {
    items: Vec<i32>,
}

impl SimpleQueue {
    /// صف خالی می‌سازد.
    pub fn new() -> Self {
        SimpleQueue { items: Vec::new() }
    }

    /// عنصری به انتهای صف اضافه می‌کند.
    pub fn push(&mut self, item: i32) {
        self.items.push(item);
    }

    /// عنصر جلو صف را برمی‌گرداند؛ روی صف خالی None می‌دهد.
    pub fn pop(&mut self) -> Option<i32> {
        if self.items.is_empty() {
            None
        } else {
            Some(self.items.remove(0))
        }
    }

    /// عنصر جلو صف را برمی‌گرداند؛ روی صف خالی panic می‌کند.
    ///
    /// # Panics
    ///
    /// اگر صف خالی باشد با پیام «صف خالی است» panic می‌شود.
    pub fn pop_expect(&mut self) -> i32 {
        self.pop().expect("صف خالی است")
    }
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "سکشن # Errors — برای توابعی که Result برمی‌گردانند",
        text: `/// محتوای فایل پیکربندی را می‌خواند.
///
/// # Errors
///
/// اگر فایل وجود نداشته باشد یا قابل خواندن نباشد،
/// Err همراه با io::Error اصلی برمی‌گردد.
///
/// # Examples
///
///     let port = read_config("port.txt");
pub fn read_config(path: &str) -> Result<String, std::io::Error> {
    std::fs::read_to_string(path)
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "سکشن‌ها فقط قرارداد مستندسازی هستند و ترتیب پیشنهادی rustdoc این است: خلاصه یک‌خطی، توضیح، Examples، Errors و در آخر Panics. سکشن‌های ناشناخته هشدار می‌دهند، پس فقط همین‌ها را استفاده کنید.",
      },
      { type: "h3", text: "مستندسازی سطح ماژول با //!" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs — اول فایل",
        text: `//! کتابخانه صف‌های ساده برای آموزش مستندسازی.
//!
//! ## شروع سریع
//!
//!     use my_queue::SimpleQueue;
//!     let mut q = SimpleQueue::new();
//!     q.push(42);
//!     assert_eq!(q.pop(), Some(42));

pub mod queue;
pub use queue::SimpleQueue;`,
      },
      {
        type: "p",
        text: "کامنت‌های //! توضیح کلی crate هستند: چیستی، مثال شروع سریع و لینک‌های مفید. rustdoc این بخش را در صفحه اصلی مستندات نمایش می‌دهد. هر سه سکشن Markdown پذیرفته‌اند: ## برای تیتر، *italic*، جدول و حتی لینک به مستندات پروژه.",
      },
      { type: "h3", text: "داک‌تست: کدی که هیچ‌وقت غلط نمی‌شود" },
      {
        type: "p",
        text: "مهم‌ترین ویژگی rustdoc این است که بلوک‌های کد داخل مستندات واقعاً کامپایل و اجرا می‌شوند. هر بلوک کد (چه محصور با سه بک‌تیک و چه با تورفتگی چهار فاصله) یک داک‌تست است و cargo test آن‌ها را هم اجرا می‌کند. اگر کد مثال با نسخه بعدی کتابخانه بشکند، تست شکست می‌خورد و مستندات هرگز بی‌اعتبار نمی‌ماند.",
      },
      {
        type: "list",
        items: [
          "مثال‌هایی که فقط نباید اجرا شوند را با سه بک‌تیک و پسوند no_run یا ignore علامت بزنید.",
          "خطوطی که با # شروع می‌شوند در خروجی HTML مخفی‌اند ولی در داک‌تست اجرا می‌شوند — عالی برای setup های طولانی.",
          "لینک‌های درون‌مستندی مثل [SimpleQueue] به‌صورت خودکار به صفحه آن نوع لینک می‌شوند؛ لینک شکسته هشدار می‌دهد.",
          "برای اجبار به مستندسازی کامل از #![warn(missing_docs)] در lib.rs استفاده کنید.",
        ],
      },
      { type: "h3", text: "ساخت و انتشار مستندات" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo doc --open       # ساخت مستندات HTML و باز شدن در مرورگر
cargo doc --no-deps    # فقط همین پکیج، بدون مستندات وابستگی‌ها
cargo test --doc       # فقط اجرای داک‌تست‌ها`,
      },
      {
        type: "p",
        text: "وقتی کریتی را در crates.io منتشر می‌کنید، سرویس docs.rs به‌طور خودکار مستندات را برای شما می‌سازد و میزبانی می‌کند — کار اضافه‌ای لازم نیست. فقط مطمئن شوید داک‌تست‌ها پاس می‌شوند، چون docs.rs آن‌ها را اجرا می‌کند و اگر مثالی بشکند، صفحه مستندات شما نشان شکست می‌دهد.",
      },
      {
        type: "note",
        tone: "tip",
        text: "قاعده عملی: برای هر API عمومی یک خط /// بنویسید که بگوید چه می‌کند؛ برای هر تابعی که Result برمی‌گرداند سکشن Errors؛ برای هر تابعی که ممکن است panic کند سکشن Panics؛ و حداقل یک مثال برای موارد پرکاربرد.",
      },
    ],
    keyPoints: [
      "/// برای آیتم بعدی و //! برای خود ماژول/crate است",
      "سکشن‌های # Examples و # Errors و # Panics قرارداد استاندارد rustdoc هستند",
      "بلوک‌های کد مستندات به‌صورت داک‌تست کامپایل و اجرا می‌شوند",
      "cargo doc --open مستندات HTML را می‌سازد و باز می‌کند",
      "docs.rs برای هر نسخه منتشرشده مستندات را خودکار می‌سازد",
      "لینک‌های درون‌مستندی و missing_docs کیفیت مستندات را بالا می‌برند",
    ],
    tags: ["documentation", "rustdoc", "doc-test"],
  },
  {
    slug: "cargo-workflow",
    title: "گردش کار روزمره با Cargo",
    en: "Everyday Cargo Workflow",
    stage: 4,
    minutes: 20,
    summary:
      "مدیریت وابستگی‌ها در Cargo.toml، معنای نسخه‌ها و Cargo.lock، دستورات cargo add و update و tree، فعال‌سازی feature ها و رشد پروژه از یک کریت به workspace.",
    blocks: [
      {
        type: "p",
        text: "Cargo فقط کامپایلر نیست؛ مدیر پروژه، مدیر وابستگی، اجراکننده تست و ابزار انتشار است. تقریباً همه روز کاری شما با چند دستور cargo می‌گذرد. در این درس بخشی از آن را که هر روز استفاده می‌کنید مرور می‌کنیم.",
      },
      { type: "h3", text: "وابستگی‌ها در Cargo.toml" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[package]
name = "my-app"
version = "0.3.1"
edition = "2024"

[dependencies]
serde = { version = "1.0", features = ["derive"] }
rand = "0.8"
axum = "0.8"

# فقط برای تست و توسعه — در خروجی نهایی نمی‌آید:
[dev-dependencies]
tempfile = "3"`,
      },
      {
        type: "p",
        text: "بسته‌ها می‌توانند از crates.io (پیش‌فرض)، از مخزن گیت (مثل tokio = { git = \"https://github.com/tokio-rs/tokio\" }) یا از مسیر لوکال (path = \"../my-lib\") بیایند. برای انتشار عمومی فقط وابستگی‌های نسخه‌دار crates.io مجاز است.",
      },
      { type: "h3", text: "معنای نسخه‌ها و نقش Cargo.lock" },
      {
        type: "code",
        lang: "text",
        title: "معنای محدوده‌های نسخه (SemVer)",
        text: `rand = "0.8"        ← >= 0.8.0 و < 0.9.0  (پیش از ۱٫۰، minor هم breaking است)
serde = "1.0"       ← >= 1.0.0 و < 2.0.0  (بعد از ۱٫۰ فقط major breaking است)
serde = "=1.0.200"  ← دقیقاً همین نسخه
serde = ">=1.0, <1.4" ← محدوده دلخواه`,
      },
      {
        type: "p",
        text: "Cargo.lock نسخه دقیق هر وابستگی (و وابستگی‌های وابستگی‌ها) را قفل می‌کند تا build همه اعضای تیم و سرور CI کاملاً یکسان باشد. برای برنامه‌ها و سرویس‌ها حتماً lock را در گیت commit کنید؛ برای کتابخانه‌های منتشرشده سنتاً commit نمی‌شود ولی اجباری نیست.",
      },
      { type: "h3", text: "دستورات روزمره" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo add serde --features derive     # افزودن وابستگی بدون ویرایش دستی Cargo.toml
cargo add tokio --features full
cargo update                          # ارتقای وابستگی‌ها داخل محدوده semver و بازنویسی Cargo.lock
cargo update -p rand --precise 0.8.5  # قفل یک وابستگی روی نسخه مشخص
cargo tree                            # نمایش درخت کامل وابستگی‌ها
cargo tree -i serde                   # کدام پکیج‌ها به serde وابسته‌اند؟`,
      },
      {
        type: "note",
        tone: "info",
        text: "cargo update همه را یک‌جا ارتقا می‌دهد. اگر بعد از ارتقا چیزی شکست، با cargo update -p package --precise x.y.z همان یکی را به عقب برگردانید.",
      },
      { type: "h3", text: "feature ها — روشن‌کردن امکانات اختیاری" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
# فقط بخش‌های موردنیاز tokio — زمان کامپایل و حجم باینری کمتر:
tokio = { version = "1", default-features = false, features = ["rt", "macros", "net", "time"] }`,
      },
      {
        type: "code",
        lang: "rust",
        title: "کد شرطی روی feature",
        text: `#[cfg(feature = "json")]
pub fn export_json() -> String {
    // این تابع فقط وقتی feature فعال باشد کامپایل می‌شود
    String::from("{}")
}`,
      },
      {
        type: "p",
        text: "feature ها جمع‌شونده‌اند: اگر دو وابستگی یکی از آن‌ها را بخواهد، فقط یک‌بار کامپایل می‌شود. به همین دلیل می‌بینید پکیج‌های بزرگ مثل tokio و serde خودشان را به چند feature تقسیم کرده‌اند تا مصرف‌کننده فقط هزینه بخشی را بدهد که واقعاً استفاده می‌کند.",
      },
      { type: "h3", text: "از یک کریت به workspace" },
      {
        type: "p",
        text: "وقتی پروژه بزرگ می‌شود، معمولاً به core و cli و server تقسیمش می‌کنید. workspace یعنی چند package که با هم build و تست و نسخه‌گذاری می‌شوند و از یک Cargo.lock مشترک استفاده می‌کنند:",
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml ریشه مخزن",
        text: `[workspace]
resolver = "2"
members = ["core", "server", "cli"]

[workspace.dependencies]
# نسخه‌ها را یک‌بار اینجا تعریف کنید تا همه اعضا هم‌نسخه شوند:
serde = { version = "1.0", features = ["derive"] }
tokio = { version = "1", features = ["full"] }`,
      },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml یکی از اعضا (مثلاً server/)",
        text: `[dependencies]
serde = { workspace = true }
tokio = { workspace = true }
core = { path = "../core" }`,
      },
      {
        type: "code",
        lang: "bash",
        title: "دستورات workspace",
        text: `cargo test --workspace      # تست همه اعضا
cargo build -p server       # فقط یک عضو را build کن
cargo run -p cli`,
      },
      {
        type: "note",
        tone: "tip",
        text: "بخش کامل «مستندات Cargo» در همین سایت همه این‌ها را عمیق‌تر پوشش می‌دهد: جزئیات Cargo.toml، پروفایل‌های build، انتشار در crates.io و تنظیمات workspace. بعد از این درس سری به آن بخش بزنید.",
      },
    ],
    keyPoints: [
      "وابستگی‌ها در [dependencies] و ابزارهای توسعه در [dev-dependencies]",
      "نسخه \"1.0\" یعنی محدوده سازگار، نه نسخه دقیق؛ Cargo.lock نسخه دقیق را قفل می‌کند",
      "cargo add و cargo update و cargo tree گردش کار روزمره وابستگی‌ها هستند",
      "feature ها امکانات اختیاری را سبک‌تر می‌کنند و با #[cfg(feature)] کد شرطی می‌سازند",
      "workspace برای پروژه‌های چندکریتی با lock و نسخه مشترک است",
      "برای باینری‌ها همیشه Cargo.lock را در گیت نگه دارید",
    ],
    tags: ["cargo", "dependency", "workspace", "semver"],
  },
];
