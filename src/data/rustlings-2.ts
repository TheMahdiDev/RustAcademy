import type { RustlingsSection } from "@/data/types";

/** تمرین‌های Rustlings — بخش دوم: نوع‌های ترکیبی، خطا، جنریک، trait و هم‌روندی */
export const rustlingsSectionsB: RustlingsSection[] = [
  {
    slug: "structs",
    title: "ساختارها",
    en: "structs",
    intro:
      "ساختارها داده‌های مرتبط را یک‌جا بسته‌بندی می‌کنند و کامپایلر همه فیلدها و نوع‌هایشان را دقیق چک می‌کند. این سه تمرین ساخت literal، تاپل‌ساختار و سینتکس به‌روزرسانی را پوشش می‌دهند.",
    exercises: [
      {
        name: "ساختار۱: فیلد جاافتاده",
        task: "کامپایلر خطای «missing field pages in initializer» می‌دهد؛ در راست همه فیلدهای ساختار باید موقع ساخت مقدار داشته باشند. فیلد جاافتاده را اضافه کنید.",
        broken: `struct Book {
    title: String,
    pages: u32,
}

fn main() {
    let book = Book {
        title: String::from("مالکیت در راست"),
    };

    println!("کتاب: {} ({} صفحه)", book.title, book.pages);
}`,
        solution: `struct Book {
    title: String,
    pages: u32,
}

fn main() {
    let book = Book {
        title: String::from("مالکیت در راست"),
        pages: 220,
    };

    println!("کتاب: {} ({} صفحه)", book.title, book.pages);
}`,
        explanation:
          "یک literal ساختار باید همه فیلدها را مقدار بدهد و خطای E0063 نام فیلد جاافتاده را خودش اعلام می‌کند. راست اجازه نمی‌دهد ساختاری با داده ناقص ساخته شود تا هیچ فیلدی ناخودآگاه undefined نباشد.",
      },
      {
        name: "ساختار۲: تاپل‌ساختار",
        task: "Server یک تاپل‌ساختار است و عناصرش نام ندارند؛ به‌جای host. و port. باید با index مثل .0 و .1 به عناصرش دسترسی بگیرید تا پیام خطای «no field» رفع شود.",
        broken: `struct Server(String, u16);

fn main() {
    let server = Server(String::from("localhost"), 8080);

    println!("{}:{}", server.host, server.port);
}`,
        solution: `struct Server(String, u16);

fn main() {
    let server = Server(String::from("localhost"), 8080);

    println!("{}:{}", server.0, server.1);
}`,
        explanation:
          "تاپل‌ساختار شبیه تاپل معمولی است و عناصرش با index مثل .0 و .1 خوانده می‌شوند؛ فیلد نام‌دار مثل host وجود ندارد و کامپایلر خطای E0609 می‌دهد. اگر نام معنادار می‌خواهید، ساختار معمولی با فیلدهای نام‌دار بسازید.",
      },
      {
        name: "ساختار۳: سینتکس به‌روزرسانی",
        task: "می‌خواهیم فقط timeout را عوض کنیم و بقیه فیلدها از base بیایند، اما نوشتن base به‌صورت فیلد خطا می‌دهد چون ساختار فیلدی به این نام ندارد. از سینتکس به‌روزرسانی یعنی ..base استفاده کنید.",
        broken: `struct Config {
    host: String,
    port: u16,
    timeout: u32,
}

fn main() {
    let base = Config {
        host: String::from("localhost"),
        port: 8080,
        timeout: 30,
    };

    let custom = Config {
        timeout: 120,
        base,
    };

    println!("{}:{}, timeout={}", custom.host, custom.port, custom.timeout);
}`,
        solution: `struct Config {
    host: String,
    port: u16,
    timeout: u32,
}

fn main() {
    let base = Config {
        host: String::from("localhost"),
        port: 8080,
        timeout: 30,
    };

    let custom = Config {
        timeout: 120,
        ..base
    };

    println!("{}:{}, timeout={}", custom.host, custom.port, custom.timeout);
}`,
        explanation:
          "سینتکس ..base بقیه فیلدها را از ساختار پایه می‌گیرد تا literal کوتاه بماند. دقت کنید ..base فیلدهای باقی‌مانده را move می‌کند، پس بعد از آن نمی‌توانید کل base را دوباره استفاده کنید.",
      },
    ],
  },
  {
    slug: "enums",
    title: "enum ها",
    en: "enums",
    intro:
      "enum در راست فقط نام‌گذاری ثابت‌ها نیست؛ هر واریانت می‌تواند داده حمل کند و match باید همه حالت‌ها را پوشش دهد. این تمرین‌ها روی کامل‌بودن match و متد نوشتن روی enum تمرکز دارند.",
    exercises: [
      {
        name: "enum۱: match ناتمام",
        task: "تابع process برای همه واریانت‌های Message باید مقدار برگرداند، اما دسته Stop در match جا افتاده و کامپایلر خطای «non-exhaustive patterns» می‌دهد. دسته گمشده را اضافه کنید.",
        broken: `enum Message {
    Move { x: i32, y: i32 },
    Echo(String),
    Stop,
}

fn process(msg: Message) -> String {
    match msg {
        Message::Move { x, y } => format!("حرکت به ({x}, {y})"),
        Message::Echo(text) => text,
    }
}

fn main() {
    println!("{}", process(Message::Echo(String::from("سلام"))));
    println!("{}", process(Message::Move { x: 2, y: 5 }));
}`,
        solution: `enum Message {
    Move { x: i32, y: i32 },
    Echo(String),
    Stop,
}

fn process(msg: Message) -> String {
    match msg {
        Message::Move { x, y } => format!("حرکت به ({x}, {y})"),
        Message::Echo(text) => text,
        Message::Stop => String::from("توقف"),
    }
}

fn main() {
    println!("{}", process(Message::Echo(String::from("سلام"))));
    println!("{}", process(Message::Move { x: 2, y: 5 }));
    println!("{}", process(Message::Stop));
}`,
        explanation:
          "match در راست باید همه واریانت‌های enum را پوشش دهد و هر دسته یک مقدار از نوع یکسان برگرداند؛ اگر واریانتی جا بماند کامپایلر با خطای E0004 جلوی کد را می‌گیرد. هر دسته match اینجا مثل یک عبارت، مقدار String برمی‌گرداند.",
      },
      {
        name: "enum۲: متد روی enum",
        task: "متد is_go با self گرفته می‌شود و مالکیت light را می‌برد؛ پس صدازدن دوباره خطای «use of moved value» می‌دهد. امضای متد را به &self تغییر دهید تا فقط قرض گرفته شود و چند بار قابل صدازدن بماند.",
        broken: `enum TrafficLight {
    Red,
    Yellow,
    Green,
}

impl TrafficLight {
    fn is_go(self) -> bool {
        match self {
            TrafficLight::Green => true,
            _ => false,
        }
    }
}

fn main() {
    let light = TrafficLight::Green;

    println!("بار اول: {}", light.is_go());
    println!("بار دوم: {}", light.is_go());
}`,
        solution: `enum TrafficLight {
    Red,
    Yellow,
    Green,
}

impl TrafficLight {
    fn is_go(&self) -> bool {
        match self {
            TrafficLight::Green => true,
            _ => false,
        }
    }
}

fn main() {
    let light = TrafficLight::Green;

    println!("بار اول: {}", light.is_go());
    println!("بار دوم: {}", light.is_go());
}`,
        explanation:
          "پارامتر self در متد یعنی مالکیت مقدار گرفته می‌شود و بعد از اولین صدازدن، مقدار مصرف شده است. با &self فقط یک مرجع قرض می‌گیریم، پس متد هر تعداد بار قابل استفاده می‌ماند.",
      },
      {
        name: "enum۳: واریانت جاافتاده",
        task: "واریانت Failed داده حمل می‌کند اما دسته‌اش در match نیست و کامپایلر می‌گوید الگوها ناتمام‌اند. دسته‌ای اضافه کنید که پیام خطا را هم نشان دهد؛ اگر تفکیک حالت‌ها لازم نیست، دسته catch-all با _ هم گزینه است.",
        broken: `enum Status {
    Loading,
    Done,
    Failed(String),
}

fn label(status: &Status) -> String {
    match status {
        Status::Loading => String::from("در حال بارگذاری"),
        Status::Done => String::from("تمام شد"),
    }
}

fn main() {
    let statuses = [
        Status::Loading,
        Status::Done,
        Status::Failed(String::from("timeout")),
    ];

    for s in &statuses {
        println!("{}", label(s));
    }
}`,
        solution: `enum Status {
    Loading,
    Done,
    Failed(String),
}

fn label(status: &Status) -> String {
    match status {
        Status::Loading => String::from("در حال بارگذاری"),
        Status::Done => String::from("تمام شد"),
        Status::Failed(msg) => format!("خطا: {msg}"),
    }
}

fn main() {
    let statuses = [
        Status::Loading,
        Status::Done,
        Status::Failed(String::from("timeout")),
    ];

    for s in &statuses {
        println!("{}", label(s));
    }
}`,
        explanation:
          "واریانت‌هایی که داده حمل می‌کنند هم باید در match پوشش داده شوند؛ با الگوی Status::Failed(msg) می‌توانید داده داخل واریانت را هم استخراج کنید. دسته _ همه حالت‌های پوشش‌نداده را می‌گیرد اما کامل‌بودن نوع‌ایمنِ match را کمتر می‌کند.",
      },
    ],
  },
  {
    slug: "options",
    title: "Option",
    en: "options",
    intro:
      "Option یعنی ممکن است مقدار وجود داشته باشد یا نباشد؛ کامپایلر شما را وادار می‌کند حالت None را هم مدیریت کنید. این دو تمرین تفاوت مدیریت صریح و مقدار پیش‌فرض را نشان می‌دهند.",
    exercises: [
      {
        name: "Option۱: مدیریت None",
        task: "تابع first_char برای متن خالی None برمی‌گرداند، اما match شما شاخه None ندارد و کامپایلر می‌گوید الگوها ناتمام‌اند. شاخه None را اضافه کنید؛ یادتان باشد unwrap به‌جای مدیریت، برنامه را panic می‌کند.",
        broken: `fn first_char(text: &str) -> Option<char> {
    text.chars().next()
}

fn main() {
    match first_char("سلام") {
        Some(c) => println!("اولین حرف: {c}"),
    }
}`,
        solution: `fn first_char(text: &str) -> Option<char> {
    text.chars().next()
}

fn main() {
    match first_char("سلام") {
        Some(c) => println!("اولین حرف: {c}"),
        None => println!("متن خالی است"),
    }
}`,
        explanation:
          "Option<char> دو حالت ممکن دارد و match باید هر دو را پوشش دهد؛ همین سخت‌گیری کامپایلر است که Null Pointer را در راست ناممکن می‌کند. unwrap روی None برنامه را با panic متوقف می‌کند، پس مدیریت صریح با match همیشه امن‌تر است.",
      },
      {
        name: "Option۲: مقدار پیش‌فرض",
        task: "unwrap_or برای حالت None یک مقدار پیش‌فرض می‌دهد، اما اینجا نوع پیش‌فرض با نوع داخل Option نمی‌خواند و خطای «mismatched types» می‌گیرید. مقدار پیش‌فرض از نوع درست بدهید.",
        broken: `fn main() {
    let input = "abc"; // ورودی کاربر که عدد نیست

    let maybe: Option<i32> = input.parse().ok();

    let value = maybe.unwrap_or("پیش‌فرض");

    println!("عدد: {value}");
}`,
        solution: `fn main() {
    let input = "abc"; // ورودی کاربر که عدد نیست

    let maybe: Option<i32> = input.parse().ok();

    let value = maybe.unwrap_or(0);

    println!("عدد: {value}");
}`,
        explanation:
          "unwrap_or یک مقدار از همان نوعِ داخل Option می‌گیرد؛ اینجا Option<i32> است پس پیش‌فرض باید عدد باشد. الگوی parse().ok() خطا را به None تبدیل می‌کند و unwrap_or مقدار ایمن می‌دهد؛ ترکیب بسیار رایجی برای ورودی کاربر است.",
      },
    ],
  },
  {
    slug: "error-handling",
    title: "مدیریت خطا",
    en: "error handling",
    intro:
      "Result شکل نوع‌ایمن خطاها در راست است: خروجی تابع یا Ok است یا Err و کامپایلر مدیریت آن را الزامی می‌کند. این دو تمرین عملگر ? و تبدیل بین نوع‌های خطا را تمرین می‌کنند.",
    exercises: [
      {
        name: "خطا۱: عملگر ?",
        task: "تابع parse_number قرار است Result برگرداند اما خطای parse نادیده گرفته شده و مستقیم Result در i32 ریخته شده است؛ کامپایلر خطای «mismatched types» می‌دهد. با عملگر ? مقدار Ok را استخراج و خطا را به caller منتقل کنید.",
        broken: `use std::num::ParseIntError;

fn parse_number(text: &str) -> Result<i32, ParseIntError> {
    let n: i32 = text.parse();

    Ok(n)
}

fn main() {
    match parse_number("42") {
        Ok(n) => println!("عدد: {n}"),
        Err(e) => println!("خطا: {e}"),
    }
}`,
        solution: `use std::num::ParseIntError;

fn parse_number(text: &str) -> Result<i32, ParseIntError> {
    let n: i32 = text.parse()?;

    Ok(n)
}

fn main() {
    match parse_number("42") {
        Ok(n) => println!("عدد: {n}"),
        Err(e) => println!("خطا: {e}"),
    }
}`,
        explanation:
          "عملگر ? یعنی اگر Ok بود مقدارش را بده و اگر Err بود همان خطا را از تابع برگردان؛ کل الگوی مدیریت خطا در یک حرف خلاصه می‌شود. بدون ? عملاً Result به i32 نسبت داده شده که از نظر نوع ممکن نیست.",
      },
      {
        name: "خطا۲: تبدیل خطا با map_err",
        task: "عملگر ? خطا را با trait From به نوع خطای خروجی تبدیل می‌کند، اما برای ParseIntError به AppError چنین تبدیلی تعریف نشده و کامپایلر خطای trait bound می‌دهد. با map_err خطا را دستی به AppError تبدیل کنید.",
        broken: `#[derive(Debug)]
enum AppError {
    InvalidNumber(String),
}

fn parse_age(text: &str) -> Result<i32, AppError> {
    let n: i32 = text.parse()?;

    Ok(n)
}

fn main() {
    let result = parse_age("بیست");

    println!("نتیجه: {result:?}");
}`,
        solution: `#[derive(Debug)]
enum AppError {
    InvalidNumber(String),
}

fn parse_age(text: &str) -> Result<i32, AppError> {
    let n: i32 = text
        .parse()
        .map_err(|e| AppError::InvalidNumber(e.to_string()))?;

    Ok(n)
}

fn main() {
    let result = parse_age("بیست");

    println!("نتیجه: {result:?}");
}`,
        explanation:
          "عملگر ? فقط وقتی کار می‌کند که From برای نوع خطای مقصد پیاده شده باشد؛ map_err اجازه می‌دهد خطا را قبل از ? با منطق خودتان تبدیل کنید. راه دوم، نوشتن impl From<ParseIntError> for AppError است تا ? خودکار کار کند.",
      },
    ],
  },
  {
    slug: "modules",
    title: "ماژول‌ها",
    en: "modules",
    intro:
      "ماژول‌ها کد را به فضاهای نام جدا تقسیم می‌کنند و کلیدواژه pub مشخص می‌کند چه چیزی از بیرون دیده می‌شود. این دو تمرین قابلیت دسترسی و مسیردهی با use را تمرین می‌کنند.",
    exercises: [
      {
        name: "ماژول۱: قابلیت دسترسی pub",
        task: "کامپایلر خطای «function cook is private» می‌دهد؛ هر چیزی داخل mod به‌صورت پیش‌فرض خصوصی است. تابع را با pub عمومی کنید تا از بیرون ماژول قابل استفاده باشد.",
        broken: `mod kitchen {
    fn cook() -> String {
        String::from("غذای خوشمزه")
    }
}

fn main() {
    let meal = kitchen::cook();

    println!("{meal}");
}`,
        solution: `mod kitchen {
    pub fn cook() -> String {
        String::from("غذای خوشمزه")
    }
}

fn main() {
    let meal = kitchen::cook();

    println!("{meal}");
}`,
        explanation:
          "همه آیتم‌های ماژول یعنی توابع، ساختارها و فیلدها به‌صورت پیش‌فرض خصوصی‌اند و خطای E0603 یعنی مسیر از بیرون دیده نمی‌شود. کلیدواژه pub دسترسی را باز می‌کند؛ همین قاعده برای struct ها هم صادق است و فیلدهایشان جداگانه pub می‌شوند.",
      },
      {
        name: "ماژول۲: مسیردهی با use",
        task: "ساختار Circle داخل ماژول shapes تعریف شده و در main با این نام دیده نمی‌شود؛ کامپایلر خطای «cannot find type» می‌دهد. با use مسیر آن را به scope فعلی import کنید تا مستقیم قابل استفاده باشد.",
        broken: `mod shapes {
    pub struct Circle {
        pub radius: f64,
    }

    impl Circle {
        pub fn area(&self) -> f64 {
            std::f64::consts::PI * self.radius * self.radius
        }
    }
}

fn main() {
    let c = Circle { radius: 2.0 };

    println!("مساحت: {:.2}", c.area());
}`,
        solution: `mod shapes {
    pub struct Circle {
        pub radius: f64,
    }

    impl Circle {
        pub fn area(&self) -> f64 {
            std::f64::consts::PI * self.radius * self.radius
        }
    }
}

use shapes::Circle;

fn main() {
    let c = Circle { radius: 2.0 };

    println!("مساحت: {:.2}", c.area());
}`,
        explanation:
          "pub فقط درِ را باز می‌کند؛ برای استفاده راحت از نام کوتاه، با use shapes::Circle مسیرش را به scope فعلی می‌آوریم. راه دیگر نوشتن مسیر کامل shapes::Circle در هر جا است که کد را شلوغ می‌کند.",
      },
    ],
  },
  {
    slug: "generics",
    title: "جنریک‌ها",
    en: "generics",
    intro:
      "جنریک‌ها اجازه می‌دهند یک تابع یا ساختار برای چند نوع کار کند، اما باید با trait bound به کامپایلر بگویید آن انواع چه توانایی‌هایی دارند. این دو تمرین باندگذاری و impl جنریک را تمرین می‌کنند.",
    exercises: [
      {
        name: "جنریک۱: باند Clone",
        task: "کامپایلر می‌گوید برای T هیچ متدی به نام clone تضمین نشده است («no method named clone found for type parameter T»). با trait bound یعنی T: Clone در امضای تابع، این قابلیت را تضمین کنید.",
        broken: `fn duplicate<T>(value: T) -> (T, T) {
    (value.clone(), value)
}

fn main() {
    let text_pair = duplicate(String::from("سلام"));

    println!("{} {}", text_pair.0, text_pair.1);

    let number_pair = duplicate(42);

    println!("{} {}", number_pair.0, number_pair.1);
}`,
        solution: `fn duplicate<T: Clone>(value: T) -> (T, T) {
    (value.clone(), value)
}

fn main() {
    let text_pair = duplicate(String::from("سلام"));

    println!("{} {}", text_pair.0, text_pair.1);

    let number_pair = duplicate(42);

    println!("{} {}", number_pair.0, number_pair.1);
}`,
        explanation:
          "کامپایلر فقط به قابلیت‌هایی اعتماد می‌کند که در امضا نوشته شده باشند؛ باند T: Clone تضمین می‌کند هر نوعی که جای T بنشیند متد clone دارد. i32 و String هر دو Clone هستند و در زمان کامپایل برای هر کدام نسخه اختصاصی تابع ساخته می‌شود.",
      },
      {
        name: "جنریک۲: impl جنریک",
        task: "بلوک impl بدون پارامتر نوع نوشته شده و کامپایلر داخل آن نمی‌داند T چیست (خطای cannot find type T). بلوک را جنریک کنید: یعنی بنویسید impl<T> برای Pair<T>.",
        broken: `struct Pair<T> {
    first: T,
    second: T,
}

impl Pair {
    fn new(first: T, second: T) -> Self {
        Pair { first, second }
    }
}

fn main() {
    let p = Pair::new(1, 2);

    println!("{} {}", p.first, p.second);
}`,
        solution: `struct Pair<T> {
    first: T,
    second: T,
}

impl<T> Pair<T> {
    fn new(first: T, second: T) -> Self {
        Pair { first, second }
    }
}

fn main() {
    let p = Pair::new(1, 2);

    println!("{} {}", p.first, p.second);
}`,
        explanation:
          "وقتی ساختار با Pair<T> تعریف می‌شود، بلوک impl هم باید با impl<T> Pair<T> پارامتر جنریک را معرفی کند. آن T داخل <> در impl یک پارامتر تازه است که برای همه متدهای بلوک در دسترس می‌شود.",
      },
    ],
  },
  {
    slug: "traits",
    title: "trait ها",
    en: "traits",
    intro:
      "trait قرارداد رفتار است: هر نوعی که تریدی را پیاده کند تضمین می‌کند متدهایش را دارد. این دو تمرین پیاده‌سازی ترید و بازنویسی متد پیش‌فرض را پوشش می‌دهند.",
    exercises: [
      {
        name: "trait۱: پیاده‌سازی ترید",
        task: "ترید Describe فقط یک قرارداد است تا وقتی برای City پیاده‌اش نکنیم؛ کامپایلر می‌گوید متد describe برای City وجود ندارد. بلوک impl Describe for City را با بدنه متد اضافه کنید.",
        broken: `trait Describe {
    fn describe(&self) -> String;
}

struct City {
    name: String,
    population: u32,
}

fn main() {
    let city = City {
        name: String::from("شیراز"),
        population: 1_500_000,
    };

    println!("{}", city.describe());
}`,
        solution: `trait Describe {
    fn describe(&self) -> String;
}

struct City {
    name: String,
    population: u32,
}

impl Describe for City {
    fn describe(&self) -> String {
        format!("{} با جمعیت {}", self.name, self.population)
    }
}

fn main() {
    let city = City {
        name: String::from("شیراز"),
        population: 1_500_000,
    };

    println!("{}", city.describe());
}`,
        explanation:
          "متدهای ترید تا وقتی پیاده‌سازی نشوند برای نوع در دسترس نیستند و خطای E0599 همین را می‌گوید. امضای متد در بلوک impl باید دقیقاً با تعریف ترید بخواند تا قرارداد برقرار شود.",
      },
      {
        name: "trait۲: بازنویسی متد پیش‌فرض",
        task: "ترید Greeter یک متد پیش‌فرض بدون پارامتر دارد، اما پیاده‌سازی ربات امضای متفاوتی نوشته و کامپایلر خطای تعداد پارامتر می‌دهد. بازنویسی باید همان امضای ترید را داشته باشد؛ امضا را درست کنید تا ربات پیام خودش را بدهد.",
        broken: `trait Greeter {
    fn greet(&self) -> String {
        String::from("سلام از یک موجود ناشناس")
    }
}

struct Robot;

impl Greeter for Robot {
    fn greet(&self, name: &str) -> String {
        format!("سلام {name}! من رباتم.")
    }
}

fn main() {
    let robot = Robot;

    println!("{}", robot.greet());
}`,
        solution: `trait Greeter {
    fn greet(&self) -> String {
        String::from("سلام از یک موجود ناشناس")
    }
}

struct Robot;

impl Greeter for Robot {
    fn greet(&self) -> String {
        String::from("سلام! من رباتم.")
    }
}

fn main() {
    let robot = Robot;

    println!("{}", robot.greet());
}`,
        explanation:
          "متد پیش‌فرض ترید یعنی اگر نوعی آن را بازنویسی نکند همین پیاده‌سازی استفاده می‌شود؛ اما هر بازنویسی باید دقیقاً همان امضای ترید را داشته باشد. اینجا امضای درست greet(&self) است بدون پارامتر اضافه.",
      },
    ],
  },
  {
    slug: "iterators",
    title: "ایتراتورها",
    en: "iterators",
    intro:
      "ایتراتورها قلب سبک کد راست‌اند: به‌جای حلقه‌های دستی، زنجیره‌ای از عملیات lazy می‌سازید که بهینه کامپایل می‌شود. این دو تمرین زنجیره‌سازی و پیاده‌سازی Iterator برای نوع سفارشی را تمرین می‌کنند.",
    exercises: [
      {
        name: "ایتراتور۱: زنجیره map/filter/sum",
        task: "زنجیره روی iter() کار می‌کند و داخل closure ها مرجع‌ها را می‌بینید؛ کامپایلر روی n % 2 خطا می‌دهد چون n اینجا &&i32 است نه عدد ساده. با الگوی &n یعنی |&n| یکی از لایه‌های مرجع را باز کنید تا مقایسه زوج‌بودن درست انجام شود.",
        broken: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6];

    let even_square_sum: i32 = numbers
        .iter()
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .sum();

    println!("جمع مربع زوج‌ها: {even_square_sum}");
}`,
        solution: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6];

    let even_square_sum: i32 = numbers
        .iter()
        .filter(|&n| n % 2 == 0)
        .map(|n| n * n)
        .sum();

    println!("جمع مربع زوج‌ها: {even_square_sum}");
}`,
        explanation:
          "متد iter() آیتم‌ها را به‌صورت &i32 می‌دهد و closure فیلتر آن را یک‌بار دیگر در مرجع می‌گیرد، یعنی &&i32؛ الگوی |&n| یک لایه مرجع را باز می‌کند. راه جایگزین، گذاشتن .copied() قبل از زنجیره است تا با مقادیر واقعی کار کنید.",
      },
      {
        name: "ایتراتور۲: پیاده‌سازی Iterator",
        task: "بلوک impl Iterator متد next را پیاده کرده اما associated type یعنی type Item را مشخص نکرده و کامپایلر خطای «not all trait items implemented» می‌دهد. Item را برابر u32 تعریف کنید تا شمارش معکوس در حلقه for کار کند.",
        broken: `struct Countdown {
    remaining: u32,
}

impl Iterator for Countdown {
    fn next(&mut self) -> Option<u32> {
        if self.remaining == 0 {
            None
        } else {
            self.remaining -= 1;
            Some(self.remaining)
        }
    }
}

fn main() {
    let count = Countdown { remaining: 3 };

    for n in count {
        println!("{n}");
    }
}`,
        solution: `struct Countdown {
    remaining: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.remaining == 0 {
            None
        } else {
            self.remaining -= 1;
            Some(self.remaining)
        }
    }
}

fn main() {
    let count = Countdown { remaining: 3 };

    for n in count {
        println!("{n}");
    }
}`,
        explanation:
          "trait Iterator یک associated type به نام Item دارد که در هر پیاده‌سازی باید صریح تعریف شود؛ بدون type Item کامپایلر نمی‌داند next چه چیزی تولید می‌کند. با تعریف Item، ساختار شما خودبه‌خود IntoIterator هم می‌شود و در حلقه for مستقیم قابل استفاده است.",
      },
    ],
  },
  {
    slug: "threads",
    title: "نخ‌ها",
    en: "threads",
    intro:
      "thread::spawn نخ جدید می‌سازد و کامپایلر با قوانین مالکیت، جابجایی داده بین نخ‌ها را از زمان کامپایل ایمن می‌کند. این تمرین رایج‌ترین خطای کار با spawn را نشان می‌دهد.",
    exercises: [
      {
        name: "نخ۱: spawn و move",
        task: "کلوژری که به thread::spawn داده‌اید متغیر data را قرض می‌گیرد، اما نخ ممکن است بعد از پایان main هم زنده بماند و کامپایلر خطای «closure may outlive the current function» می‌دهد. با کلیدواژه move مالکیت data را به کلوژر منتقل کنید و با join نتیجه را بگیرید.",
        broken: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];

    let handle = thread::spawn(|| {
        let total: i32 = data.iter().sum();
        total
    });

    let result = handle.join().unwrap();

    println!("جمع در نخ: {result}");
}`,
        solution: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];

    let handle = thread::spawn(move || {
        let total: i32 = data.iter().sum();
        total
    });

    let result = handle.join().unwrap();

    println!("جمع در نخ: {result}");
}`,
        explanation:
          "thread::spawn کلوژری با طول عمر static می‌خواهد اما قرض گرفتن متغیر local مثل data ممکن است زودتر از نخ آزاد شود؛ به همین دلیل خطای E0373 می‌گیرید. با move مالکیت وکتور به نخ منتقل می‌شود و join هم مقدار بازگشتی کلوژر را به نخ اصلی برمی‌گرداند.",
      },
    ],
  },
];
