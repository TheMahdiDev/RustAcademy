import type { StdModule } from "@/data/types";

/**
 * مستندات کتابخانه استاندارد Rust — ۲۲ ماژول پرکاربرد.
 * محتوا بر اساس مستندات رسمی doc.rust-lang.org/std به فارسی بازنویسی شده است.
 */
export const stdModules: StdModule[] = [
  {
    slug: "vec",
    title: "وکتور — Vec<T>",
    en: "std::vec",
    category: "کالکشن‌ها و رشته‌ها",
    intro:
      "Vec<T> محبوب‌ترین کالکشن راست است: آرایه‌ای پویا روی heap که هر وقت لازم شد رشد می‌کند. هر جا لیستی از عناصر هم‌نوع با طول نامشخص می‌خواهید، Vec انتخاب پیش‌فرض است. ماکرو vec! سریع‌ترین راه ساخت آن از مقادیر اولیه است.",
    blocks: [
      { type: "h3", text: "ساخت و اضافه‌کردن عنصر" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // سه روش رایج ساخت Vec
    let mut a = vec![1, 2, 3];                  // با ماکرو vec!
    let b: Vec<i32> = Vec::new();                // خالی؛ نوع از انتزاع
    let c: Vec<i32> = Vec::with_capacity(100);   // با ظرفیت از پیش رزروشده

    a.push(4);
    a.push(5);
    a.insert(0, 0); // درج در ابتدا و جابه‌جایی بقیه عناصر

    println!("{a:?} — طول: {} — ظرفیت: {}", a.len(), a.capacity());
    let _ = (b, c);
}`,
      },
      { type: "h3", text: "دسترسی ایمن و پیمایش" },
      {
        type: "code",
        lang: "rust",
        title: "دو روش دسترسی به عناصر",
        text: `fn main() {
    let v = vec![10, 20, 30, 40];

    // روش ۱: ایندکس — خارج از محدوده یعنی panic
    let second = v[1];

    // روش ۲: get — خارج از محدوده یعنی None
    let maybe: Option<&i32> = v.get(1);
    let missing: Option<&i32> = v.get(100);

    println!("{second} / {maybe:?} / {missing:?}");

    // پیمایش با قرض‌گرفتن
    for x in &v {
        println!("{x}");
    }

    // تغییر عناصر هنگام پیمایش
    let mut w = vec![1, 2, 3];
    for x in &mut w {
        *x *= 10;
    }
    println!("{w:?}");
}`,
      },
      {
        type: "p",
        text: "Vec<T> با Deref خودبه‌خود به برش &[T] تبدیل می‌شود؛ یعنی تابعی که &[T] می‌گیرد، هم با &vec و هم با آرایه معمولی کار می‌کند. به همین دلیل در امضای توابع معمولاً &[T] می‌نویسند نه &Vec<T>.",
      },
      { type: "h3", text: "حذف و تبدیل" },
      {
        type: "code",
        lang: "rust",
        title: "pop و remove و retain",
        text: `fn main() {
    let mut v = vec![1, 2, 3, 4, 5];

    let last = v.pop();          // Option<i32> — برداشتن از انتها
    let first = v.remove(0);     // حذف با ایندکس؛ عناصر جابه‌جا می‌شوند
    v.retain(|n| *n % 2 == 1);   // فقط عناصری که شرط را دارند می‌مانند

    println!("{last:?} — {first} — {v:?}");

    // تبدیل iterator به Vec — الگوی پرکاربرد
    let squares: Vec<i32> = (1..=5).map(|n| n * n).collect();
    println!("{squares:?}");
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "برای نگه‌داشتن مقادیر با نوع‌های مختلف در یک Vec، از enum استفاده کنید: Vec<Shape> که Shape یک enum است. این الگوی نوع‌امن، جایگزین union یا any در زبان‌های دیگر است.",
      },
    ],
    mainTypes: [
      { name: "Vec<T>", desc: "آرایه پویا روی heap با push و pop و insert" },
      { name: "&[T]", desc: "برش قرض‌گرفته؛ امضای استاندارد برای خواندن بدون کپی" },
      { name: "IntoIterator", desc: "پایه حلقه for و متد collect روی کالکشن‌ها" },
    ],
  },
  {
    slug: "string",
    title: "رشته‌ها — String و &str",
    en: "std::string",
    category: "کالکشن‌ها و رشته‌ها",
    intro:
      "ماژول std::string نوع String را تعریف می‌کند: رشته‌ای مالکانه، UTF-8 و قابل رشد روی heap. برش &str قرض‌گرفته‌ای از همین بایت‌هاست و تفاوت این دو یکی از پایه‌های کار با راست است.",
    blocks: [
      { type: "h3", text: "ساخت و تغییر String" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut s = String::new();
    s.push_str("سلام");
    s.push(' ');                    // یک char
    s.push_str("دنیا");

    let from_literal = "مستقیم".to_string();
    let owned = String::from("مالکانه");

    println!("{s} — {from_literal} — {owned}");
    println!("طول بایتی: {} — تعداد کاراکتر: {}", s.len(), s.chars().count());
}`,
      },
      { type: "h3", text: "عملیات پرکاربرد" },
      {
        type: "code",
        lang: "rust",
        title: "متدهای رشته",
        text: `fn main() {
    let s = String::from("Hello Rust World");

    let upper = s.to_uppercase();
    let words: Vec<&str> = s.split_whitespace().collect();
    let replaced = s.replace("World", "Rustaceans");
    let has_rust = s.contains("Rust");
    let trimmed = "   فضای اضافی   ".trim();

    println!("{upper}");
    println!("{words:?}");
    println!("{replaced} — {has_rust} — «{trimmed}»");

    // الحاق: سمت چپ باید مالک (String) باشد
    let full = String::from("a") + "-" + "b";
    println!("{full}");
}`,
      },
      { type: "h3", text: "چرا ایندکس‌گذاری مستقیم مجاز نیست؟" },
      {
        type: "p",
        text: "رشته‌ها در راست همیشه UTF-8 ذخیره می‌شوند و هر کاراکتر بین ۱ تا ۴ بایت فضا می‌گیرد. به همین دلیل s[0] معنای روشنی ندارد و کامپایل نمی‌شود؛ باید صریحاً بگویید کاراکتر می‌خواهید یا بایت یا برش روی مرز کاراکتر.",
      },
      {
        type: "code",
        lang: "rust",
        title: "پیمایش و برش درست",
        text: `fn main() {
    // راه درست: پیمایش بر اساس کاراکتر
    for c in "سلام".chars() {
        println!("{c}");
    }

    // برش فقط روی مرز کاراکتر معتبر مجاز است
    let ascii = "abcdef";
    let slice = &ascii[1..4]; // بایت‌ها اینجا همان حروف‌اند
    println!("{slice}");

    // گرفتن کاراکتر nام با nth
    let second = "سلام".chars().nth(1);
    println!("{second:?}");
}`,
      },
      { type: "h3", text: "کدام را در امضای تابع بنویسیم؟" },
      {
        type: "code",
        lang: "rust",
        title: "&str برای پارامتر، String برای خروجی",
        text: `fn shout(text: &str) -> String {
    format!("{text}!!!")
}

fn main() {
    let owned = String::from("hello");

    // هر دو صدا زدن کار می‌کند؛ &String خودبه‌خود به &str تبدیل می‌شود
    println!("{}", shout(&owned));
    println!("{}", shout("literal"));
}`,
      },
    ],
    mainTypes: [
      { name: "String", desc: "رشته مالکانه UTF-8 روی heap؛ قابل رشد" },
      { name: "&str", desc: "برش قرض‌گرفته؛ انتخاب درست برای پارامتر توابع" },
      { name: "char", desc: "یک کاراکتر یونیکد با طول ثابت ۴ بایت" },
      { name: "chars()", desc: "ایتراتور پیمایش کاراکتر به کاراکتر" },
    ],
  },
  {
    slug: "collections-hashmap",
    title: "نگاشت و مجموعه — HashMap و HashSet",
    en: "std::collections::HashMap",
    category: "کالکشن‌ها و رشته‌ها",
    intro:
      "HashMap نگاشت کلید به مقدار با دسترسی تقریباً O(1) است و HashSet مجموعه‌ای از مقادیر یکتا با همان موتور. هر دو به کلیدی نیاز دارند که trait های Hash و Eq را داشته باشد که معمولاً با derive می‌گیرید.",
    blocks: [
      { type: "h3", text: "درج، خواندن و الگوی entry" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut scores: HashMap<String, i32> = HashMap::new();
    scores.insert(String::from("علی"), 18);
    scores.insert(String::from("مریم"), 20);

    // entry: درج فقط اگر کلید وجود نداشت
    scores.entry(String::from("رضا")).or_insert(15);
    scores.entry(String::from("علی")).or_insert(0); // بی‌اثر؛ علی از قبل هست

    // خواندن ایمن که Option برمی‌گرداند
    if let Some(score) = scores.get("مریم") {
        println!("مریم: {score}");
    }

    for (name, score) in &scores {
        println!("{name}: {score}");
    }
}`,
      },
      { type: "h3", text: "الگوی کلاسیک شمارش کلمات" },
      {
        type: "code",
        lang: "rust",
        title: "شمارش با entry و or_insert",
        text: `use std::collections::HashMap;

fn main() {
    let text = "the quick brown fox jumps over the lazy dog the fox";
    let mut counts: HashMap<&str, i32> = HashMap::new();

    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }

    let top = counts.iter().max_by_key(|(_, count)| **count).unwrap();
    println!("پرتکرار: {top:?}");
    println!("{counts:?}");
}`,
      },
      { type: "h3", text: "HashSet و عملیات مجموعه‌ای" },
      {
        type: "code",
        lang: "rust",
        title: "اشتراک و اجتماع",
        text: `use std::collections::HashSet;

fn main() {
    let a: HashSet<i32> = [1, 2, 3, 4].into_iter().collect();
    let b: HashSet<i32> = [3, 4, 5, 6].into_iter().collect();

    let common: HashSet<i32> = a.intersection(&b).copied().collect();
    let all: HashSet<i32> = a.union(&b).copied().collect();

    println!("اشتراک: {common:?}");
    println!("اجتماع: {all:?}");
    println!("آیا 5 در a هست؟ {}", a.contains(&5));
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "ترتیب پیمایش HashMap و HashSet بین اجراهای مختلف برنامه تضمین نمی‌شود چون seed هش تصادفی است. اگر ترتیب مرتب مهم است، از BTreeMap و BTreeSet استفاده کنید.",
      },
    ],
    mainTypes: [
      { name: "HashMap<K, V>", desc: "نگاشت کلید به مقدار با هشینگ سریع" },
      { name: "HashSet<T>", desc: "مجموعه مقادیر یکتا با همین موتور هش" },
      { name: "Entry", desc: "نمای کلید موجود یا در انتظار درج برای الگوی or_insert" },
    ],
  },
  {
    slug: "collections-more",
    title: "کالکشن‌های دیگر — VecDeque و BTreeMap و BinaryHeap",
    en: "std::collections",
    category: "کالکشن‌ها و رشته‌ها",
    intro:
      "کنار Vec و HashMap، ماژول std::collections چند ساختار تخصصی دارد: VecDeque برای صف دوطرفه، BTreeMap و BTreeSet برای نگاشت مرتب‌شده و BinaryHeap برای صف اولویت. انتخاب ساختار درست روی عملکرد اثر مستقیم دارد.",
    blocks: [
      { type: "h3", text: "VecDeque — صف دوطرفه" },
      {
        type: "code",
        lang: "rust",
        title: "افزودن و برداشتن از دو سر",
        text: `use std::collections::VecDeque;

fn main() {
    let mut q: VecDeque<i32> = VecDeque::new();
    q.push_back(1);   // انتهای صف
    q.push_back(2);
    q.push_front(0);  // ابتدای صف — هزینه ثابت

    println!("{q:?}");
    println!("جلو: {:?} — عقب: {:?}", q.pop_front(), q.pop_back());

    // به‌عنوان پنجره با چرخش
    let mut window: VecDeque<u32> = (1..=5).collect();
    window.rotate_left(2);
    println!("{window:?}");
}`,
      },
      { type: "h3", text: "BTreeMap — نگاشت مرتب" },
      {
        type: "code",
        lang: "rust",
        title: "پیمایش مرتب و پرس‌وجوی بازه‌ای",
        text: `use std::collections::BTreeMap;

fn main() {
    let mut ages = BTreeMap::new();
    ages.insert(35, "سارا");
    ages.insert(20, "علی");
    ages.insert(28, "مریم");

    // پیمایش همیشه بر اساس کلید مرتب است
    for (age, name) in &ages {
        println!("{age}: {name}");
    }

    // پرس‌وجوی بازه‌ای — ویژگی منحصربه‌فرد درخت B
    for (age, name) in ages.range(20..=28) {
        println!("در بازه: {age} → {name}");
    }

    let next = ages.range(25..).next();
    println!("اولین کلید بعد از 25: {next:?}");
}`,
      },
      { type: "h3", text: "BinaryHeap — صف اولویت" },
      {
        type: "code",
        lang: "rust",
        title: "max-heap و min-heap",
        text: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut heap = BinaryHeap::new();
    heap.push(3);
    heap.push(10);
    heap.push(7);

    // بزرگ‌ترین عنصر همیشه اول بیرون می‌آید
    while let Some(top) = heap.pop() {
        println!("{top}");
    }

    // برای min-heap ترتیب را معکوس کنید
    let mut min_heap = BinaryHeap::new();
    min_heap.push(Reverse(10));
    min_heap.push(Reverse(1));
    println!("کمینه: {}", min_heap.pop().unwrap().0);
}`,
      },
    ],
    mainTypes: [
      { name: "VecDeque<T>", desc: "صف دوطرفه با افزودن و برداشتن O(1) از دو سر" },
      { name: "BTreeMap<K, V>", desc: "نگاشت مرتب بر اساس کلید با پرس‌وجوی بازه‌ای" },
      { name: "BTreeSet<T>", desc: "مجموعه مرتب با همان درخت B" },
      { name: "BinaryHeap<T>", desc: "صف اولویت؛ بزرگ‌ترین عنصر در O(log n)" },
    ],
  },
  {
    slug: "option",
    title: "گزینه‌پذیری — Option<T>",
    en: "std::option",
    category: "خطا و گزینه",
    intro:
      "Option<T> نشان‌دهنده مقداری است که ممکن است وجود نداشته باشد: یا Some(T) یا None. این enum جایگزین نال در راست است و کامپایلر وادارت می‌کند حالت «نبودن» را هم مدیریت کنی؛ یعنی خطای Null Pointer عملاً غیرممکن می‌شود.",
    blocks: [
      { type: "h3", text: "ساخت و مدیریت با match" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn divide(a: f64, b: f64) -> Option<f64> {
    if b == 0.0 {
        None
    } else {
        Some(a / b)
    }
}

fn main() {
    let result = divide(10.0, 2.0);

    // match: کامل و صریح
    match result {
        Some(v) => println!("نتیجه: {v}"),
        None => println!("تقسیم بر صفر!"),
    }

    // if let: وقتی فقط یک حالت مهم است
    if let Some(v) = divide(1.0, 0.0) {
        println!("هرگز چاپ نمی‌شود: {v}");
    } else {
        println!("None بود");
    }
}`,
      },
      { type: "h3", text: "متدهای ترکیبی" },
      {
        type: "code",
        lang: "rust",
        title: "map و filter و and_then و unwrap_or",
        text: `fn expensive() -> i32 {
    42
}

fn main() {
    let maybe: Option<i32> = Some(5);

    let doubled = maybe.map(|n| n * 2);                 // Some(10)
    let text = maybe.map(|n| n.to_string());            // Option<String>
    let fallback = maybe.unwrap_or(0);                  // مقدار پیش‌فرض فوری
    let lazy = maybe.unwrap_or_else(expensive);         // فقط اگر None بود اجرا می‌شود
    let chained = maybe
        .filter(|n| *n > 0)
        .and_then(|n| if n % 2 == 0 { Some(n / 2) } else { None });

    println!("{doubled:?} — {text:?} — {fallback} — {lazy} — {chained:?}");
}`,
      },
      {
        type: "p",
        text: "متدهای unwrap و expect در صورت None بودن برنامه را panic می‌کنند؛ در تست‌ها اشکالی ندارد اما در کد production از unwrap_or، از match یا از عملگر ? استفاده کنید تا عدم وجود مقدار به‌صورت کنترل‌شده مدیریت شود.",
      },
      { type: "h3", text: "مقدار پیش‌فرض بدون panic" },
      {
        type: "code",
        lang: "rust",
        title: "unwrap_or_default",
        text: `fn main() {
    let none: Option<i32> = None;

    // این خط اگر فعال شود panic می‌کند:
    // let x = none.unwrap();

    // اما این‌ها امن‌اند:
    let x = none.unwrap_or_default(); // 0 برای i32 چون Default دارد
    let y = none.unwrap_or(-1);
    println!("{x} — {y}");
}`,
      },
    ],
    mainTypes: [
      { name: "Option<T>", desc: "enum دو حالته برای مقدار اختیاری" },
      { name: "Some(T)", desc: "حالت وجود داشتن مقدار" },
      { name: "None", desc: "حالت نبودن مقدار" },
    ],
  },
  {
    slug: "result",
    title: "خطاها — Result<T, E>",
    en: "std::result",
    category: "خطا و گزینه",
    intro:
      "Result<T, E> برای عملیاتی است که می‌تواند شکست بخورد: یا Ok(T) یا Err(E). عملگر ? خطا را با کمترین سر و صدا به لایه بالاتر منتقل می‌کند و همین ترکیب، ستون فقرات مدیریت خطای راست است.",
    blocks: [
      { type: "h3", text: "زنجیره خطا با عملگر ?" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs::File;
use std::io::Read;

// هر خطا با ? به بالا برمی‌گردد و به نوع خطای تابع تبدیل می‌شود
fn read_config_number(path: &str) -> Result<i32, Box<dyn std::error::Error>> {
    let mut content = String::new();
    File::open(path)?.read_to_string(&mut content)?;
    let n: i32 = content.trim().parse()?;
    Ok(n)
}

fn main() {
    match read_config_number("config.txt") {
        Ok(n) => println!("عدد خوانده شد: {n}"),
        Err(e) => eprintln!("شکست: {e}"),
    }
}`,
      },
      { type: "h3", text: "خطای سفارشی پروژه" },
      {
        type: "code",
        lang: "rust",
        title: "enum خطا با پیام فارسی",
        text: `use std::fmt;

#[derive(Debug)]
enum AppError {
    NotFound(String),
    TooLarge { max: u32, got: u32 },
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            AppError::NotFound(name) => write!(f, "یافت نشد: {name}"),
            AppError::TooLarge { max, got } => write!(f, "بیشینه {max} بود ولی {got} آمد"),
        }
    }
}

impl std::error::Error for AppError {}

fn check(value: u32) -> Result<u32, AppError> {
    if value > 100 {
        Err(AppError::TooLarge { max: 100, got: value })
    } else {
        Ok(value)
    }
}

fn main() {
    println!("{:?}", check(150));
    println!("{}", check(150).unwrap_err());
    println!("{:?}", check(50));
}`,
      },
      { type: "h3", text: "ترکیب‌کننده‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "map_err و and_then و ok",
        text: `fn parse_positive(text: &str) -> Result<i32, String> {
    let n: i32 = text.parse().map_err(|e| format!("عدد نیست: {e}"))?;
    if n <= 0 {
        Err(String::from("باید مثبت باشد"))
    } else {
        Ok(n)
    }
}

fn main() {
    // زنجیره‌کردن دو عملیات که هر دو می‌توانند شکست بخورند
    let chained = parse_positive("5").and_then(|n| parse_positive(&n.to_string()));
    println!("{chained:?}");

    // وقتی شکست قابل تحمل است
    let fallback = parse_positive("abc").unwrap_or(0);
    println!("{fallback}");

    // تبدیل به Option وقتی علت خطا مهم نیست
    let as_option = parse_positive("7").ok();
    println!("{as_option:?}");
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "برای پروژه‌های بزرگ، کریت thiserror تعریف خطاها و anyhow جمع‌کردن آن‌ها را ساده می‌کند؛ اما مفاهیم پایه همان Result و ? است که اینجا یاد گرفتید.",
      },
    ],
    mainTypes: [
      { name: "Result<T, E>", desc: "enum دو حالته برای عملیاتِ شکست‌پذیر" },
      { name: "Ok(T)", desc: "حالت موفقیت با مقدار" },
      { name: "Err(E)", desc: "حالت شکست با مقدار خطا" },
      { name: "Box<dyn Error>", desc: "نوع خطای عمومی برای جمع‌کردن خطاهای مختلف با ?" },
    ],
  },
  {
    slug: "iter",
    title: "ایتراتورها — Iterator و متدهای پرکاربرد",
    en: "std::iter",
    category: "ایتراسیون",
    intro:
      "هر کالکشن در راست با فراخوانی متدهایی مثل iter() یک Iterator می‌دهد. زنجیره متدها مثل map و filter تنبل هستند و فقط وقتی collect یا sum یا حلقه for مصرف‌شان کند محاسبه می‌شوند. سبک اصلی کد تمیز راست همین الگو است.",
    blocks: [
      { type: "h3", text: "زنجیره پایه: filter و map و collect" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let nums = vec![1, 2, 3, 4, 5, 6, 7, 8];

    // زوج‌ها را بگیر، مربع کن، در Vec بریز
    let evens_squared: Vec<i32> = nums
        .iter()
        .filter(|n| **n % 2 == 0)
        .map(|n| n * n)
        .collect();

    println!("{evens_squared:?}");

    // collect با هر نوع هدفی کار می‌کند
    let unique: std::collections::HashSet<i32> = nums.iter().copied().collect();
    println!("تعداد یکتا: {}", unique.len());
}`,
      },
      { type: "h3", text: "جمع‌بندی: sum و fold و product" },
      {
        type: "code",
        lang: "rust",
        title: "کاهش دنباله به یک مقدار",
        text: `fn main() {
    let nums = [1, 2, 3, 4, 5];

    let sum: i32 = nums.iter().sum();
    let product: i32 = nums.iter().product();
    let max = nums.iter().max().unwrap();
    let total = nums.iter().fold(0, |acc, n| acc + n);

    // fold با حالت پیچیده‌تر: ساخت رشته جداکننده‌دار
    let csv = nums.iter().fold(String::new(), |acc, n| {
        if acc.is_empty() {
            n.to_string()
        } else {
            format!("{acc},{n}")
        }
    });

    println!("{sum} — {product} — {max} — {total} — {csv}");
}`,
      },
      { type: "h3", text: "ترکیب دنباله‌ها: zip و chain و enumerate" },
      {
        type: "code",
        lang: "rust",
        title: "zip و chain و enumerate و take_while و flatten",
        text: `fn main() {
    let names = vec!["الف", "ب", "ج"];
    let scores = vec![18, 20, 15];

    // zip: جفت‌کردن دو دنباله
    let pairs: Vec<(&str, i32)> = names.iter().copied().zip(scores).collect();
    println!("{pairs:?}");

    // enumerate: ایندکس‌دار پیمایش می‌کند
    for (i, name) in names.iter().enumerate() {
        println!("{i}: {name}");
    }

    // chain: چسباندن دو دنباله
    let all: Vec<i32> = [1, 2].into_iter().chain([3, 4]).collect();
    println!("{all:?}");

    // take_while: تا وقتی شرط برقرار است ادامه بده
    let head: Vec<i32> = [2, 4, 5, 6].into_iter().take_while(|n| *n % 2 == 0).collect();
    println!("{head:?}");

    // flatten: تخت‌کردن ساختار تو در تو
    let nested = vec![vec![1, 2], vec![3], vec![4, 5]];
    let flat: Vec<i32> = nested.into_iter().flatten().collect();
    println!("{flat:?}");
}`,
      },
      {
        type: "p",
        text: "چون ایتراتورها تنبل هستند، می‌توان روی دنباله‌های بی‌کران مثل (0..) هم زنجیره ساخت تا وقتی take یا take_while مصرف‌شان کند. هیچ چیز تا لحظه مصرف محاسبه نمی‌شود.",
      },
      { type: "h3", text: "پیمایش دستی با next" },
      {
        type: "code",
        lang: "rust",
        title: "موتور زیر همه متدها",
        text: `fn main() {
    let mut it = (1..=3).map(|n| n * 10);

    // متد next پیشروی می‌کند و Option می‌دهد
    assert_eq!(it.next(), Some(10));
    assert_eq!(it.next(), Some(20));

    // مصرف باقی‌مانده
    let rest: Vec<i32> = it.collect();
    println!("{rest:?}");
}`,
      },
    ],
    mainTypes: [
      { name: "Iterator", desc: "trait اصلی با متد next و ده‌ها ترکیب‌کننده" },
      { name: "IntoIterator", desc: "هر چیزی که قابل تبدیل به ایتراتور است" },
      { name: "map / filter", desc: "ترکیب‌کننده‌های تنبل که ایتراتور جدید می‌سازند" },
    ],
  },
  {
    slug: "io",
    title: "ورودی و خروجی — std::io",
    en: "std::io",
    category: "ورودی/خروجی و سیستم",
    intro:
      "ماژول std::io trait های Read و Write و BufRead و Seek را تعریف می‌کند که پایه همه ورودی/خروجی در راست هستند: فایل، شبکه، حافظه و ورودی/خروجی استاندارد همه با همین trait ها کار می‌کنند.",
    blocks: [
      { type: "h3", text: "خواندن از ورودی استاندارد" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::io::{self, BufRead};

fn main() -> io::Result<()> {
    // خواندن یک خط (شامل کاراکتر پایان خط)
    let mut line = String::new();
    println!("چیزی بنویس:");
    io::stdin().read_line(&mut line)?;
    println!("خوانده شد: {}", line.trim());

    // خواندن همه خطوط تا پایان ورودی
    let stdin = io::stdin();
    for line in stdin.lock().lines() {
        println!("خط: {}", line?);
    }
    Ok(())
}`,
      },
      { type: "h3", text: "نوشتن روی خروجی استاندارد" },
      {
        type: "code",
        lang: "rust",
        title: "write و writeln و flush",
        text: `use std::io::{self, Write};

fn main() -> io::Result<()> {
    let mut out = io::stdout().lock();

    // مثل println ولی خطا برمی‌گرداند و برای هر Writer کار می‌کند
    writeln!(out, "سلام دنیا")?;
    write!(out, "بدون خط جدید: ")?;

    // خروجی بافر می‌شود؛ برای اطمینان از چاپ فوری flush کنید
    out.flush()?;
    Ok(())
}`,
      },
      { type: "h3", text: "چهار trait اصلی" },
      {
        type: "list",
        items: [
          "Read — خواندن بایت به بایت یا یکجا: read و read_to_string و read_to_end.",
          "Write — نوشتن بایت‌ها: write و write_all و writeln!.",
          "BufRead — خواندن بافرشده خط به خط: read_line و lines.",
          "Seek — جابه‌جایی موقعیت خواندن/نوشتن داخل منبع: seek و stream_position.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "بافر و خواندن از حافظه با Cursor",
        text: `use std::io::{self, BufRead, BufWriter, Cursor, Read};

fn main() -> io::Result<()> {
    // Cursor: خواندن از حافظه با همان trait های Read و Seek
    let mut cursor = Cursor::new(b"hello".to_vec());
    let mut text = String::new();
    cursor.read_to_string(&mut text)?;
    println!("{text}");

    // BufWriter تعداد فراخوانی‌های سیستم را کم می‌کند
    let stdout = io::stdout();
    let mut w = BufWriter::new(stdout.lock());
    for i in 1..=100 {
        writeln!(w, "خط {i}")?;
    }
    w.flush()?;
    Ok(())
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "نکته flush: وقتی چند بار پشت سر هم می‌نویسید، خروجی در بافر می‌ماند و در پایان با flush یکجا بیرون می‌رود. اگر خروجی باید بلافاصله دیده شود (مثل prompt) حتماً flush کنید.",
      },
    ],
    mainTypes: [
      { name: "Stdin / Stdout", desc: "دسترسی به ورودی و خروجی استاندارد پروسه" },
      { name: "Read", desc: "trait خواندن بایت‌ها از هر منبعی" },
      { name: "Write", desc: "trait نوشتن بایت‌ها به هر مقصدی" },
      { name: "BufRead", desc: "خواندن بافرشده خط به خط روی هر Read" },
      { name: "Cursor<T>", desc: "تبدیل حافظه به منبع قابل خواندن و نوشتن" },
    ],
  },
  {
    slug: "fs",
    title: "فایل‌ها و دایرکتوری — std::fs",
    en: "std::fs",
    category: "ورودی/خروجی و سیستم",
    intro:
      "ماژول std::fs عملیات فایل و پوشه را با توابع ساده پوشش می‌دهد: خواندن و نوشتن یکجا، باز کردن فایل با گزینه‌ها، پیمایش دایرکتوری و گرفتن metadata. همه توابع Result برمی‌گردانند چون با سیستم‌عامل بیرونی حرف می‌زنند.",
    blocks: [
      { type: "h3", text: "خواندن و نوشتن سریع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs;
use std::io::Write;

fn main() -> std::io::Result<()> {
    // نوشتن یکجا — محتوای قبلی فایل بازنویسی می‌شود
    fs::write("notes.txt", "خط اول\nخط دوم\n")?;

    // خواندن کامل به String — برای فایل متنی
    let content = fs::read_to_string("notes.txt")?;
    println!("{content}");

    // خواندن خام به بایت‌ها — برای فایل باینری
    let bytes = fs::read("notes.txt")?;
    println!("{} بایت", bytes.len());

    // برای کنترل بیشتر: افزودن به انتهای فایل
    let mut f = fs::OpenOptions::new().append(true).open("notes.txt")?;
    f.write_all(b"خط سوم\n")?;
    Ok(())
}`,
      },
      { type: "h3", text: "پیمایش دایرکتوری" },
      {
        type: "code",
        lang: "rust",
        title: "read_dir و metadata",
        text: `use std::fs;
use std::path::Path;

fn main() -> std::io::Result<()> {
    // ساخت پوشه‌های تو در تو
    fs::create_dir_all("data/sub")?;
    fs::write("data/sub/a.txt", "سلام")?;

    // پیمایش یک سطح
    for entry in fs::read_dir("data")? {
        let entry = entry?;
        let meta = entry.metadata()?;
        let kind = if meta.is_dir() { "پوشه" } else { "فایل" };
        println!("{} ({} بایت) — {kind}", entry.path().display(), meta.len());
    }

    // بررسی وجود و پاک‌سازی
    let exists = Path::new("data/sub/a.txt").exists();
    println!("وجود دارد؟ {exists}");
    fs::remove_file("data/sub/a.txt")?;
    fs::remove_dir_all("data")?;
    Ok(())
}`,
      },
      { type: "h3", text: "metadata و جابه‌جایی فایل" },
      {
        type: "code",
        lang: "rust",
        title: "اطلاعات فایل و copy و rename",
        text: `use std::fs;

fn main() -> std::io::Result<()> {
    fs::write("src.txt", b"محتوا")?;

    let meta = fs::metadata("src.txt")?;
    println!("حجم: {} بایت", meta.len());
    println!("فقط‌خواندنی: {}", meta.permissions().readonly());
    println!("آخرین تغییر: {:?}", meta.modified());

    fs::copy("src.txt", "dst.txt")?;
    fs::rename("dst.txt", "moved.txt")?;

    fs::remove_file("src.txt")?;
    fs::remove_file("moved.txt")?;
    Ok(())
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "برای کار با مسیرها به‌صورت قابل حمل روی همه سیستم‌عامل‌ها، از ماژول std::path استفاده کنید: Path::new(base).join(sub). نوشتن مسیر با جداکننده دستی روی ویندوز مشکل‌ساز می‌شود.",
      },
    ],
    mainTypes: [
      { name: "File", desc: "دسته فایل با Read و Write و Seek" },
      { name: "Path / PathBuf", desc: "مسیر فایل به‌صورت ساختارمند و قابل حمل" },
      { name: "Metadata", desc: "حجم و نوع و مجوزها و زمان‌های فایل" },
      { name: "OpenOptions", desc: "باز کردن فایل با حالت دلخواه: خواندن، نوشتن، الحاق" },
      { name: "ReadDir", desc: "ایتراتور محتویات یک دایرکتوری" },
    ],
  },
  {
    slug: "env",
    title: "محیط و آرگومان‌ها — std::env",
    en: "std::env",
    category: "ورودی/خروجی و سیستم",
    intro:
      "ماژول std::env به متغیرهای محیطی، آرگومان‌های خط فرمان و مسیرهای سیستم دسترسی می‌دهد. الگوی رایج پیکربندی برنامه‌های خط فرمان و سرویس‌ها با همین ماژول ساخته می‌شود.",
    blocks: [
      { type: "h3", text: "آرگومان‌های خط فرمان" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::env;

fn main() {
    // آرگومان اول همیشه مسیر خود برنامه است
    let args: Vec<String> = env::args().collect();

    match args.get(1).map(|s| s.as_str()) {
        Some("greet") => {
            let name = args.get(2).map(|s| s.as_str()).unwrap_or("دوست");
            println!("سلام {name}!");
        }
        Some(cmd) => println!("دستور ناشناخته: {cmd}"),
        None => println!("استفاده: {} greet [name]", args[0]),
    }

    // args_os برای آرگومان‌های غیر UTF-8 امن است
    println!("تعداد آرگومان‌ها: {}", env::args_os().count());
}`,
      },
      { type: "h3", text: "متغیرهای محیطی" },
      {
        type: "code",
        lang: "rust",
        title: "env::var با مقدار پیش‌فرض",
        text: `use std::env;

fn main() {
    // خواندن با Result
    match env::var("HOME") {
        Ok(home) => println!("HOME = {home}"),
        Err(_) => println!("HOME تعریف نشده (مثلاً در ویندوز)"),
    }

    // الگوی رایج پیکربندی: خواندن و تبدیل با مقدار پیش‌فرض
    let port = env::var("APP_PORT")
        .ok()
        .and_then(|v| v.parse::<u16>().ok())
        .unwrap_or(8080);
    println!("پورت: {port}");

    // فهرست همه متغیرها (برش کوتاه)
    for (key, value) in env::vars().take(5) {
        println!("{key}={value}");
    }
}`,
      },
      { type: "h3", text: "مسیرها و دایرکتوری جاری" },
      {
        type: "code",
        lang: "rust",
        title: "current_dir و current_exe و join",
        text: `use std::env;
use std::path::PathBuf;

fn main() {
    let cwd = env::current_dir().unwrap();
    println!("پوشه فعلی: {}", cwd.display());

    let exe = env::current_exe().unwrap();
    println!("مسیر برنامه: {}", exe.display());

    // اتصال مسیرها به‌صورت قابل حمل روی همه سیستم‌عامل‌ها
    let config: PathBuf = cwd.join("config").join("app.toml");
    println!("فایل پیکربندی: {}", config.display());
    println!("پسوند: {:?}", config.extension());
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "متد env::set_var از نسخه Rust 1.85 (ویرایش 2024) unsafe است چون تغییر محیط در حین اجرای چندنخی خطرناک است. اگر لازم است مقداری ست کنید، آن را در بلوک unsafe و پیش از ساخت نخ‌ها انجام دهید.",
      },
    ],
    mainTypes: [
      { name: "Args", desc: "ایتراتور آرگومان‌های خط فرمان" },
      { name: "VarError", desc: "خطای نبودن یا نادرستی متغیر محیطی" },
      { name: "PathBuf", desc: "مسیر مالکانه برای ساخت و اتصال مسیرها" },
    ],
  },
  {
    slug: "process",
    title: "پروسه‌ها — std::process",
    en: "std::process",
    category: "ورودی/خروجی و سیستم",
    intro:
      "با ماژول std::process می‌توانید برنامه‌های دیگر را اجرا کنید، خروجی‌شان را بگیرید و وضعیت خروج‌شان را بخوانید. برای ابزارهای خط فرمان که به ابزارهای بیرونی متصل می‌شوند، این ماژول نقطه ورود است.",
    blocks: [
      { type: "h3", text: "اجرای ساده و گرفتن وضعیت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::process::Command;

fn main() {
    // اجرای rustc --version؛ خروجی مستقیم به ترمینال می‌رود
    let status = Command::new("rustc")
        .arg("--version")
        .status()
        .expect("rustc پیدا نشد");

    println!("موفق؟ {}", status.success());
    println!("کد خروج: {:?}", status.code());
}`,
      },
      { type: "h3", text: "گرفتن خروجی در حافظه" },
      {
        type: "code",
        lang: "rust",
        title: "stdout و stderr جدا از هم",
        text: `use std::process::Command;

fn main() {
    // output: خروجی را در حافظه می‌گیرد به‌جای چاپ
    let output = Command::new("rustc")
        .arg("--version")
        .output()
        .expect("اجرا نشد");

    if output.status.success() {
        let text = String::from_utf8_lossy(&output.stdout);
        println!("نسخه: {}", text.trim());
    }

    // خطاها در stderr جدا هستند
    let bad = Command::new("rustc").arg("--bogus-flag").output().unwrap();
    println!("stderr خالی است؟ {}", bad.stderr.is_empty());
}`,
      },
      { type: "h3", text: "اجرای هم‌روندی با spawn" },
      {
        type: "code",
        lang: "rust",
        title: "spawn و wait و خروج با کد",
        text: `use std::process::{Command, Stdio};
use std::thread;
use std::time::Duration;

fn main() {
    // spawn: پروسه را می‌سازد و بدون صبر برمی‌گردد
    let mut child = Command::new("rustc")
        .arg("--version")
        .stdout(Stdio::piped())
        .spawn()
        .expect("اجرا نشد");

    // در همین حین کار دیگری انجام می‌دهیم
    thread::sleep(Duration::from_millis(100));

    // صبر برای پایان پروسه
    let status = child.wait().expect("صبر شکست خورد");
    println!("پایان با وضعیت: {status:?}");

    // خروج از برنامه با کد مشخص؛ از main برنمی‌گردیم
    if status.success() {
        std::process::exit(0);
    } else {
        std::process::exit(1);
    }
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "تفاوت status و output و spawn: status صبر می‌کند و خروجی را به ترمینال می‌فرستد؛ output صبر می‌کند و خروجی را در حافظه می‌گیرد؛ spawn بدون صبر برمی‌گردد و با wait می‌توانید بعداً منتظرش بمانید.",
      },
    ],
    mainTypes: [
      { name: "Command", desc: "سازنده پروسه با arg و env و stdout" },
      { name: "ExitStatus", desc: "وضعیت خروج پروسه با success و code" },
      { name: "Output", desc: "خروجی کامل: stdout و stderr و وضعیت" },
      { name: "Child", desc: "دسته پروسه در حال اجرا برای wait و kill" },
      { name: "Stdio", desc: "کنترل مقصد جریان‌ها: inherit و piped و null" },
    ],
  },
  {
    slug: "thread",
    title: "نخ‌ها — std::thread",
    en: "std::thread",
    category: "هم‌روندی",
    intro:
      "ماژول std::thread نخ‌های سیستم‌عامل را می‌سازد: spawn برای اجرای هم‌روند، join برای صبر و گرفتن نتیجه و scope برای قرض‌گرفتن داده محلی بدون Arc. کامپایلر با مدل مالکیت، انتقال ناامن داده بین نخ‌ها را در زمان کامپایل رد می‌کند.",
    blocks: [
      { type: "h3", text: "spawn و join" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;
use std::time::Duration;

fn main() {
    // spawn نخ را می‌سازد؛ JoinHandle برای صبر و گرفتن نتیجه
    let handle = thread::spawn(|| {
        for i in 1..=3 {
            println!("نخ کارگر: {i}");
            thread::sleep(Duration::from_millis(100));
        }
        42 // مقدار خروجی نخ
    });

    println!("نخ اصلی به کار خودش ادامه می‌دهد");
    thread::sleep(Duration::from_millis(50));

    // join تا پایان نخ صبر می‌کند و Result می‌دهد
    let result = handle.join().unwrap();
    println!("نتیجه نخ: {result}");

    // اطلاعات نخ جاری
    let current = thread::current();
    println!("نخ جاری: {:?}", current.name().unwrap_or("بی‌نام"));
}`,
      },
      { type: "h3", text: "انتقال مالکیت با move" },
      {
        type: "code",
        lang: "rust",
        title: "کلوژر و داده مالکانه",
        text: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];

    // move: مالکیت data به نخ منتقل می‌شود
    let handle = thread::spawn(move || {
        let doubled: Vec<i32> = data.iter().map(|n| n * 2).collect();
        doubled
    });

    let result = handle.join().unwrap();
    println!("{result:?}");
}`,
      },
      { type: "h3", text: "نخ‌های scoped — قرض‌گرفتن بدون Arc" },
      {
        type: "code",
        lang: "rust",
        title: "thread::scope",
        text: `use std::thread;

fn main() {
    let nums = vec![1, 2, 3, 4];

    // داخل scope می‌توان داده محلی را قرض گرفت چون تضمین می‌شود
    // همه نخ‌ها پیش از خروج از scope تمام شوند
    thread::scope(|s| {
        let mut handles = Vec::new();
        for n in &nums {
            handles.push(s.spawn(move || n * n));
        }
        for h in handles {
            println!("{}", h.join().unwrap());
        }
    });

    println!("داده محلی هنوز زنده است: {}", nums.len());
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "برای نام‌گذاری و پیکربندی نخ، از thread::Builder استفاده کنید: Builder::new().name(String::from(\"worker\")).stack_size(64 * 1024).spawn(closure).",
      },
    ],
    mainTypes: [
      { name: "JoinHandle<T>", desc: "دسته نخ برای join و گرفتن مقدار خروجی" },
      { name: "Thread", desc: "نمای نخ جاری با name و id" },
      { name: "ScopedJoinHandle", desc: "دسته نخ scope با عمر محدود به بلوک" },
      { name: "Builder", desc: "ساخت نخ با نام و اندازه پشته دلخواه" },
    ],
  },
  {
    slug: "sync",
    title: "هم‌رسانی — Mutex و RwLock و Arc",
    en: "std::sync",
    category: "هم‌روندی",
    intro:
      "ماژول std::sync ابزارهای هم‌رسانی داده بین نخ‌ها را می‌دهد: Mutex برای قفل انحصاری، RwLock برای چند خواننده یا یک نویسنده، Barrier برای هم‌ترازی و OnceLock برای مقداردهی یک‌بار. trait های Send و Sync هم قوانین ایمنی را تعریف می‌کنند.",
    blocks: [
      { type: "h3", text: "Mutex با Arc — شمارنده مشترک" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    // Mutex داده را قفل می‌کند؛ Arc آن را بین نخ‌ها هم‌رسانی می‌کند
    let counter = Arc::new(Mutex::new(0u64));
    let mut handles = vec![];

    for _ in 0..4 {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..250 {
                let mut value = counter.lock().unwrap();
                *value += 1;
            } // خروج از scope، قفل را آزاد می‌کند
        }));
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("شمارنده نهایی: {}", *counter.lock().unwrap());
}`,
      },
      { type: "h3", text: "RwLock — خواننده‌های موازی" },
      {
        type: "code",
        lang: "rust",
        title: "چند خواننده یا یک نویسنده",
        text: `use std::sync::RwLock;

fn main() {
    let config = RwLock::new(String::from("debug"));

    // چند خواننده هم‌زمان مجاز است
    {
        let reader = config.read().unwrap();
        println!("حالت فعلی: {reader}");
    } // قفل خواندن اینجا آزاد می‌شود

    // نویسنده باید تنها باشد
    {
        let mut writer = config.write().unwrap();
        *writer = String::from("release");
    }

    println!("حالت جدید: {}", config.read().unwrap());
}`,
      },
      { type: "h3", text: "OnceLock و Barrier" },
      {
        type: "code",
        lang: "rust",
        title: "مقداردهی یک‌بار و هم‌ترازی",
        text: `use std::sync::{Arc, Barrier, OnceLock};
use std::thread;

static CONFIG: OnceLock<String> = OnceLock::new();

fn main() {
    // OnceLock: مقدار فقط یک بار در طول برنامه ست می‌شود
    CONFIG.get_or_init(|| String::from("تنظیمات سنگین بارگذاری شد"));
    println!("{}", CONFIG.get().unwrap());

    // Barrier: همه نخ‌ها تا رسیدن هم منتظر می‌مانند
    let barrier = Arc::new(Barrier::new(3));
    let handles: Vec<_> = (1..=3)
        .map(|i| {
            let b = Arc::clone(&barrier);
            thread::spawn(move || {
                println!("نخ {i} رسید");
                b.wait();
                println!("نخ {i} ادامه داد");
            })
        })
        .collect();

    for h in handles {
        h.join().unwrap();
    }
}`,
      },
      {
        type: "p",
        text: "دو trait کلیدی: Send یعنی نوع را می‌توان به نخ دیگر منتقل کرد و Sync یعنی می‌توان ارجاع آن را بین نخ‌ها هم‌رساند. مثلاً Rc نه Send است نه Sync ولی Arc و Mutex هر دو هستند؛ به همین دلیل کامپایلر Rc را به thread::spawn نمی‌دهد.",
      },
      {
        type: "code",
        lang: "rust",
        title: "Send و Sync در عمل",
        text: `use std::rc::Rc;
use std::sync::Arc;
use std::thread;

fn main() {
    let rc = Rc::new(10);
    let _ = rc; // فرستادن Rc به thread::spawn خطای کامپایل می‌دهد

    // Arc جایگزین امن برای هم‌رسانی بین نخ‌ها است
    let shared = Arc::new(String::from("قابل هم‌رسانی"));
    let handle = thread::spawn(move || println!("دیده شد: {shared}"));
    handle.join().unwrap();
}`,
      },
    ],
    mainTypes: [
      { name: "Mutex<T>", desc: "قفل انحصاری با دسترسی امن به داده" },
      { name: "RwLock<T>", desc: "چند خواننده هم‌زمان یا یک نویسنده" },
      { name: "Arc<T>", desc: "شمارش ارجاع اتمیک برای هم‌رسانی بین نخ‌ها" },
      { name: "Barrier", desc: "نقطه هم‌ترازی برای گروهی از نخ‌ها" },
      { name: "OnceLock<T>", desc: "مقداردهی یک‌بار در طول عمر برنامه" },
    ],
  },
  {
    slug: "mpsc",
    title: "کانال‌ها — std::sync::mpsc",
    en: "std::sync::mpsc",
    category: "هم‌روندی",
    intro:
      "mpsc مخفف multiple producer, single consumer است: چند فرستنده پیام به یک گیرنده می‌فرستند. کانال جایگزین ایمن حافظه مشترک است و در معماری‌های پیام‌محور، از خود کتاب رسمی راست تا معماری‌های واقعی، پرکاربرد است.",
    blocks: [
      { type: "h3", text: "کانال پایه" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        for i in 1..=3 {
            tx.send(i).unwrap();
            thread::sleep(Duration::from_millis(100));
        }
        // tx اینجا drop می‌شود و کانال بسته می‌شود
    });

    // گیرنده مثل ایتراتور کار می‌کند؛ وقتی فرستنده‌ها تمام
    // شوند، حلقه تمام می‌شود
    for value in rx {
        println!("دریافت: {value}");
    }
    println!("پایان: فرستنده بسته شد");
}`,
      },
      { type: "h3", text: "چند فرستنده با clone" },
      {
        type: "code",
        lang: "rust",
        title: "M در mpsc",
        text: `use std::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<String>();
    let tx2 = tx.clone();

    thread::spawn(move || {
        for i in 1..=3 {
            tx.send(format!("از فرستنده ۱: {i}")).unwrap();
        }
    });

    thread::spawn(move || {
        for i in 1..=3 {
            tx2.send(format!("از فرستنده ۲: {i}")).unwrap();
        }
    });

    for received in rx {
        println!("{received}");
    }
    println!("همه فرستنده‌ها بسته شدند");
}`,
      },
      { type: "h3", text: "خواندن با مهلت زمانی" },
      {
        type: "code",
        lang: "rust",
        title: "recv_timeout",
        text: `use std::mpsc;
use std::sync::mpsc::RecvTimeoutError;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel::<String>();

    // هیچ پیامی نمی‌آید؛ پس مهلت تمام می‌شود
    match rx.recv_timeout(Duration::from_millis(200)) {
        Ok(msg) => println!("{msg}"),
        Err(RecvTimeoutError::Timeout) => println!("وقت تمام شد"),
        Err(RecvTimeoutError::Disconnected) => println!("کانال بسته شد"),
    }

    drop(tx);
    println!("{:?}", rx.recv()); // Err چون کانال بسته است
}`,
      },
    ],
    mainTypes: [
      { name: "Sender<T>", desc: "فرستنده؛ با clone چند فرستنده می‌سازد" },
      { name: "Receiver<T>", desc: "گیرنده یکتا با recv و iteration" },
      { name: "RecvError", desc: "خطای بسته‌شدن کانال هنگام دریافت" },
    ],
  },
  {
    slug: "atomic",
    title: "عملیات اتمیک — std::sync::atomic",
    en: "std::sync::atomic",
    category: "هم‌روندی",
    intro:
      "انواع اتمیک مثل AtomicUsize و AtomicBool عملیات‌های خواندن و نوشتن را به‌صورت اتمی انجام می‌دهند بدون نیاز به Mutex. برای شمارنده‌ها و فلگ‌های ساده سبک‌تر و سریع‌تر از قفل هستند؛ پارامتر Ordering سطح سخت‌گیری حافظه را تعیین می‌کند.",
    blocks: [
      { type: "h3", text: "شمارنده مشترک بدون قفل" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};
use std::thread;

static COUNTER: AtomicUsize = AtomicUsize::new(0);
static DONE: AtomicBool = AtomicBool::new(false);

fn main() {
    let handles: Vec<_> = (0..4)
        .map(|_| {
            thread::spawn(|| {
                for _ in 0..250 {
                    COUNTER.fetch_add(1, Ordering::Relaxed);
                }
                DONE.store(true, Ordering::Release);
            })
        })
        .collect();

    for h in handles {
        h.join().unwrap();
    }

    println!("شمارنده: {}", COUNTER.load(Ordering::SeqCst));
    println!("انجام شد؟ {}", DONE.load(Ordering::Acquire));
}`,
      },
      { type: "h3", text: "متدهای اصلی" },
      {
        type: "code",
        lang: "rust",
        title: "store و load و swap و compare_exchange",
        text: `use std::sync::atomic::{AtomicBool, AtomicI32, Ordering};

fn main() {
    let flag = AtomicBool::new(false);
    let counter = AtomicI32::new(10);

    // store و load — پایه کار
    flag.store(true, Ordering::SeqCst);
    assert!(flag.load(Ordering::SeqCst));

    // swap: مقدار جدید می‌گذارد و قبلی را می‌دهد
    let old = counter.swap(0, Ordering::SeqCst);
    println!("قبلی: {old}");

    // fetch_add: افزودن اتمی و گرفتن مقدار قبلی
    let before = counter.fetch_add(5, Ordering::SeqCst);
    println!("قبل: {before} — بعد: {}", counter.load(Ordering::SeqCst));

    // compare_exchange: فقط اگر مقدار همان انتظار بود، تغییر کن
    let result = counter.compare_exchange(5, 100, Ordering::SeqCst, Ordering::SeqCst);
    println!("{result:?}");
}`,
      },
      {
        type: "p",
        text: "سطوح Ordering از ضعیف به قوی: Relaxed فقط اتمی‌بودن را تضمین می‌کند؛ Acquire و Release برای هم‌گام‌سازی انتشار داده بین نخ‌ها؛ SeqCst قوی‌ترین حالت با ترتیب سراسری. برای شمارنده ساده Relaxed کافی است؛ برای فلگ‌هایی که داده دیگر را منتشر می‌کنند Acquire و Release؛ و در صورت تردید SeqCst.",
      },
      {
        type: "note",
        tone: "warn",
        text: "انواع اتمیک فقط روی نوع‌های خودشان کار می‌کنند و داده پیچیده را جابه‌جا نمی‌کنند. برای هم‌رسانی ساختارهای بزرگ، ترکیب Arc و Mutex یا Arc و RwLock گزینه درست‌تری است.",
      },
    ],
    mainTypes: [
      { name: "AtomicUsize / AtomicI32", desc: "عدد صحیح اتمیک با fetch_add و swap" },
      { name: "AtomicBool", desc: "فلگ بولی اتمیک برای نشانه‌گذاری وضعیت" },
      { name: "Ordering", desc: "سطح تضمین ترتیب حافظه در عملیات اتمیک" },
      { name: "AtomicPtr<T>", desc: "اشاره‌گر خام اتمیک برای موارد پیشرفته" },
    ],
  },
  {
    slug: "net",
    title: "شبکه — std::net",
    en: "std::net",
    category: "شبکه",
    intro:
      "ماژول std::net شبکه‌نویسی هم‌گام را پوشش می‌دهد: TcpListener و TcpStream برای TCP، UdpSocket برای UDP و SocketAddr برای آدرس‌ها. برای سرورهای واقعی با هزاران اتصال معمولاً از tokio استفاده می‌شود اما مفاهیم پایه همین‌جاست.",
    blocks: [
      { type: "h3", text: "سرور echo با TcpListener" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs — سرور",
        text: `use std::io::{Read, Write};
use std::net::TcpListener;

fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:7878")?;
    println!("سرور روی پورت 7878 آماده است");

    for stream in listener.incoming() {
        let mut stream = stream?;
        println!("اتصال از: {}", stream.peer_addr()?);

        // هرچه می‌رسد را همان برمی‌گردانیم
        let mut buf = [0u8; 512];
        let n = stream.read(&mut buf)?;
        if n == 0 {
            continue; // اتصال بسته شد
        }
        stream.write_all(&buf[..n])?;
    }
    Ok(())
}`,
      },
      { type: "h3", text: "کلاینت TCP" },
      {
        type: "code",
        lang: "rust",
        title: "src/client.rs — کلاینت",
        text: `use std::io::{Read, Write};
use std::net::TcpStream;

fn main() -> std::io::Result<()> {
    let mut stream = TcpStream::connect("127.0.0.1:7878")?;

    stream.write_all(b"سلام سرور")?;

    let mut buf = [0u8; 512];
    let n = stream.read(&mut buf)?;
    println!("پاسخ: {}", String::from_utf8_lossy(&buf[..n]));
    Ok(())
}`,
      },
      { type: "h3", text: "UDP و SocketAddr" },
      {
        type: "code",
        lang: "rust",
        title: "ارسال و دریافت UDP",
        text: `use std::net::{SocketAddr, UdpSocket};

fn main() -> std::io::Result<()> {
    // پورت 0 یعنی سیستم یک پورت آزاد به ما بدهد
    let socket = UdpSocket::bind("127.0.0.1:0")?;
    let addr: SocketAddr = "127.0.0.1:9999".parse().unwrap();
    socket.send_to(b"ping", addr)?;

    // برای گرفتن پاسخ باید سروری روی 9999 گوش بدهد
    let mut buf = [0u8; 64];
    if let Ok((n, from)) = socket.recv_from(&mut buf) {
        println!("از {from}: {}", String::from_utf8_lossy(&buf[..n]));
    }
    Ok(())
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "کتابخانه استاندارد فقط شبکه هم‌گام (blocking) دارد؛ هر اتصال یک نخ می‌خواهد. برای سرور با هزاران اتصال هم‌زمان، از tokio یا async-std استفاده کنید که همان trait های Read و Write را به‌صورت async می‌دهند.",
      },
    ],
    mainTypes: [
      { name: "TcpListener", desc: "گوش دادن روی پورت و پذیرش اتصال‌ها" },
      { name: "TcpStream", desc: "اتصال TCP دوطرفه با Read و Write" },
      { name: "UdpSocket", desc: "ارسال و دریافت بسته‌های UDP بدون اتصال" },
      { name: "SocketAddr", desc: "آدرس IP و پورت به‌صورت ساختارمند" },
      { name: "ToSocketAddrs", desc: "trait تبدیل رشته یا نام میزبان به آدرس" },
    ],
  },
  {
    slug: "time",
    title: "زمان — Duration و Instant و SystemTime",
    en: "std::time",
    category: "زمان",
    intro:
      "ماژول std::time سه ابزار اصلی دارد: Duration برای بازه زمانی، Instant برای اندازه‌گیری دقیق زمان اجرا و SystemTime برای زمان واقعی سیستم. کتابخانه استاندارد تقویم و تاریخ ندارد؛ برای آن از کریت‌هایی مثل chrono یا time استفاده می‌شود.",
    blocks: [
      { type: "h3", text: "اندازه‌گیری با Instant" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;
use std::time::{Duration, Instant};

fn main() {
    let start = Instant::now();

    // شبیه‌سازی کاری سنگین
    let sum: u64 = (1..=1_000_000).sum();
    thread::sleep(Duration::from_millis(50));

    let elapsed = start.elapsed();
    println!("جمع: {sum}");
    println!("زمان سپری‌شده: {elapsed:?}");
    println!("به میلی‌ثانیه: {}", elapsed.as_millis());
}`,
      },
      { type: "h3", text: "Duration — بازه زمانی" },
      {
        type: "code",
        lang: "rust",
        title: "جمع و تبدیل بازه‌ها",
        text: `use std::time::Duration;

fn main() {
    let d = Duration::from_secs(125);
    println!("دقیقه: {:.2}", d.as_secs_f64() / 60.0);
    println!("میلی‌ثانیه: {}", d.as_millis());

    let combined = Duration::from_millis(500) + Duration::from_millis(500);
    assert_eq!(combined, Duration::from_secs(1));
    println!("{combined:?}");
}`,
      },
      { type: "h3", text: "SystemTime — ساعت واقعی" },
      {
        type: "code",
        lang: "rust",
        title: "زمان از epoch",
        text: `use std::time::{SystemTime, UNIX_EPOCH};

fn main() {
    match SystemTime::now().duration_since(UNIX_EPOCH) {
        Ok(t) => println!("ثانیه از ۱۹۷۰: {}", t.as_secs()),
        Err(e) => println!("ساعت سیستم عقب‌تر از epoch است: {e}"),
    }

    println!("زمان فعلی برای دیباگ: {:?}", SystemTime::now());
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "قاعده سرانگشتی: برای سنجش عملکرد همیشه Instant، برای timestamp و ذخیره زمان واقعی SystemTime و برای sleep و timeout فقط Duration.",
      },
    ],
    mainTypes: [
      { name: "Duration", desc: "بازه زمانی با ثانیه و نانوثانیه" },
      { name: "Instant", desc: "نقطه زمانی مونوتون برای اندازه‌گیری دقیق" },
      { name: "SystemTime", desc: "زمان واقعی سیستم که ممکن است عقب و جلو برود" },
    ],
  },
  {
    slug: "fmt",
    title: "فرمت‌دهی — std::fmt",
    en: "std::fmt",
    category: "فرمت‌دهی و تبدیل",
    intro:
      "ماژول std::fmt موتور پشت println و format است. با پیاده‌سازی trait های Display و Debug می‌توانید هر نوعی را قابل چاپ کنید و با syntax قدرتمند placeholder ها، عرض و تراز و دقت را کنترل کنید.",
    blocks: [
      { type: "h3", text: "Display و Debug برای نوع سفارشی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt;

struct Point {
    x: i32,
    y: i32,
}

// Display برای نمایش کاربرپسند با {}
impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

// Debug برای نمایش برنامه‌نویس‌پسند با {:?}
impl fmt::Debug for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        f.debug_struct("Point")
            .field("x", &self.x)
            .field("y", &self.y)
            .finish()
    }
}

fn main() {
    let p = Point { x: 3, y: 7 };
    println!("Display: {p}");
    println!("Debug: {p:?}");
    println!("Pretty: {p:#?}");
}`,
      },
      { type: "h3", text: "syntax کامل placeholder ها" },
      {
        type: "code",
        lang: "rust",
        title: "عرض و تراز و دقت",
        text: `fn main() {
    let pi = 3.14159;
    let name = "rust";

    // جای‌گذاری ساده، موقعیتی و نام‌دار
    println!("{name}");
    println!("{} و {}", name, pi);
    println!("{v}", v = pi);

    // عرض، تراز و پرکردن
    println!("[{:<8}]", "left");   // چپ‌چین با عرض ۸
    println!("[{:>8}]", "right");  // راست‌چین
    println!("[{:^8}]", "mid");    // وسط‌چین
    println!("{:05}", 42);         // پر با صفر: 00042

    // دقت اعشار
    println!("{:.2}", pi);         // 3.14

    // Debug ساده و چندخطی
    let v = vec![1, 2, 3];
    println!("{v:?} و {v:#?}");
}`,
      },
      { type: "h3", text: "خانواده ماکروها" },
      {
        type: "code",
        lang: "rust",
        title: "format! و write!",
        text: `use std::fmt;
use std::fmt::Write;

struct User {
    name: String,
    level: u32,
}

impl fmt::Display for User {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} (سطح {})", self.name, self.level)
    }
}

fn main() {
    let user = User { name: String::from("سارا"), level: 7 };

    // format!: به‌جای چاپ، String می‌سازد
    let report = format!("کاربر: {user}");
    println!("{report}");

    // write!: در هر مقصدی می‌نویسد؛ اینجا یک String
    let mut buf = String::new();
    write!(buf, "{user} خوش آمدید").unwrap();
    println!("{buf}");
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "اگر فقط نمایش دیباگ می‌خواهید، #[derive(Debug)] روی struct کافی است و نیازی به نوشتن دستی Debug نیست. Display را معمولاً فقط برای نوع‌هایی می‌نویسند که کاربر نهایی می‌بیند.",
      },
    ],
    mainTypes: [
      { name: "fmt::Display", desc: "قالب کاربرپسند برای placeholder {}" },
      { name: "fmt::Debug", desc: "قالب دیباگ برای {:?} و {:#?}" },
      { name: "fmt::Formatter", desc: "کنترل عرض و تراز و دقت هنگام پیاده‌سازی" },
    ],
  },
  {
    slug: "convert",
    title: "تبدیل‌ها — From و Into و TryFrom و AsRef",
    en: "std::convert",
    category: "فرمت‌دهی و تبدیل",
    intro:
      "ماژول std::convert trait های تبدیل بین نوع‌ها را تعریف می‌کند. قاعده طلایی: فقط From را پیاده‌سازی کنید و Into خودبه‌خود رایگان می‌شود. نسخه‌های TryFrom و TryInto برای تبدیل‌هایی هستند که ممکن است شکست بخورند.",
    blocks: [
      { type: "h3", text: "From و Into — تبدیل مطمئن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // From: تبدیل صریح
    let s = String::from("hello");
    let n = i64::from(42i32);

    // Into: معکوس From — هر جا From هست، Into رایگان است
    let s2: String = "world".into();
    let n2: i64 = 7i32.into();

    println!("{s} {n} {s2} {n2}");

    // پیاده‌سازی سفارشی From
    struct Meters(u32);
    struct Kilometers(u32);

    impl From<Meters> for Kilometers {
        fn from(m: Meters) -> Self {
            Kilometers(m.0 / 1000)
        }
    }

    let m = Meters(3500);
    let km: Kilometers = m.into();
    println!("{} کیلومتر", km.0);
}`,
      },
      { type: "h3", text: "TryFrom و TryInto — تبدیل شکست‌پذیر" },
      {
        type: "code",
        lang: "rust",
        title: "اعتبارسنجی هنگام تبدیل",
        text: `#[derive(Debug)]
struct Port(u16);

impl TryFrom<u32> for Port {
    type Error = String;

    fn try_from(v: u32) -> Result<Self, Self::Error> {
        if v <= u16::MAX as u32 {
            Ok(Port(v as u16))
        } else {
            Err(format!("پورت نامعتبر: {v}"))
        }
    }
}

fn main() {
    match Port::try_from(99999) {
        Ok(p) => println!("{p:?}"),
        Err(e) => println!("خطا: {e}"),
    }

    let ok: Result<Port, _> = 80u32.try_into();
    println!("{ok:?}");
}`,
      },
      { type: "h3", text: "AsRef و AsMut — پذیرش چند نوع" },
      {
        type: "code",
        lang: "rust",
        title: "امضای انعطاف‌پذیر توابع",
        text: `fn print_first(text: impl AsRef<str>) {
    let s = text.as_ref();
    println!("اولین کاراکتر: {}", s.chars().next().unwrap_or('-'));
}

fn double_in_place(nums: &mut [i32]) {
    for n in nums.iter_mut() {
        *n *= 2;
    }
}

fn main() {
    // هم &str و هم String به‌عنوان آرگومان پذیرفته می‌شوند
    print_first("literal");
    print_first(String::from("owned"));

    let mut v = vec![1, 2, 3];
    double_in_place(&mut v); // &mut Vec<i32> به &mut [i32] تبدیل می‌شود
    println!("{v:?}");
}`,
      },
    ],
    mainTypes: [
      { name: "From<T>", desc: "تبدیل مطمئن از T؛ پایه همه تبدیل‌ها" },
      { name: "Into<T>", desc: "معکوس From که خودکار در دسترس است" },
      { name: "TryFrom<T>", desc: "تبدیل شکست‌پذیر با Result" },
      { name: "AsRef<T>", desc: "قرض‌گرفتن ارجاع برای امضای انعطاف‌پذیر" },
      { name: "AsMut<T>", desc: "قرض‌گرفتن ارجاع تغییرپذیر" },
    ],
  },
  {
    slug: "cmp",
    title: "مقایسه — PartialEq و Ord و Hash",
    en: "std::cmp",
    category: "فرمت‌دهی و تبدیل",
    intro:
      "ماژول std::cmp trait های مقایسه را تعریف می‌کند: PartialEq و Eq برای برابری، PartialOrd و Ord برای ترتیب و Hash برای کلیدسازی در HashMap. بیشتر این‌ها را با derive می‌گیرید ولی فاصله Partial و Total را باید بفهمید.",
    blocks: [
      { type: "h3", text: "derive کردن همه با هم" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashSet;

#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Hash)]
struct Task {
    priority: u8,
    name: String,
}

fn main() {
    let a = Task { priority: 1, name: String::from("بکاپ") };
    let b = Task { priority: 2, name: String::from("دیپلوی") };

    // مقایسه فیلد به فیلد به ترتیب تعریف فیلدها
    println!("برابرند؟ {}", a == b);
    println!("ترتیب: {:?}", a.cmp(&b));
    if a < b {
        println!("a قبل از b می‌آید");
    }

    // مرتب‌سازی با Ord
    let mut tasks = vec![b, a.clone()];
    tasks.sort();
    println!("{tasks:#?}");

    // HashSet کار می‌کند چون Hash و Eq داریم
    let mut set = HashSet::new();
    set.insert(a.clone());
    set.insert(a.clone());
    println!("تعداد یکتا: {}", set.len());
}`,
      },
      { type: "h3", text: "چرا Partial جدا از Total است؟" },
      {
        type: "p",
        text: "اعداد اعشاری f64 مقدار NaN دارند که با هیچ عددی برابر نیست و با خودش هم قابل مقایسه نیست. به همین دلیل f64 فقط PartialOrd دارد نه Ord. برای اعداد صحیح و اکثر نوع‌ها ترتیب کامل (Total) برقرار است.",
      },
      {
        type: "code",
        lang: "rust",
        title: "مقایسه اعشاری با partial_cmp",
        text: `use std::cmp::Ordering;

fn main() {
    let x = 1.5f64;
    let y = 2.5f64;

    // f64 متد cmp ندارد؛ از partial_cmp استفاده می‌کنیم
    match x.partial_cmp(&y) {
        Some(Ordering::Less) => println!("x کوچک‌تر است"),
        Some(Ordering::Greater) => println!("x بزرگ‌تر است"),
        Some(Ordering::Equal) => println!("برابرند"),
        None => println!("مقایسه با NaN ممکن نیست"),
    }

    println!("بیشینه: {}", x.max(y));
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "قاعده مهم: برای کار کردن کلید در HashMap یا عضو HashSet، به Hash و Eq با هم نیاز دارید. اگر Eq را derive کنید ولی Hash سفارشی ناسازگار بنویسید، رفتار کالکشن‌ها غیرقابل پیش‌بینی می‌شود.",
      },
    ],
    mainTypes: [
      { name: "PartialEq / Eq", desc: "برابری معمولی و برابری کامل" },
      { name: "PartialOrd / Ord", desc: "ترتیب اعشاری و ترتیب کامل برای sort" },
      { name: "Hash", desc: "کلیدساختنی برای HashMap و HashSet" },
      { name: "Ordering", desc: "نتیجه سه‌حالته مقایسه: Less و Equal و Greater" },
    ],
  },
  {
    slug: "ops",
    title: "عملگرها — std::ops",
    en: "std::ops",
    category: "حافظه و اشاره‌گرها",
    intro:
      "ماژول std::ops trait های عملگرها را تعریف می‌کند: Add برای جمع، Not برای منفی، Index و IndexMut برای ایندکس‌گذاری و Deref برای تبدیل خودکار ارجاع. با پیاده‌سازی آن‌ها، نوع‌های خودتان مثل نوع‌های بومی رفتار می‌کنند.",
    blocks: [
      { type: "h3", text: "Add و Not — عملگرهای حسابی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::ops::{Add, Not};

#[derive(Debug, Clone, Copy, PartialEq)]
struct Vec2 {
    x: f64,
    y: f64,
}

impl Add for Vec2 {
    type Output = Vec2;

    fn add(self, rhs: Vec2) -> Vec2 {
        Vec2 { x: self.x + rhs.x, y: self.y + rhs.y }
    }
}

// ! به‌عنوان منفی‌کردن بردار
impl Not for Vec2 {
    type Output = Vec2;

    fn not(self) -> Vec2 {
        Vec2 { x: -self.x, y: -self.y }
    }
}

fn main() {
    let a = Vec2 { x: 1.0, y: 2.0 };
    let b = Vec2 { x: 3.0, y: 4.0 };

    println!("{:?}", a + b);
    println!("{:?}", !a);
}`,
      },
      { type: "h3", text: "Index و IndexMut — ایندکس‌گذاری" },
      {
        type: "code",
        lang: "rust",
        title: "ساختار قابل ایندکس‌گذاری",
        text: `use std::ops::{Index, IndexMut};

struct Grid {
    cells: [i32; 9],
}

impl Index<usize> for Grid {
    type Output = i32;

    fn index(&self, i: usize) -> &i32 {
        &self.cells[i]
    }
}

impl IndexMut<usize> for Grid {
    fn index_mut(&mut self, i: usize) -> &mut i32 {
        &mut self.cells[i]
    }
}

fn main() {
    let mut g = Grid { cells: [0; 9] };

    g[4] = 42;           // با IndexMut
    println!("{}", g[4]); // با Index
}`,
      },
      { type: "h3", text: "Deref — پایه تبدیل خودکار ارجاع" },
      {
        type: "p",
        text: "Deref باعث می‌شود اشاره‌گر هوشمند مثل نوع هدفش رفتار کند. مثلاً String با Deref به &str تبدیل می‌شود و Box<T> به T. به این مکانیزم می‌گویند Deref Coercion و توابعی که &str می‌گیرند با &String هم کار می‌کنند.",
      },
      {
        type: "code",
        lang: "rust",
        title: "پیاده‌سازی Deref",
        text: `use std::ops::{Deref, DerefMut};

struct SmartBox {
    value: i32,
}

impl Deref for SmartBox {
    type Target = i32;

    fn deref(&self) -> &i32 {
        &self.value
    }
}

impl DerefMut for SmartBox {
    fn deref_mut(&mut self) -> &mut i32 {
        &mut self.value
    }
}

fn main() {
    let mut b = SmartBox { value: 10 };

    // مثل i32 واقعی استفاده می‌شود؛ به‌خاطر Deref
    println!("{}", *b + 5);
    *b = 20;
    println!("{}", *b);
}`,
      },
    ],
    mainTypes: [
      { name: "Add / Sub / Mul", desc: "عملگرهای حسابی برای نوع‌های سفارشی" },
      { name: "Index / IndexMut", desc: "پشتیبانی از syntax ایندکس‌گذاری" },
      { name: "Deref / DerefMut", desc: "تبدیل خودکار ارجاع و رفتار اشاره‌گر هوشمند" },
      { name: "Not / Neg", desc: "عملگرهای منطقی و منفی‌سازی" },
    ],
  },
  {
    slug: "mem",
    title: "حافظه — std::mem",
    en: "std::mem",
    category: "حافظه و اشاره‌گرها",
    intro:
      "ماژول std::mem ابزارهای سطح پایین حافظه را می‌دهد: اندازه و تراز نوع‌ها، جابه‌جایی مقادیر بدون متغیر موقت، تحویل گرفتن مقدار با take و replace و کنترل دستی نابودسازی با forget و ManuallyDrop.",
    blocks: [
      { type: "h3", text: "اندازه و تراز نوع‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::mem::{align_of, size_of};

fn main() {
    println!("i32: {} بایت", size_of::<i32>());
    println!("f64: {} بایت", size_of::<f64>());
    println!("char: {} بایت (همیشه ۴)", size_of::<char>());
    println!("String: {} بایت (فقط سه عدد؛ متن در heap)", size_of::<String>());
    println!("Vec<i32>: {} بایت", size_of::<Vec<i32>>());
    println!("Option<i32>: {} بایت", size_of::<Option<i32>>());
    println!("تراز u64: {} بایت", align_of::<u64>());
}`,
      },
      { type: "h3", text: "swap و take و replace" },
      {
        type: "code",
        lang: "rust",
        title: "جابه‌جایی و تحویل مقدار",
        text: `use std::mem;

fn main() {
    // swap: جابه‌جایی بدون متغیر موقت
    let mut a = 1;
    let mut b = 2;
    mem::swap(&mut a, &mut b);
    println!("{a} {b}");

    // take: مقدار قبلی را می‌دهد و جایگزین با Default می‌گذارد
    let mut s = String::from("قدیمی");
    let old = mem::take(&mut s);
    println!("قبلی: {old} — جدید: {s:?}");

    // replace: جایگزینی با مقدار دلخواه و تحویل قبلی
    let old2 = mem::replace(&mut s, String::from("جدید"));
    println!("{old2} — {s}");
}`,
      },
      { type: "h3", text: "forget و هشدار نشت حافظه" },
      {
        type: "code",
        lang: "rust",
        title: "کنترل دستی نابودسازی",
        text: `use std::mem;
use std::mem::ManuallyDrop;

fn main() {
    // mem::forget مقدار را بدون اجرای drop رها می‌کند
    // نتیجه: نشت حافظه؛ متن رشته هرگز آزاد نمی‌شود
    let payload = String::from("این متن لو می‌رود");
    mem::forget(payload);
    println!("برنامه بدون خطا ادامه می‌دهد؛ حافظه همان‌جا ماند");

    // اگر عمداً می‌خواهید drop نشود ولی حافظه کنترل‌شده بماند:
    let guarded = ManuallyDrop::new(String::from("کنترل‌شده"));
    println!("{}", guarded.len());
    // آزادسازی دستی ManuallyDrop نیازمند بلوک unsafe است
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "mem::forget را فقط برای مکانیزم‌های خاصی مثل مدیریت منابع خارجی استفاده کنید؛ مثلاً وقتی مالکیت به FFI داده شده و drop دوگانه نباید رخ دهد. در کد معمولی هرگز لازم نیست.",
      },
    ],
    mainTypes: [
      { name: "size_of / align_of", desc: "اندازه و تراز یک نوع در بایت" },
      { name: "mem::swap", desc: "جابه‌جایی دو مقدار بدون کپی موقت" },
      { name: "mem::take / replace", desc: "تحویل گرفتن مقدار و گذاشتن جایگزین" },
      { name: "ManuallyDrop<T>", desc: "نوعی که drop خودکار ندارد؛ برای کنترل دستی" },
    ],
  },
];
