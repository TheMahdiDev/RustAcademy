import type { Lesson } from "@/data/types";

/** مرحله ۳ب — ادامه هسته راست: match، if let، وکتور، رشته، HashMap و لایف‌تایم‌ها */
export const lessonsStage3b: Lesson[] = [
  {
    slug: "pattern-matching",
    title: "match و الگوها",
    en: "Pattern Matching with match",
    stage: 3,
    minutes: 22,
    summary:
      "match قدرتمندترین ابزار کنترل جریان راست است: نه فقط برابری، بلکه تطبیق شکل داده؛ با exhaustiveness اجباری و انواع الگوها، کامپایلر هیچ حالتی را از قلم نمی‌گذارد.",
    blocks: [
      {
        type: "p",
        text: "match در راست خیلی بیشتر از switch در زبان‌های دیگر است: مقدار را با «الگوها» تطبیق می‌دهد — الگو می‌تواند یک مقدار ثابت، یک بازه، ترکیبی از چند مقدار یا حتی شکل کامل یک struct یا enum باشد. نتیجه هر شاخه می‌تواند مستقیماً به یک متغیر assign شود چون match هم expression است.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn describe(n: i32) -> &'static str {
    match n {
        0 => "صفر",
        1 | 2 | 3 => "کوچک", // چند مقدار با |
        4..=9 => "متوسط",     // بازه بسته
        _ => "بقیه",          // wildcard — همه حالت‌های باقی‌مانده
    }
}

fn main() {
    for n in [0, 2, 7, 42] {
        println!("{n}: {}", describe(n));
    }
}`,
      },
      { type: "h3", text: "Exhaustiveness — پوشش اجباری همه حالت‌ها" },
      {
        type: "p",
        text: "بزرگ‌ترین تفاوت match با switch این است که کامپایلر همه حالت‌های ممکن را می‌شمارد و اگر یکی جا بیفتد، کد اصلاً کامپایل نمی‌شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — دو variant جا مانده",
        text: `enum Direction {
    North,
    South,
    East,
    West,
}

fn is_vertical(d: Direction) -> bool {
    match d {
        Direction::North => true,
        Direction::South => true,
        // East و West جا مانده‌اند
    }
}

fn main() {
    println!("{}", is_vertical(Direction::North));
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0004]: non-exhaustive patterns
  --> src/main.rs:11:11
   |
11 |     match d {
   |           ^ patterns East and West not covered`,
      },
      {
        type: "p",
        text: "این قابلیت در دنیای واقعی طلاست: فردا اگر variant جدیدی به enum اضافه کنید، کامپایلر دقیقاً نشان می‌دهد کدام match ها باید به‌روز شوند. اگر واقعاً نمی‌خواهید همه حالت‌ها را بنویسید، باید صریحاً با wildcard _ بگویید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده — ترکیب variant ها با |",
        text: `enum Direction {
    North,
    South,
    East,
    West,
}

fn is_vertical(d: Direction) -> bool {
    match d {
        Direction::North | Direction::South => true,
        Direction::East | Direction::West => false,
    }
}

fn main() {
    println!("{}", is_vertical(Direction::East)); // false
}`,
      },
      { type: "h3", text: "گونه‌های الگو" },
      {
        type: "list",
        items: [
          "literal — تطبیق با مقدار ثابت مثل 0 یا یک کاراکتر مشخص.",
          "variable — هر مقداری را به یک نام می‌چسباند و همیشه match می‌شود.",
          "wildcard _ — هر چیزی را می‌پذیرد اما به هیچ متغیری وصل نمی‌کند؛ مناسب حالت‌هایی که اهمیت ندارند.",
          "range — بازه‌هایی مثل 4..=9 روی اعداد و کاراکترها.",
          "binding @ — مقدار را هم از نظر الگو چک می‌کند هم به متغیر می‌دهد.",
          "struct و tuple و enum — باز کردن فیلدها به‌صورت nested.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "الگوی @ — هم شرط، هم متغیر",
        text: `fn ticket_price(age: u8) -> u32 {
    match age {
        0..=5 => 0,
        // n هم مقدار سن را می‌گیرد هم بازه ۶ تا ۱۷ چک می‌شود
        n @ 6..=17 => 5_000 + n as u32 * 500,
        _ => 25_000,
    }
}

fn main() {
    for age in [3, 10, 30] {
        println!("{age} ساله: {} تومان", ticket_price(age));
    }
}`,
      },
      { type: "h3", text: "match با enum های داده‌دار" },
      {
        type: "p",
        text: "قدرت واقعی match با enum های پیچیده دیده می‌شود: می‌توانید فیلدهای داخل variant را با الگوهای nested باز کنید و حتی شرط‌های اضافه (match guard) بگذارید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(u8, u8, u8),
}

fn process(msg: Message) -> String {
    match msg {
        Message::Quit => "خروج".to_string(),
        Message::Move { x: 0, y: 0 } => "همان‌جا ماند".to_string(), // الگوی nested
        Message::Move { x, y } => format!("حرکت به ({x}, {y})"),
        Message::Write(text) if text.len() > 10 => format!("متن طولانی: {text}"), // guard
        Message::Write(text) => format!("نوشتن: {text}"),
        Message::ChangeColor(r, g, b) => format!("رنگ ({r}, {g}, {b})"),
    }
}

fn main() {
    println!("{}", process(Message::Quit));
    println!("{}", process(Message::Move { x: 0, y: 0 }));
    println!("{}", process(Message::Move { x: 3, y: 5 }));
    println!("{}", process(Message::Write(String::from("سلام"))));
    println!("{}", process(Message::ChangeColor(200, 100, 50)));
}`,
      },
      { type: "h3", text: "match به‌عنوان expression" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let n = 5;
    let text = match n {
        0 => "صفر",
        1..=9 => "تک‌رقمی",
        _ => "چندرقمی",
    };
    println!("{text}"); // تک‌رقمی
}`,
      },
      {
        type: "p",
        text: "همه شاخه‌ها باید هم‌نوع باشند — دقیقاً همان قانون if. به‌علاوه دقت کنید guard ها (شرط if داخل شاخه) در exhaustive بودن حساب نمی‌شوند؛ کامپایلر فقط الگوها را می‌شمارد، پس بعد از یک شاخه guard دار معمولاً یک شاخه بدون guard لازم است.",
      },
      {
        type: "note",
        tone: "tip",
        text: "اگر کامپایلر گفت الگویی unreachable است یعنی شاخه‌ای نوشته‌اید که هیچ‌وقت نمی‌رسد — معمولاً به این دلیل که قبلش یک الگوی کلی‌تر (مثل متغیر یا _) همه‌چیز را گرفته. ترتیب شاخه‌ها در match از بالا به پایین است.",
      },
    ],
    keyPoints: [
      "match الگو را با شکل داده تطبیق می‌دهد نه فقط با برابری",
      "exhaustiveness اجباری است؛ افزودن variant جدید همه match های ناقص را نشان می‌دهد",
      "با | چند الگو و با ..= بازه بسازید",
      "الگوی @ هم شرط را چک می‌کند هم مقدار را به متغیر می‌دهد",
      "match guard یعنی شرط if داخل شاخه؛ در exhaustiveness حساب نمی‌شود",
      "match یک expression است و همه شاخه‌هایش باید هم‌نوع باشند",
    ],
    tags: ["match", "الگوها", "control-flow"],
  },
  {
    slug: "if-let",
    title: "if let، while let و let else",
    en: "if let, while let, and let else",
    stage: 3,
    minutes: 14,
    summary:
      "وقتی فقط یکی از حالت‌های match برایتان مهم است، if let و while let و let else همان کار را با کد کوتاه‌تر و خواناتر انجام می‌دهند.",
    blocks: [
      {
        type: "p",
        text: "match برای پوشش همه حالت‌ها عالی است، اما گاهی فقط یکی از حالت‌ها برای شما اهمیت دارد و بقیه فقط برای کامل بودن نوشته می‌شوند. راست برای این سناریوها فرم‌های خلاصه‌تر دارد: if let، while let و let else. این‌ها شیرینی نحوی (syntactic sugar) روی match هستند و الگوهای کامل را هم می‌پذیرند.",
      },
      { type: "h3", text: "if let — مدیریت یک حالت خاص" },
      {
        type: "code",
        lang: "rust",
        title: "match کامل در برابر if let",
        text: `fn main() {
    let maybe: Option<i32> = Some(7);

    // با match کامل:
    match maybe {
        Some(n) => println!("مقدار: {n}"),
        None => {} // این شاخه فقط برای کامل بودن نوشته شده
    }

    // با if let — همان معنا با کد کمتر:
    if let Some(n) = maybe {
        println!("مقدار: {n}");
    }
}`,
      },
      {
        type: "p",
        text: "دقت کنید که الگوی Some(n) دقیقاً مثل match است؛ فقط حالت‌های باقی‌مانده به‌جای شاخه‌های اضافه به else سپرده می‌شوند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "if let با else",
        text: `fn main() {
    let scores = vec![18, 20, 14];
    let third = scores.get(2); // Option<&i32>

    if let Some(&score) = third {
        println!("سومین نمره: {score}");
    } else {
        println!("سومین نمره وجود ندارد");
    }
}`,
      },
      { type: "h3", text: "while let — حلقه تا وقتی الگو match می‌شود" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // مثل پشته رفتار می‌کنیم: تا خالی نشده pop کن
    let mut stack = vec![1, 2, 3, 4];

    while let Some(top) = stack.pop() {
        println!("pop شد: {top}");
    }
    println!("باقی‌مانده: {:?}", stack); // []
}`,
      },
      {
        type: "p",
        text: "متد pop وقتی وکتور خالی شود None برمی‌گرداند؛ پس حلقه while let دقیقاً تا لحظه خالی شدن ادامه پیدا می‌کند. نوشتن همین حلقه با match درون while هم ممکن است اما پر از تکرار است.",
      },
      { type: "h3", text: "let else — یا مقدار، یا خروج" },
      {
        type: "p",
        text: "از Rust 1.65 الگوی let else اضافه شد که برای مسیر خطای زودهنگام طراحی شده: اگر الگو match شود مقدار به متغیر وصل می‌شود و اجرا ادامه پیدا می‌کند؛ وگرنه بلوک else اجرا می‌شود که باید جریان را قطع کند — با return، break، continue یا panic!",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn parse_count(input: &str) -> u32 {
    // اگر parse موفق شد، count از Ok بیرون آمده و ادامه می‌دهیم
    let Ok(count) = input.trim().parse::<u32>() else {
        eprintln!("ورودی نامعتبر: {input}");
        return 0; // else باید جریان را قطع کند
    };
    count // از اینجا به بعد count در دسترس است — بدون nesting اضافه
}

fn main() {
    println!("{}", parse_count("42"));  // 42
    println!("{}", parse_count("abc")); // 0 و یک پیام خطا در stderr
}`,
      },
      {
        type: "p",
        text: "مزیت let else نسبت به if let این است که «مسیر موفق» بدون تورفتگی اضافه ادامه پیدا می‌کند؛ در توابعی که چند اعتبارسنجی پشت سر هم دارند، این یعنی کد خطی و خوانا به‌جای هرم nesting.",
      },
      { type: "h3", text: "ترکیب با الگوهای پیچیده" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let input = "3.14";

    if let Ok(value) = input.parse::<f64>() {
        println!("عدد: {value}");
    }

    // الگوهای پیچیده هم مثل match کار می‌کنند:
    let pairs = vec![(1, "الف"), (2, "ب")];
    if let Some(&(id, label)) = pairs.get(0) {
        println!("{id} → {label}");
    }
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "قاعده سرانگشتی: دو شاخه یا کمتر؟ if let. سه شاخه یا بیشتر یا نیاز به مقدار خروجی؟ match. مسیر خطای زودهنگام در تابع؟ let else. اگر می‌بینید match ای همه شاخه‌هایش خالی یا تکراری است، وقت خلاصه کردن است.",
      },
    ],
    keyPoints: [
      "if let برای مدیریت یک الگوی خاص بدون شلوغی match",
      "else اختیاری است و نقش همه حالت‌های باقی‌مانده را بازی می‌کند",
      "while let تا زمانی که الگو match شود حلقه می‌زند؛ کلاسیک‌ترین مثال pop کردن پشته",
      "let else (از Rust 1.65) برای مسیر خطای زودهنگام است و else باید با return یا مشابه آن جریان را قطع کند",
      "این‌ها شیرینی نحوی روی match هستند و الگوهای کامل می‌پذیرند",
    ],
    tags: ["if-let", "while-let", "let-else"],
  },
  {
    slug: "vectors",
    title: "وکتور: Vec<T>",
    en: "Vectors: Vec<T>",
    stage: 3,
    minutes: 20,
    summary:
      "Vec<T> پرکاربردترین مجموعه راست است: آرایه پویا روی heap با push و pop، دو راه خواندن امن و ناامن، پیمایش با iterator ها و الگوی پارامتر &[T] برای توابع.",
    blocks: [
      {
        type: "p",
        text: "Vec<T> آرایه پویا است: همه عناصر هم‌نوع و پشت سر هم در حافظه heap. چون طولش در زمان کامپایل مشخص نیست، داده در heap ذخیره می‌شود و خود وکتور فقط یک رکورد کوچک شامل آدرس، طول و ظرفیت در stack نگه می‌دارد. اگر یک مجموعه عمومی می‌خواهید، جواب تقریباً همیشه Vec است.",
      },
      { type: "h3", text: "ساخت و افزودن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // روش اول: خالی شروع کنید و push کنید
    let mut v: Vec<i32> = Vec::new();
    v.push(5);
    v.push(6);
    v.push(7);

    // روش دوم: ماکرو vec! با مقادیر اولیه
    let w = vec![1, 2, 3];

    // میان‌بر: n نسخه از یک مقدار
    let zeros = vec![0; 10]; // ده صفر

    println!("v = {v:?}");
    println!("w = {w:?}");
    println!("zeros = {zeros:?}");

    // pop آخرین عنصر را حذف و با مالکیت کامل برمی‌گرداند
    let last = v.pop();
    println!("pop شد: {last:?}"); // Some(7)
    println!("v = {v:?}");        // [5, 6]
}`,
      },
      { type: "h3", text: "خواندن عناصر: [] در برابر get" },
      {
        type: "p",
        text: "دو راه برای خواندن عنصر دارید و انتخاب بینشان یک تصمیم طراحی است: اندیس‌گذاری مستقیم سریع است اما خارج‌شدن از محدوده یعنی panic؛ متد get به‌جایش Option برمی‌گرداند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let v = vec![10, 20, 30];

    // [] — سریع؛ اما اندیس نامعتبر یعنی panic در runtime
    let second = &v[1];
    println!("دومی: {second}");

    // get — همیشه Option<&T>؛ هرگز panic نمی‌گیرد
    match v.get(10) {
        Some(x) => println!("پیدا شد: {x}"),
        None => println!("اندیس ۱۰ وجود ندارد"),
    }

    // این خط کامپایل می‌شود اما در runtime پنیک می‌گیرد:
    // let out = &v[10];
    // thread 'main' panicked at: index out of bounds: the len is 3 but the index is 10
}`,
      },
      { type: "h3", text: "پیمایش" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let v = vec![100, 32, 57];

    // فقط خواندن — با قرض
    for x in &v {
        print!("{x} ");
    }
    println!();

    // تغییر عناصر هنگام پیمایش — با قرض تغییرپذیر
    let mut v2 = vec![100, 32, 57];
    for x in &mut v2 {
        *x += 50; // ارجاع باید deref شود تا به مقدار برسیم
    }
    println!("{v2:?}"); // [150, 82, 107]

    // با ایندکس و مقدار به‌طور هم‌زمان
    for (i, x) in v.iter().enumerate() {
        println!("v[{i}] = {x}");
    }
}`,
      },
      {
        type: "p",
        text: "دقت کنید در حلقه اول از &v استفاده کردیم نه v: اگر خود وکتور را بدهید، مالکیتش به حلقه منتقل می‌شود و بعد از حلقه قابل استفاده نیست. با &v فقط قرض می‌گیرید و وکتور سر جایش می‌ماند.",
      },
      { type: "h3", text: "وکتور در توابع" },
      {
        type: "p",
        text: "برای پارامتر توابع، به‌جای &Vec<T> نوع اسلایس &[T] را بگیرید؛ هم وکتور هم آرایه به‌طور خودکار به آن تبدیل می‌شوند و تابع شما برای همه انواع مجموعه‌ای کار می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn average(nums: &[i32]) -> f64 {
    if nums.is_empty() {
        return 0.0;
    }
    let sum: i64 = nums.iter().sum();
    sum as f64 / nums.len() as f64
}

fn main() {
    let v = vec![3, 5, 7, 9];
    println!("{:.2}", average(&v)); // &Vec<i32> خودکار به &[i32] تبدیل می‌شود

    let arr = [3, 5, 7, 9];
    println!("{:.2}", average(&arr)); // آرایه هم مستقیم کار می‌کند
}`,
      },
      { type: "h3", text: "Vec<String> و انواع پیچیده" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn longest_name(names: &[String]) -> Option<&String> {
    let mut best: Option<&String> = None;
    for name in names {
        let keep_current = match best {
            Some(b) => b.len() >= name.len(),
            None => false,
        };
        if !keep_current {
            best = Some(name);
        }
    }
    best
}

fn main() {
    let names = vec![
        String::from("سارا"),
        String::from("علی"),
        String::from("محمدامین"),
    ];
    match longest_name(&names) {
        Some(best) => println!("بلندترین: {best}"),
        None => println!("لیست خالی بود"),
    }
}`,
      },
      { type: "h3", text: "ذخیره انواع مختلف در یک وکتور" },
      {
        type: "p",
        text: "وکتور عناصر هم‌نوع می‌گیرد؛ اگر انواع مختلف لازم دارید، خودتان یک enum بسازید تا همه حالت‌ها زیر یک نوع مشترک بیایند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum Cell {
    Int(i32),
    Text(String),
}

fn main() {
    let row = vec![
        Cell::Int(3),
        Cell::Text(String::from("rust")),
        Cell::Int(7),
    ];

    for cell in &row {
        match cell {
            Cell::Int(n) => println!("عدد: {n}"),
            Cell::Text(s) => println!("متن: {s}"),
        }
    }
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "وکتور مالک عناصرش است: وقتی وکتور drop شود همه عناصر هم drop می‌شوند. متد pop عنصر را با مالکیت کامل بیرون می‌دهد (به همین دلیل Option<T> برمی‌گرداند نه &T)؛ و اگر عنصری را با clone یا move از وکتور بگیرید، وکتور آن عنصر را از دست می‌دهد.",
      },
    ],
    keyPoints: [
      "Vec<T> آرایه پویا روی heap است؛ عناصر هم‌نوع و پشت سر هم",
      "push و pop در انتها کار می‌کنند؛ pop مالکیت عنصر را به‌صورت Option<T> می‌دهد",
      "اندیس [] در خارج از محدوده پنیک می‌گیرد؛ get به‌جایش Option می‌دهد",
      "پیمایش با &v برای خواندن و &mut v برای تغییر",
      "پارامتر توابع را &[T] بگیرید نه &Vec<T> تا وکتور و آرایه هر دو پذیرفته شوند",
      "انواع مختلف را با enum داخل یک Vec نگه دارید",
    ],
    tags: ["vectors", "collections", "vec"],
  },
  {
    slug: "strings",
    title: "رشته‌ها: String و &str",
    en: "Strings: String vs &str",
    stage: 3,
    minutes: 25,
    summary:
      "راست دو نوع رشته دارد: String مالکِ قابل رشد و &str قرض‌گیرنده سبک؛ با پشتیبانی کامل UTF-8 که indexing با عدد را ممنوع می‌کند و به‌جایش bytes و chars و برش‌های بایتی می‌دهد.",
    blocks: [
      {
        type: "p",
        text: "رشته‌ها در راست از دو جهت با زبان‌های دیگر تفاوت دارند: اول این که دو نوع رشته داریم (مالک و قرض‌گیرنده) و دوم این که رشته‌ها همیشه UTF-8 معتبرند. این دو تصمیم، هم مدل مالکیت را به دنیای رشته‌ها می‌آورند و هم کار با متن چندزبانه (مثل فارسی) را از نظر بایت دقیق می‌کنند.",
      },
      { type: "h3", text: "String در برابر &str" },
      {
        type: "list",
        items: [
          "String: مالک داده، روی heap، قابل رشد و تغییر — عملاً پوششی روی Vec<u8> با تضمین UTF-8.",
          "&str: ارجاع سبک به دنباله‌ای از بایت‌های UTF-8؛ می‌تواند به literal اشاره کند یا به کل یا بخشی از یک String.",
          "قانون کلی API ها: پارامتر را &str بگیرید؛ String فقط وقتی لازم است که قرار است خودتان مالک شوید یا متن را تغییر دهید.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn greet(name: &str) {
    println!("سلام {name}!");
}

fn main() {
    greet("دنیا"); // رشته literal از نوع &'static str

    let owned = String::from("سارا");
    greet(&owned); // &String خودکار به &str تبدیل می‌شود

    // هر حرف فارسی ۲ بایت است؛ پس «سا» بایت‌های ۰ تا ۴ است
    let slice = &owned[0..4];
    greet(slice);
}`,
      },
      { type: "h3", text: "ساختن و تغییر String" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut s = String::new();
    s.push_str("سلام");
    s.push(' '); // یک کاراکتر
    s.push_str("دنیا");
    println!("{s}"); // سلام دنیا

    // عملگر + : مالکِ سمت چپ را می‌گیرد (move) و راست فقط قرض است
    let a = String::from("سلام ");
    let b = String::from("دنیا");
    let c = a + &b; // a منتقل شد؛ برای b فقط &b لازم است
    println!("{c}");
    // println!("{a}"); // خطا: a move شده

    // format! هیچ مالکیتی نمی‌گیرد — بهترین گزینه برای ترکیب چند رشته
    let d = format!("{c} از {b}");
    println!("{d}");
    println!("{c} و {b} هنوز زنده‌اند");
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "در کد واقعی ترکیب رشته‌ها را تقریباً همیشه با format! انجام دهید؛ خواناتر است، مالکیتی نمی‌گیرد و کامپایلر هم فرمت‌دهی را در زمان کامپایل چک می‌کند.",
      },
      { type: "h3", text: "UTF-8 و ممنوعیت indexing" },
      {
        type: "p",
        text: "چرا نمی‌توان بنویسید s[0]؟ چون String پوششی روی Vec<u8> است و اگر اندیس‌گذاری مجاز بود، s[0] باید چه چیزی را برمی‌گرداند: بایت اول؟ نویسه اول؟ در UTF-8 هر نویسه ۱ تا ۴ بایت است، پس «نویسه اول» به جستجوی خطی نیاز دارد نه دسترسی O(1) — و برگرداندن بایت خام هم برای متن یونیکد بی‌معناست. راست کل اندیس‌گذاری را ممنوع کرده و سه دیدگاه صریح می‌دهد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار و دیدگاه‌های صحیح",
        text: `fn main() {
    let s = String::from("hello");
    // let h = s[0]; // خطای کامپایل: String cannot be indexed by integer
    println!("{s}");

    let text = "مثلاً";
    // دیدگاه ۱: بایت‌ها — ۱۰ بایت (هر حرف فارسی ۲ بایت)
    println!("بایت‌ها: {}", text.bytes().count());
    // دیدگاه ۲: نویسه‌های یونیکد — ۵ عدد
    println!("نویسه‌ها: {}", text.chars().count());

    for c in text.chars() {
        print!("{c} ");
    }
    println!();
}`,
      },
      { type: "h3", text: "گرافم‌ها: یک سطح دقیق‌تر" },
      {
        type: "p",
        text: "حتی chars هم گاهی کافی نیست: در «مثلاً» ترکیب «اً» از دو نویسه یونیکد (الف + فتحتان) ساخته شده اما از دید کاربر یک حرف است. این واحد دیداری گرافم نام دارد و در کتابخانه استاندارد نیست؛ با کریت کوچک unicode-segmentation در دسترس است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "Cargo.toml + src/main.rs",
        text: `// Cargo.toml:
// [dependencies]
// unicode-segmentation = "1"

use unicode_segmentation::UnicodeSegmentation;

fn main() {
    let s = "مثلاً";
    println!("بایت: {}", s.bytes().count());          // 10
    println!("نویسه: {}", s.chars().count());          // 5
    println!("گرافم: {}", s.graphemes(true).count());  // 4
}`,
      },
      { type: "h3", text: "برش رشته با اندیس بایت" },
      {
        type: "p",
        text: "برش با اندیس بایت انجام می‌شود و باید دقیقاً روی مرز یک نویسه بیفتد؛ در غیر این صورت در runtime پنیک می‌گیرید. برای متن فارسی یعنی برش‌ها باید مضرب ۲ بایت باشند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let s = "سلام دنیا";
    // هر حرف فارسی ۲ بایت: «سلام» بایت‌های ۰ تا ۸ است و فاصله بایت ۸
    let salam = &s[0..8];
    let donya = &s[9..];
    println!("{salam} — {donya}");

    // برش وسط نویسه یعنی panic در runtime:
    // let broken = &s[0..7];
    // thread 'main' panicked: byte index 7 is not a char boundary
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "قبل از برش با متن غیر ASCII، از متد is_char_boundary(i) مطمئن شوید یا اصلاً با chars کار کنید. اگر واقعاً به اندیس‌گذاری سریع نیاز دارید، اول تصمیم بگیرید واحددتان بایت است یا نویسه — و بعد bytes() یا chars() را صریحاً انتخاب کنید؛ همین صراحت، باگ‌های رشته‌ای را از بین می‌برد.",
      },
    ],
    keyPoints: [
      "String مالک، قابل رشد و روی heap است؛ &str قرض سبک به بایت‌های UTF-8",
      "پارامتر توابع را &str بگیرید تا literal و String و برش همه پذیرفته شوند",
      "عملگر + مالک سمت چپ را می‌گیرد؛ format! هیچ مالکیتی نمی‌گیرد",
      "اندیس‌گذاری با عدد ممنوع است چون UTF-8 با دسترسی O(1) سازگار نیست",
      "سه دیدگاه: bytes برای بایت، chars برای نویسه، graphemes برای واحد دیداری (با کریت کمکی)",
      "برش با اندیس بایت است و باید روی مرز نویسه بیفتد؛ وگرنه panic در runtime",
    ],
    tags: ["strings", "str", "utf-8"],
  },
  {
    slug: "hashmaps",
    title: "HashMap و HashSet",
    en: "HashMap<K, V>",
    stage: 3,
    minutes: 20,
    summary:
      "HashMap نگاشت کلید به مقدار با ownership کامل است؛ با متد entry الگوی به‌روزرسانی را می‌سازیم، از Vec با collect نقشه می‌سازیم و در انتها HashSet را مرور می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "HashMap<K, V> یک جدول درهم‌سازی است که هر کلید K را به یک مقدار V نگاشت می‌کند و مالک کامل کلیدها و مقادیر است. برخلاف بسیاری از زبان‌ها در کتابخانه استاندارد نیست و باید با use بیاورید؛ چون تیم راست ترجیح داده هر ابزاری که هزینه دارد، صریحاً وارد شود.",
      },
      { type: "h3", text: "ساخت و درج" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut scores: HashMap<String, i32> = HashMap::new();

    // insert مالکیت کلید و مقدار را می‌گیرد — هر دو move می‌شوند
    scores.insert(String::from("سارا"), 20);
    scores.insert(String::from("علی"), 18);

    // درج دوباره همان کلید، مقدار قبلی را جایگزین می‌کند
    scores.insert(String::from("سارا"), 21);

    println!("{scores:?}");
}`,
      },
      { type: "h3", text: "خواندن مقادیر" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("سارا"), 20);
    scores.insert(String::from("علی"), 18);

    let name = String::from("سارا");
    // get یک Option<&i32> می‌دهد؛ با copied و unwrap_or به i32 می‌رسیم
    let score = scores.get(&name).copied().unwrap_or(0);
    println!("{name}: {score}"); // 20

    // کلید ناموجود هم panic نمی‌گیرد:
    let missing = String::from("رضا");
    let score = scores.get(&missing).copied().unwrap_or(0);
    println!("{missing}: {score}"); // 0
}`,
      },
      {
        type: "p",
        text: "برخلاف وکتور، HashMap اندیس‌گذاری با [] ندارد؛ تنها راه خواندن، get یا پیمایش است — و این خوب است چون خروجی Option شما را مجبور می‌کند به حالت کلید ناموجود فکر کنید.",
      },
      { type: "h3", text: "متد entry: درج یا به‌روزرسانی" },
      {
        type: "p",
        text: "پرسش همیشگی جدول‌های درهم‌سازی این است: کلید ممکن است از قبل باشد یا نه. متد entry این دو مسیر را یکجا حل می‌کند؛ الگوی معروف شمارش کلمات:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let text = "rust سریع است rust ایمن است rust مدرن است";
    let mut counts: HashMap<&str, i32> = HashMap::new();

    for word in text.split_whitespace() {
        // entry: اگر کلید موجود بود ارجاع به مقدار می‌دهد، نبود با ۰ درج می‌کند
        let count = counts.entry(word).or_insert(0);
        *count += 1;
    }

    println!("{counts:?}");
    // {"rust": 3, "سریع": 1, "است": 3, "ایمن": 1, "مدرن": 1} — ترتیب متفاوت است
}`,
      },
      { type: "h3", text: "پیمایش و مالکیت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("سارا"), 20);
    scores.insert(String::from("علی"), 18);

    // ترتیب پیمایش مشخص نیست — هرگز به آن تکیه نکنید
    for (name, score) in &scores {
        println!("{name} → {score}");
    }

    // remove مالکیت مقدار را بیرون می‌دهد:
    if let Some(score) = scores.remove("علی") {
        println!("نمره علی: {score}");
    }
    println!("باقی‌مانده: {scores:?}");
}`,
      },
      { type: "h3", text: "ساخت HashMap از Vec با collect" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let names = vec![String::from("سارا"), String::from("علی")];
    let ages = vec![29, 31];

    // zip دوتا دوتا جفت می‌کند و collect جفت‌ها را HashMap می‌کند
    let people: HashMap<String, i32> = names
        .into_iter()
        .zip(ages.into_iter())
        .collect();

    println!("{people:?}");
}`,
      },
      {
        type: "p",
        text: "نکته مهم مالکیتی: اینجا از into_iter استفاده کردیم پس نام‌ها و سن‌ها به نقشه منتقل شدند و وکتورهای اولیه دیگر قابل استفاده نیستند. اگر وکتورها را لازم دارید، قبل از collect یک clone بگیرید یا از iter استفاده کنید.",
      },
      { type: "h3", text: "HashSet در یک نگاه" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashSet;

fn main() {
    let mut seen = HashSet::new();
    let votes = [1, 2, 3, 2, 1, 4];

    for id in votes {
        // insert اگر مقدار تازه بود true و اگر تکراری بود false برمی‌گرداند
        if !seen.insert(id) {
            println!("رأی تکراری: {id}");
        }
    }
    println!("شناسه‌های یکتا: {seen:?}"); // ترتیب نامشخص: {1, 2, 3, 4}
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "HashMap پیش‌فرض راست از تابع درهم‌سازی SipHash استفاده می‌کند که در برابر حملات HashDoS مقاوم است اما سریع‌ترین نیست. اگر کلیدهایتان ساده‌اند و حمله بیرونی در کار نیست، کریت‌هایی مثل ahash با تابع سریع‌تر جایگزین مناسبی‌اند.",
      },
    ],
    keyPoints: [
      "HashMap مالک کلید و مقدار است؛ insert هر دو را move می‌کند",
      "get همیشه Option برمی‌گرداند و اندیس‌گذاری با [] وجود ندارد",
      "entry().or_insert الگوی استاندارد درج-یا-به‌روزرسانی است",
      "ترتیب پیمایش نامشخص است و به آن نمی‌توان تکیه کرد",
      "ساخت از Vec با zip و collect و تایپ صریح انجام می‌شود",
      "HashSet برای مجموعه یکتا است و insert وضعیت تازه/تکراری را با bool گزارش می‌کند",
    ],
    tags: ["hashmap", "collections", "entry"],
  },
  {
    slug: "lifetimes",
    title: "لایف‌تایم‌ها",
    en: "Lifetimes",
    stage: 3,
    minutes: 25,
    summary:
      "لایف‌تایم‌ها تضمین می‌کنند هیچ ارجاعی به داده مرده اشاره نکند؛ annotation ها عمرها را محدود نمی‌کنند بلکه رابطه‌شان را به کامپایلر توصیف می‌کنند و سه قانون استنتاج معمولاً کار را خودکار می‌کند.",
    blocks: [
      {
        type: "p",
        text: "لایف‌تایم‌ها معروف‌ترین ویژگی ترسناک راست‌اند، اما ایده اصلی ساده است: کامپایلر باید مطمئن شود هیچ ارجاعی از داده‌ای که هنوز زنده است بیشتر عمر نمی‌کند. نکته‌ای که خیلی‌ها نمی‌دانند: annotation های لایف‌تایم هیچ تغییری در عمر واقعی مقادیر نمی‌دهند — فقط رابطه عمرها را توصیف می‌کنند تا کامپایلر بتواند بررسی کند. بیشتر مواقع هم اصلاً لازم نیست بنویسیدشان.",
      },
      { type: "h3", text: "چرا لازم است؟ مثال longest" },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — بدون annotation",
        text: `// این تابع کامپایل نمی‌شود:
fn longest(x: &str, y: &str) -> &str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let s1 = String::from("جمله بلند و طولانی");
    let result = longest(s1.as_str(), "کوتاه");
    println!("بلندتر: {result}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0106]: missing lifetime specifier
 --> src/main.rs:1:33
  |
1 | fn longest(x: &str, y: &str) -> &str {
  |               ----     ----     ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value,
    but the signature lacks a hint as to whether it is borrowed from x or y`,
      },
      {
        type: "p",
        text: "چرا کامپایلر معترض است؟ چون از امضای تابع نمی‌تواند بفهمد مقدار بازگشتی به x گره خورده یا y — این در بدنه تابع به runtime بستگی دارد. اگر کامپایلر بداند خروجی به x قرض دارد، فقط باید عمر x را چک کند؛ اما الان نمی‌داند کدام. annotation این رابطه را به امضای تابع اضافه می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده",
        text: `// 'a یعنی: خروجی تا زمانی معتبر است که هر دو ورودی معتبرند
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let s1 = String::from("جمله بلند و طولانی");
    let result = longest(s1.as_str(), "کوتاه");
    println!("بلندتر: {result}");
}`,
      },
      {
        type: "p",
        text: "وقتی این تابع را صدا می‌زنید، کامپایلر برای 'a مقدار مشخصی می‌گذارد: هر قدر کوتاه‌ترین عمرِ بین دو ورودی. نتیجه این است که خروجی هرگز از ورودی‌ها عمر بلندتری ندارد — دقیقاً همان تضمینی که مانع dangling می‌شود.",
      },
      { type: "h3", text: "این تضمین در عمل چه خطایی می‌گیرد؟" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let s1 = String::from("جمله بلند و طولانی");
    let result;
    {
        let s2 = String::from("کوتاه");
        result = longest(s1.as_str(), s2.as_str());
        println!("بلندتر: {result}"); // درست: s2 هنوز زنده است
    }
    println!("بلندتر: {result}");
    // خطا: s2 اینجا drop شده ولی result هنوز به آن قرض دارد
}`,
      },
      {
        type: "p",
        text: "کامپایلر از annotation می‌فهمد result نمی‌تواند از عمر s2 بیشتر باشد؛ پس استفاده از result بعد از پایان بلوک که s2 مرده، رد می‌شود. در زبانی مثل C همین کد کامپایل می‌شد و در runtime خراب می‌شد.",
      },
      { type: "h3", text: "قوانین استنتاج (Lifetime Elision)" },
      {
        type: "list",
        items: [
          "قانون ۱: هر پارامتر ارجاعی، لایف‌تایم اختصاصی خودش را می‌گیرد — تابعی با دو پارامتر ارجاعی، دو لایف‌تایم جدا دارد.",
          "قانون ۲: اگر فقط یک پارامتر ورودی ارجاعی باشد، همان لایف‌تایم به همه خروجی‌ها داده می‌شود.",
          "قانون ۳: اگر یکی از ورودی‌ها &self یا &mut self باشد (یعنی متد باشیم)، لایف‌تایم self به همه خروجی‌ها می‌رود.",
          "اگر بعد از این سه قانون هنوز نوع خروجی مبهم بود، آن‌وقت است که باید annotation دستی بنویسید — مثل مثال longest.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "قوانین ۲ و ۳ در عمل — بدون هیچ annotation",
        text: `// قانون ۲ — فقط یک ورودی ارجاعی: خروجی همان عمر را دارد
fn trim_spaces(s: &str) -> &str {
    s.trim()
}

// قانون ۳ — متد با &self: خروجی عمر self را دارد
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    fn text(&self) -> &str {
        self.part
    }
}

fn main() {
    let text = "  متن با فاصله‌های اضافه  ";
    println!("[{}]", trim_spaces(text));

    let novel = String::from("فصل اول. فصل دوم");
    let dot = novel.find('.').unwrap_or(novel.len());
    let excerpt = Excerpt { part: &novel[..dot] };
    println!("بخش: {}", excerpt.text());
}`,
      },
      { type: "h3", text: "Struct هایی که ارجاع نگه می‌دارند" },
      {
        type: "p",
        text: "وقتی struct فیلدی از نوع ارجاع دارد، باید بگوید آن ارجاع تا کی معتبر است؛ یعنی struct پارامتر لایف‌تایم می‌گیرد و قاعده ساده است: نمونه struct نباید از داده‌ای که قرض گرفته عمر بلندتری داشته باشد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Excerpt<'a> {
    part: &'a str, // این ارجاع باید تا عمر خود struct معتبر بماند
}

fn main() {
    let novel = String::from("فصل اول. فصل دوم");
    let dot = novel.find('.').unwrap_or(novel.len());

    let excerpt = Excerpt { part: &novel[..dot] };
    println!("بخش اول: {}", excerpt.part);

    // novel و excerpt هر دو تا پایان main زنده‌اند؛
    // اگر novel قبل از excerpt drop می‌شد، کامپایلر همین‌جا خطا می‌داد
}`,
      },
      { type: "h3", text: "لایف‌تایم static" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// رشته‌های literal از شروع تا پایان برنامه زنده‌اند
static TAGLINE: &str = "سریع، ایمن، بدون GC";

fn main() {
    let s: &'static str = "این متن کل عمر برنامه در حافظه است";
    println!("{TAGLINE}");
    println!("{s}");
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "در قراردادهای کد راست، نوع‌ها معمولاً با یک حرف کوتاه نام‌گذاری می‌شوند: 'a، 'b و 'src. اسم لایف‌تایم هیچ معنای خاصی ندارد و فقط یک برچسب برای ربط دادن ورودی‌ها به خروجی است؛ 'a اسم طولانی‌تری مثل 'input هم می‌توانست باشد.",
      },
    ],
    keyPoints: [
      "annotation ها عمرها را محدود نمی‌کنند؛ رابطه عمرها را به کامپایلر توصیف می‌کنند",
      "'a در longest یعنی خروجی تا زمانی معتبر است که هر دو ورودی معتبرند",
      "سه قانون استنتاج معمولاً annotation را غیرلازم می‌کنند",
      "struct هایی که ارجاع نگه می‌دارند پارامتر لایف‌تایم می‌گیرند",
      "'static یعنی ارجاع می‌تواند کل عمر برنامه زنده بماند؛ همه رشته‌های literal این‌گونه‌اند",
      "annotation فقط وقتی لازم است که کامپایلر بعد از سه قانون هنوز خروجی را مبهم ببیند",
    ],
    tags: ["lifetimes", "borrowing", "static"],
  },
];
