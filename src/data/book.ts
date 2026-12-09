/**
 * محتوای کتاب «The Rust Programming Language» — به‌صورت بومی و کامل داخل سایت.
 * ساختار فصل‌ها مطابق نسخه رسمی doc.rust-lang.org/book است.
 */

import type { BookChapter } from "@/data/types";

export const bookChapters: BookChapter[] = [
  {
    slug: "getting-started",
    number: 1,
    title: "شروع کار",
    en: "Getting Started",
    summary:
      "در این فصل راست را با rustup نصب می‌کنیم، اولین برنامه Hello, World! را می‌نویسیم و با Cargo — ابزار ساخت و مدیریت پروژه — آشنا می‌شویم. همه‌چیز از همین‌جا شروع می‌شود.",
    blocks: [
      {
        type: "p",
        text: "راست یک زبان کامپایل‌شده است؛ یعنی کد شما مستقیماً به کد ماشین تبدیل می‌شود و نیازی به مفسر یا ماشین مجازی ندارد. قبل از نوشتن اولین برنامه باید رشته‌ابزار رسمی را نصب کنیم: کامپایلر rustc، مدیر پروژه cargo و مستندات آفلاین.",
      },
      { type: "h3", text: "نصب راست با rustup" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# بررسی نصب موفق:
rustc --version
cargo --version`,
      },
      { type: "h3", text: "اولین برنامه: Hello, World!" },
      {
        type: "code",
        lang: "rust",
        title: "main.rs",
        text: `fn main() {
    println!("Hello, world!");
}`,
      },
      {
        type: "p",
        text: "چند نکته مهم در این چند خط هست: تابع main نقطه ورود هر برنامه اجرایی راست است. سمی‌کولن انتها نشان می‌دهد این گزاره تمام شده است. علامت تعجب بعد از println یعنی این یک ماکرو است نه تابع معمولی — ماکروها در زمان کامپایل باز می‌شوند و به همین دلیل می‌توانند تعداد آرگومان‌های متغیر بپذیرند.",
      },
      { type: "h3", text: "Hello, Cargo!" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo new hello_cargo
cd hello_cargo
cargo run   # کامپایل و اجرا با یک دستور`,
      },
      {
        type: "list",
        items: [
          "cargo new — ساخت پروژه استاندارد با فایل Cargo.toml و پوشه src",
          "cargo build — فقط کامپایل؛ خروجی در target/debug یا target/release",
          "cargo run — کامپایل (در صورت نیاز) و اجرای برنامه",
          "cargo check — بررسی خطاها بدون تولید فایل اجرایی؛ سریع‌ترین بازخورد",
          "cargo build --release — کامپایل با بهینه‌سازی برای انتشار",
        ],
      },
    ],
    keyPoints: [
      "rustup نصب، به‌روزرسانی و مدیریت نسخه‌های راست را انجام می‌دهد",
      "نقطه ورود همه برنامه‌های اجرایی تابع main است",
      "علامت تعجب یعنی ماکرو: println!، vec!، format!",
      "cargo new پروژه استاندارد می‌سازد؛ کد در src/main.rs قرار می‌گیرد",
      "cargo check سریع‌ترین راه گرفتن بازخورد کامپایل است",
      "Cargo.lock نسخه دقیق وابستگی‌ها را قفل می‌کند",
    ],
  },
  {
    slug: "guessing-game",
    number: 2,
    title: "پروژه حدس عدد",
    en: "Programming a Guessing Game",
    summary:
      "بهترین راه یادگیری، ساختن یک برنامه کامل است. در این فصل یک بازی حدس عدد می‌سازیم: برنامه یک عدد مخفی انتخاب می‌کند و کاربر باید آن را حدس بزند؛ بدون هیچ وابستگی خارجی.",
    blocks: [
      {
        type: "p",
        text: "در این مینی‌پروژه با ورودی کاربر، حلقه بی‌نهایت، تطبیق الگو و مدیریت ورودی نامعتبر آشنا می‌شویم. عدد مخفی را بدون کتابخانه rand و فقط با نانوثانیه‌های ساعت سیستم تولید می‌کنیم.",
      },
      { type: "h3", text: "خواندن ورودی کاربر" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::io;

fn main() {
    println!("عدد مورد نظرت را حدس بزن:");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("خواندن خط شکست خورد");

    let guess: u32 = guess.trim().parse().expect("لطفاً یک عدد وارد کن");

    println!("عدد تو: {guess}");
}`,
      },
      {
        type: "p",
        text: "کاراکتر & در &mut guess یعنی قرض‌گیری تغییرپذیر: تابع read_line به رشته ما دسترسی نوشتن دارد بدون اینکه مالکش شود. متد trim کاراکتر خط جدید انتهای ورودی را حذف می‌کند و parse آن را به عدد تبدیل می‌کند — نوع هدف را از حاشیه متغیر می‌فهمد.",
      },
      { type: "h3", text: "مقایسه با Ordering و match" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cmp::Ordering;

fn main() {
    let secret = 42;
    let guess: u32 = 30;

    match guess.cmp(&secret) {
        Ordering::Less => println!("عدد من بزرگ‌تر است"),
        Ordering::Greater => println!("عدد من کوچک‌تر است"),
        Ordering::Equal => println!("بردی!"),
    }
}`,
      },
      { type: "h3", text: "نسخه کامل با حلقه و شمارش تلاش‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cmp::Ordering;
use std::io;

fn main() {
    println!("بازی حدس عدد — عددی بین ۱ تا ۱۰۰ را حدس بزن");

    let secret = (std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap()
        .subsec_nanos()
        % 100)
        + 1;

    let mut attempts = 0;

    loop {
        attempts += 1;

        let mut guess = String::new();
        io::stdin().read_line(&mut guess).expect("خواندن ورودی شکست خورد");

        let guess: u32 = match guess.trim().parse() {
            Ok(n) => n,
            Err(_) => {
                println!("لطفاً یک عدد صحیح وارد کن");
                continue;
            }
        };

        match guess.cmp(&secret) {
            Ordering::Less => println!("عدد من بزرگ‌تر است"),
            Ordering::Greater => println!("عدد من کوچک‌تر است"),
            Ordering::Equal => {
                println!("درست بود! با {attempts} تلاش بردی");
                break;
            }
        }
    }
}`,
      },
      {
        type: "list",
        items: [
          "read_line ورودی را به یک String قرض‌گرفته اضافه می‌کند",
          "trim().parse() با حاشیه نوع، تبدیل String به u32 را انجام می‌دهد",
          "match روی Ordering مقایسه را کامل و ایمن می‌کند",
          "ورودی نامعتبر با continue مدیریت می‌شود، نه با پنیک",
          "سایه‌زنی (Shadowing) نام guess را از رشته به عدد تبدیل می‌کند",
          "match باید همه واریانت‌ها را بپوشاند؛ فراموشی یکی خطای کامپایل می‌دهد",
        ],
      },
    ],
    keyPoints: [
      "خواندن ورودی: io::stdin().read_line(&mut variable)",
      "parse نوع هدف را از حاشیه متغیر استنتاج می‌کند",
      "match روی Ordering مقایسه سه‌حالته ایمن می‌دهد",
      "loop بی‌نهایت با break شرطی تمام می‌شود",
      "ورودی خراب دلیل پنیک نیست؛ با Result و continue مدیریتش می‌کنیم",
    ],
  },
  {
    slug: "common-concepts",
    number: 3,
    title: "مفاهیم برنامه‌نویسی رایج",
    en: "Common Programming Concepts",
    summary:
      "متغیرها و تغییرپذیری، انواع داده پایه، توابع، کامنت‌ها و کنترل جریان — بلوک‌های سازنده هر برنامه راست. تفاوت‌های ظریف راست مثل عبارت‌بودن if و loop را هم می‌بینیم.",
    blocks: [
      {
        type: "p",
        text: "راست از خانواده زبان‌های ایستا است و هر مقدار یک نوع مشخص دارد، اما کامپایلر بیشتر مواقع نوع را خودش استنتاج می‌کند و لازم نیست همه‌جا تایپ بنویسید. پیش‌فرض مهم راست این است: هر متغیر تغییرناپذیر است مگر اینکه صراحتاً mut بنویسید.",
      },
      { type: "h3", text: "متغیرها، ثابت‌ها و سایه‌زنی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let x = 5;
    let mut y = 10;
    y += 5; // فقط چون mut است مجاز است

    // سایه‌زنی (Shadowing): اتصال جدید با همان نام
    let x = x + 1;
    let x = x * 2;

    // ثابت: نوع صریح اجباری و مقدار در زمان کامپایل
    const MAX_POINTS: u32 = 100_000;

    println!("{x} {y} {MAX_POINTS}");
}`,
      },
      { type: "h3", text: "انواع داده اسکالر و مرکب" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let a: i32 = -2147483648;
    let b: u64 = 18446744073709551615;
    let c: f64 = 3.14;
    let d: bool = true;
    let e: char = 'ق'; // char یونیکد است و ۴ بایت جا می‌گیرد

    let tuple: (i32, f64, char) = (500, 6.4, 'ز');
    let (q, w, r) = tuple; // جداسازی (Destructuring)
    let arr: [i32; 5] = [1, 2, 3, 4, 5]; // آرایه با طول ثابت

    println!("{a} {b} {c} {d} {e} {q} {w} {r} {}", arr[0]);
}`,
      },
      { type: "h3", text: "توابع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    another_function(5, 'h');

    let result = add(3, 4);
    println!("{result}");
}

fn another_function(x: i32, label: char) {
    println!("مقدار: {x}، برچسب: {label}");
}

fn add(a: i32, b: i32) -> i32 {
    a + b // آخرین عبارت، مقدار بازگشتی است؛ سمی‌کولن نگذارید!
}`,
      },
      { type: "h3", text: "کنترل جریان" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let n = 6;

    // if یک عبارت است و می‌تواند مقدار بدهد
    let parity = if n % 2 == 0 { "زوج" } else { "فرد" };
    println!("{parity}");

    // loop با break دارای مقدار
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 10 {
            break count * 2;
        }
    };

    // حلقه برچسب‌دار برای خروج از حلقه بیرونی
    'outer: for i in 0..3 {
        for j in 0..3 {
            if i == 1 && j == 1 {
                continue 'outer;
            }
            print!("({i},{j}) ");
        }
    }

    for num in (1..4).rev() {
        print!("{num} ");
    }

    println!("| {result}");
}`,
      },
    ],
    keyPoints: [
      "متغیرها پیش‌فرض تغییرناپذیرند؛ mut برای تغییر لازم است",
      "سایه‌زنی اجازه می‌دهد با همان نام مقدار و حتی نوع عوض شود",
      "const نوع صریح و مقدار مشخص در زمان کامپایل می‌خواهد",
      "char در راست یونیکد است و یک حرف فارسی هم می‌گیرد",
      "آخرین عبارت بدنه تابع، مقدار بازگشتی است (بدون سمی‌کولن)",
      "if و loop عبارت‌اند و می‌توانند مقدار تولید کنند",
      "برچسب حلقه برای break و continue در حلقه‌های تو در تو",
    ],
  },
  {
    slug: "ownership",
    number: 4,
    title: "فهم مالکیت",
    en: "Understanding Ownership",
    summary:
      "مالکیت قابلیت مرکزی راست است: مجموعه قوانینی که کامپایلر با آن، ایمنی حافظه را بدون Garbage Collector تضمین می‌کند. قرض‌دادن و اسلایس‌ها اجازه می‌دهند بدون مالکیت کامل به داده دسترسی داشته باشیم.",
    blocks: [
      {
        type: "p",
        text: "مقادیر راست یا روی پشته (Stack) زندگی می‌کنند یا روی هیپ (Heap). مدیریت هیپ همان‌جایی است که زبان‌های دیگر یا به Garbage Collector تکیه می‌کنند یا دست برنامه‌نویس می‌گذارند. راست راه سوم را انتخاب کرده: مالکیت با یک مجموعه قوانین ساده که کامپایلر آن‌ها را در زمان کامپایل بررسی می‌کند.",
      },
      {
        type: "list",
        items: [
          "هر مقدار در راست یک مالک (Owner) دارد.",
          "در هر لحظه فقط یک مالک وجود دارد.",
          "وقتی مالک از دامنه خارج شود، مقدار پاک می‌شود (فراخوانی drop).",
          "در هر لحظه یک &mut یا هر تعداد & مجاز است — نه هر دو با هم.",
        ],
      },
      { type: "h3", text: "جابه‌جایی مالکیت (Move)" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let s1 = String::from("سلام");
    let s2 = s1; // مالکیت منتقل شد؛ s1 دیگر معتبر نیست

    // println!("{s1}"); // خطای کامپایل: value borrowed after move
    println!("{s2}");

    // انواع ساده مثل i32 رفتار Copy دارند و جابه‌جا نمی‌شوند
    let x = 5;
    let y = x;
    println!("{x} {y}");
}`,
      },
      {
        type: "p",
        text: "وقتی String از s1 به s2 منتقل می‌شود، دوبار آزادسازی حافظه نمی‌افتد چون s1 بلافاصله بی‌اعتبار می‌شود — کامپایلر اجازه استفاده از آن را نمی‌دهد. انواع ساده (اعداد، بولی، char و تاپل‌هایی از این‌ها) با کپی سطحی مشکلی ندارند پس رفتار Copy دارند.",
      },
      { type: "h3", text: "قرض‌دادن (Borrowing)" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut s = String::from("پروژه");

    let len = calculate_length(&s); // قرض تغییرناپذیر
    println!("طول «{s}» برابر {len} است"); // s هنوز مال ماست

    change(&mut s); // قرض تغییرپذیر
    println!("{s}");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}

fn change(s: &mut String) {
    s.push_str(" جدید");
}`,
      },
      { type: "h3", text: "اسلایس‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn first_word(s: &str) -> &str {
    s.split_whitespace().next().unwrap_or("")
}

fn main() {
    let s = String::from("hello world");

    let hello = &s[0..5]; // اسلایس: نمای ارجاعی به بخشی از داده
    println!("{hello}");

    let word = first_word(&s);
    println!("{word}");

    let full = &s[..];
    println!("{full}");
}`,
      },
    ],
    keyPoints: [
      "هر مقدار یک مالک دارد؛ خروج مالک از دامنه یعنی پاک‌سازی خودکار",
      "انتساب، مالکیت را Move می‌کند و متغیر قبلی بی‌اعتبار می‌شود",
      "انواع ساده رفتار Copy دارند و منتقل نمی‌شوند",
      "یک &mut یا چند & در هر لحظه — هرگز هر دو با هم",
      "کامپایلر ارجاع معلق را غیرممکن می‌کند",
      "اسلایس نمای ارجاعی به بخشی از کالکشن است: &[T] و &str",
    ],
  },
  {
    slug: "structs",
    number: 5,
    title: "استفاده از ساختارها",
    en: "Using Structs",
    summary:
      "ساختارها ابزار ساخت نوع‌های سفارشی و معنادار هستند. در این فصل سه شکل ساختار، سینتکس نمونه‌سازی، به‌روزرسانی ساختار و پیاده‌سازی متدها با impl را می‌بینیم.",
    blocks: [
      {
        type: "p",
        text: "ساختار (Struct) در راست مثل تاپل است اما هر فیلد نام دارد؛ همین نام‌گذاری باعث می‌شود کد توضیح‌دهنده خودش باشد. سه شکل ساختار داریم: نام‌دار با فیلدهای نام‌دار، تاپلی با فیلدهای بی‌نام و واحدی که اصلاً فیلد ندارد و فقط یک نوع برچسب‌دار است.",
      },
      { type: "h3", text: "تعریف، نمونه‌سازی و به‌روزرسانی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct User {
    username: String,
    email: String,
    active: bool,
}

fn main() {
    let mut user = User {
        email: String::from("ali@example.com"),
        username: String::from("ali"),
        active: true,
    };

    user.email = String::from("ali.dev@example.com");

    let user2 = User {
        email: String::from("sara@example.com"),
        username: String::from("sara"),
        ..user // بقیه فیلدها از user گرفته می‌شوند
    };

    println!("{} فعال است؟ {}", user2.username, user2.active);
}`,
      },
      {
        type: "p",
        text: "اگر نام متغیر و نام فیلد یکی باشد، می‌توانید از شورتکات مقداردهی استفاده کنید: User { username, email } به‌جای username: username. سینتکس به‌روزرسانی ..base فیلدهای باقی‌مانده را از نمونه دیگری می‌گیرد و چون فیلدهای مالک‌دار منتقل می‌شوند، نمونه مبنا بعد از آن قابل استفاده نیست.",
      },
      { type: "h3", text: "ساختار تاپلی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

fn main() {
    let black = Color(0, 0, 0);
    let origin = Point(0, 0, 0);

    println!("{} {} {}", black.0, origin.1, black.2);
}`,
      },
      { type: "h3", text: "متدها و توابع وابسته" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // تابع وابسته: بدون self؛ با Rectangle::build صدا زده می‌شود
    fn build(width: u32, height: u32) -> Rectangle {
        Rectangle { width, height }
    }

    // متد: پارامتر اول &self است
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}

fn main() {
    let rect1 = Rectangle::build(30, 50);
    let rect2 = Rectangle { width: 10, height: 40 };

    println!("مساحت: {}", rect1.area());
    println!(
        "{rect1:?} جا برای {rect2:?} دارد؟ {}",
        rect1.can_hold(&rect2)
    );
}`,
      },
      {
        type: "p",
        text: "پارامتر اول متد می‌تواند &self (فقط خواندن)، &mut self (تغییر نمونه) یا self (گرفتن مالکیت و مصرف نمونه) باشد. بلوک impl به خود ساختار وصل می‌شود و داخل آن، همه‌چیز از طریق self قابل دسترسی است. در مثال بالا even شورتکات مقداردهی را هم می‌بینید: Rectangle { width, height } وقتی پارامترها همنام فیلدها هستند.",
      },
    ],
    keyPoints: [
      "سه شکل ساختار: نام‌دار، تاپلی و واحد",
      "شورتکات مقداردهی وقتی نام پارامتر و فیلد یکی است",
      "..base فیلدهای باقی را از نمونه دیگر می‌گیرد و مالکیت را منتقل می‌کند",
      "متدها در بلوک impl تعریف می‌شوند",
      "پارامتر اول متد: &self یا &mut self یا self",
      "توابع وابسته بدون self هستند و با نام ساختار صدا زده می‌شوند",
    ],
  },
  {
    slug: "enums-pattern-matching",
    number: 6,
    title: "Enum ها و تطبیق الگو",
    en: "Enums and Pattern Matching",
    summary:
      "enum ها نوعی می‌سازند که یکی از چند حالت ممکن را دارد و هر حالت می‌تواند داده خودش را حمل کند. match قلب کار با enum هاست و کامپایلر پوشش همه حالت‌ها را تضمین می‌کند.",
    blocks: [
      {
        type: "p",
        text: "enum در راست خیلی قوی‌تر از enum زبان‌های دیگر است: هر واریانت مثل یک ساختار کامل می‌تواند داده حمل کند، حتی با شکل متفاوت از بقیه واریانت‌ها. همین قدرت باعث می‌شود مدل‌سازی وضعیت‌های دنیای واقعی طبیعی شود.",
      },
      { type: "h3", text: "تعریف enum با داده" },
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

impl Message {
    fn call(&self) -> String {
        match self {
            Message::Quit => String::from("خروج"),
            Message::Move { x, y } => format!("حرکت به ({x}, {y})"),
            Message::Write(text) => format!("نوشتن: {text}"),
            Message::ChangeColor(r, g, b) => format!("رنگ ({r}, {g}, {b})"),
        }
    }
}

fn main() {
    let messages = [
        Message::Quit,
        Message::Move { x: 3, y: 7 },
        Message::Write(String::from("سلام")),
        Message::ChangeColor(255, 140, 0),
    ];

    for msg in &messages {
        println!("{}", msg.call());
    }
}`,
      },
      { type: "h3", text: "Option<T>: جایگزین null" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn plus_one(n: Option<i32>) -> Option<i32> {
    match n {
        None => None,
        Some(i) => Some(i + 1),
    }
}

fn main() {
    let five = Some(5);
    let six = plus_one(five);
    let none = plus_one(None);

    println!("{:?} {:?}", six, none);

    if let Some(v) = six {
        println!("مقدار داخل Option: {v}");
    }
}`,
      },
      {
        type: "p",
        text: "در راست مفهوم null وجود ندارد؛ به‌جای آن Option<T> داریم که یا Some(مقدار) است یا None. چون کامپایلر اجازه نمی‌دهد مستقیم به داخل Option نگاه کنید، فراموش کردن بررسی حالت None عملاً ناممکن است — کلاس خطاهایی مثل Null Pointer Exception از ریشه حذف می‌شود.",
      },
      { type: "h3", text: "تطبیق جامع با match" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(u8),
}

fn value_in_coins(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter(year) => {
            println!("یک ربعِ سال {year}!");
            25
        }
    }
}

fn main() {
    println!("{}", value_in_coins(Coin::Quarter(2003)));
}`,
      },
      {
        type: "p",
        text: "هر بازو با => یک عبارت می‌سازد و مقدار همه بازوها باید هم‌نوع باشد. اگر بخواهید یک حالت را نپوشانید، کامپایلر با خطای non-exhaustive متوقف می‌شوید. برای موقعیت‌هایی که فقط یک الگو برایتان مهم است، if let کوتاه‌تر و خواناتر است و _ الگوی همه‌چیزگر است که هیچ چیزی را نمی‌بندد.",
      },
    ],
    keyPoints: [
      "هر واریانت enum می‌تواند داده با شکل متفاوت حمل کند",
      "impl روی enum هم مثل ساختار کار می‌کند",
      "Option<T> جایگزین null است: فقط Some یا None",
      "match باید همه حالت‌ها را بپوشاند (Exhaustiveness)",
      "الگوی بازو می‌تواند داده داخل واریانت را استخراج کند",
      "if let برای تطبیق یک الگوی خاص کوتاه‌تر است",
    ],
  },
  {
    slug: "modules",
    number: 7,
    title: "مدیریت پروژه‌های در حال رشد با ماژول‌ها",
    en: "Managing Growing Projects with Packages, Crates, and Modules",
    summary:
      "با بزرگ شدن پروژه، کد را به ماژول‌ها و فایل‌های جدا تقسیم می‌کنیم. مسیرها، دیداری‌بودن، use و بازصادرات ابزارهای ما برای نظم دادن به درخت کد هستند.",
    blocks: [
      {
        type: "p",
        text: "سلسله‌مراتب راست این‌طور است: پکیج (Cargo.toml) شامل یک یا چند کریت است، کریت از درختی از ماژول‌ها ساخته شده و هر ماژول می‌تواند زیرماژول داشته باشد. همه‌چیز پیش‌فرض خصوصی است و فقط والد به فرزندانش دسترسی دارد — این پیش‌فرض باعث می‌شود سطح API هر ماژول دقیق و مشخص باشد.",
      },
      { type: "h3", text: "تعریف ماژول و دیداری‌بودن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
        fn seat_at_table() {} // خصوصی: از بیرون در دسترس نیست
    }
}

fn eat_at_restaurant() {
    // مسیر مطلق از ریشه کریت:
    crate::front_of_house::hosting::add_to_waitlist();

    // مسیر نسبی از ماژول جاری:
    front_of_house::hosting::add_to_waitlist();
}

fn main() {
    eat_at_restaurant();
}`,
      },
      { type: "h3", text: "آوردن مسیرها با use" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `mod back_of_house {
    pub struct Breakfast {
        pub toast: bool,
        seasonal_fruit: String, // فیلد خصوصی
    }

    impl Breakfast {
        pub fn summer(toast: bool) -> Breakfast {
            Breakfast {
                toast,
                seasonal_fruit: String::from("هلو"),
            }
        }
    }
}

use crate::back_of_house::Breakfast;

fn order() {
    let mut meal = Breakfast::summer(true);
    meal.toast = false; // فیلد pub قابل تغییر است از بیرون
    println!("نان تست؟ {}", meal.toast);
}

fn main() {
    order();
}`,
      },
      { type: "h3", text: "جداسازی ماژول‌ها در فایل‌های جدا" },
      {
        type: "code",
        lang: "text",
        title: "ساختار پوشه src",
        text: `src/
├── lib.rs              # ریشه کریت
├── front_of_house.rs   # بدنه ماژول front_of_house
└── front_of_house/
    └── hosting.rs      # زیرماژول hosting`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `mod front_of_house;

pub use crate::front_of_house::hosting; // بازصادرات

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}

// محتوای src/front_of_house.rs:
// pub mod hosting;

// محتوای src/front_of_house/hosting.rs:
// pub fn add_to_waitlist() {}`,
      },
      {
        type: "list",
        items: [
          "درخت ماژول از ریشه کریت شروع می‌شود: src/main.rs یا src/lib.rs",
          "همه‌چیز پیش‌فرض خصوصی است؛ pub عمومی می‌کند",
          "use مسیر را وارد دامنه می‌کند؛ pub use آن را بازصادرات می‌کند",
          "مسیر مطلق با crate شروع می‌شود؛ مسیر نسبی از ماژول جاری",
          "بدنه ماژول را می‌توان در فایل هم‌نام یا پوشه هم‌نام با mod.rs گذاشت",
        ],
      },
    ],
    keyPoints: [
      "پکیج = Cargo.toml + یک یا چند کریت",
      "درخت ماژول از ریشه کریت شروع می‌شود",
      "پیش‌فرض همه‌چیز خصوصی است؛ فقط والد به فرزندان دسترسی دارد",
      "use مسیر را کوتاه می‌کند؛ pub use برای بازصادرات API",
      "ساختار فیلد خصوصی یعنی نمونه فقط با سازنده‌های مجاز ساخته می‌شود",
      "هر ماژول را می‌توان به فایل جدا منتقل کرد",
    ],
  },
  {
    slug: "common-collections",
    number: 8,
    title: "کالکشن‌های رایج",
    en: "Common Collections",
    summary:
      "کتابخانه استاندارد سه کالکشن پرکاربرد دارد: Vec برای لیست پویا، String برای رشته مالک‌دار و HashMap برای نگاشت کلید به مقدار. همه روی هیپ زندگی می‌کنند و مدل مالکیت در آن‌ها هم حاکم است.",
    blocks: [
      {
        type: "p",
        text: "برخلاف آرایه‌ها که طول‌شان در زمان کامپایل معلوم است، کالکشن‌ها می‌توانند در زمان اجرا رشد کنند یا کوچک شوند. داده آن‌ها روی هیپ است، پس اندازه‌شان در زمان کامپایل لازم نیست معلوم باشد — ولی کامپایلر همچنان مطمئن می‌کند داده هنگام استفاده معتبر است.",
      },
      { type: "h3", text: "ذخیره لیست مقادیر با Vec<T>" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut v = Vec::new();
    v.push(5);
    v.push(6);

    let built = vec![1, 2, 3];

    match v.get(1) {
        Some(value) => println!("عنصر دوم: {value}"),
        None => println!("بیرون از محدوده"),
    }

    let first: &i32 = &v[0]; // ایندکس خارج از محدوده پنیک می‌کند
    println!("{first} {}", built.len());

    for i in &mut v {
        *i += 10;
    }
    println!("{v:?}");
}`,
      },
      { type: "h3", text: "ذخیره متن با String" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut s = String::new();
    s.push('س');
    s.push_str("لام");

    let s2 = String::from("دنیا");
    let combined = format!("{s} {s2}!"); // format! مالکیت نمی‌گیرد

    // String پوششی روی UTF-8 است؛ ایندکس‌گذاری عددی مجاز نیست
    for c in combined.chars() {
        print!("{c} ");
    }
    println!();
    println!("طول به بایت: {}", combined.len());
}`,
      },
      {
        type: "p",
        text: "چون String پوششی روی بایت‌های UTF-8 است و یک حرف فارسی می‌تواند چند بایت باشد، عملیات s[0] معنا ندارد. به‌جای آن با chars() حرف به حرف یا با bytes() بایت به بایت پیمایش می‌کنید. پیوست‌کردن رشته هم به‌خاطر UTF-8 بهینه نیست؛ ترکیب با format! معمولاً تمیزتر است.",
      },
      { type: "h3", text: "نگاشت کلید به مقدار با HashMap" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("آبی"), 10);
    scores.insert(String::from("زرد"), 50);

    let blue = scores.get("آبی").copied().unwrap_or(0);
    println!("امتیاز آبی: {blue}");

    scores.entry(String::from("سبز")).or_insert(0);
    *scores.entry(String::from("آبی")).or_insert(0) += 20;

    for (team, score) in &scores {
        println!("{team}: {score}");
    }
}`,
      },
      {
        type: "p",
        text: "HashMap مالکیت کلید و مقدار را می‌گیرد؛ با insert داده کپی نمی‌شود بلکه مالکیت منتقل می‌شود. متد entry ترکیب با الگوی or_insert رایج‌ترین راه الگوی «اگر نبود بساز، اگر بود به‌روزرسانی کن» است. HashMap از ماژول std::collections می‌آید چون کمتر مورد استفاده پیش‌فرض است.",
      },
    ],
    keyPoints: [
      "vec![] برای ساخت سریع و push برای افزودن",
      "get یک Option<&T> برمی‌گرداند؛ [] در حالت خروج از محدوده پنیک می‌کند",
      "String پوششی روی UTF-8 است؛ از chars() استفاده کنید",
      "format! برای ترکیب رشته‌ها مالکیت نمی‌گیرد",
      "entry().or_insert() الگوی ورود یا به‌روزرسانی را می‌سازد",
      "کلید و مقدار HashMap مالکیت می‌گیرند",
    ],
  },
  {
    slug: "error-handling",
    number: 9,
    title: "مدیریت خطا",
    en: "Error Handling",
    summary:
      "خطاها دو دسته‌اند: پنیک‌های غیرقابل بازیابی و Result های قابل بازیابی. عملگر ؟ کار با Result را کوتاه و خوانا می‌کند و انتخاب درست بین panic! و Result بخشی از طراحی یک API خوب است.",
    blocks: [
      {
        type: "p",
        text: "راست خطاها را به دو دسته تقسیم می‌کند: خطاهای غیرقابل بازیابی مثل باگ‌های منطقی که با ماکرو panic! برنامه را متوقف می‌کنند، و خطاهای قابل بازیابی مثل «فایل پیدا نشد» که با نوع Result<T, E> به caller گزارش می‌شوند. هیچ مکانیزم Exception ای در زبان وجود ندارد؛ خطاها بخشی از امضای توابع هستند.",
      },
      { type: "h3", text: "panic!: وقتی ادامه دادن بی‌معناست" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let nothing: Option<i32> = None;
    // nothing.unwrap(); // روی None پنیک می‌کند
    // panic!("مشکل جدی: کانفیگ پیدا نشد");

    println!("برنامه به کار ادامه می‌دهد");
}`,
      },
      {
        type: "p",
        text: "پنیک پیام را روی stderr چاپ می‌کند، پاک‌سازی می‌کند و برنامه را می‌بندد. برای پروتوتایپ‌ها و تست‌ها unwrap و expect قابل قبول‌اند، اما در کد پروداکشن باید تصمیم‌گیری درباره خطا به caller سپرده شود. دستور RUST_BACKTRACE=1 ستون‌فراخوان کامل هم می‌دهد.",
      },
      { type: "h3", text: "خواندن Result با match" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs::File;
use std::io::ErrorKind;

fn main() {
    let file = match File::open("config.txt") {
        Ok(f) => f,
        Err(e) => match e.kind() {
            ErrorKind::NotFound => match File::create("config.txt") {
                Ok(fc) => fc,
                Err(err) => panic!("ساخت فایل هم شکست خورد: {err:?}"),
            },
            _ => panic!("باز کردن فایل ممکن نبود: {e:?}"),
        },
    };

    println!("فایل آماده است: {file:?}");
}`,
      },
      { type: "h3", text: "عملگر ؟: منتقل‌کردن خطا به بالا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs::File;
use std::io::{self, Read};

fn read_username() -> Result<String, io::Error> {
    let mut s = String::new();
    File::open("username.txt")?.read_to_string(&mut s)?;
    Ok(s.trim().to_string())
}

fn main() {
    match read_username() {
        Ok(name) => println!("کاربر: {name}"),
        Err(e) => println!("خطا: {e}"),
    }
}`,
      },
      {
        type: "p",
        text: "عملگر ؟ روی مقدار Result اعمال می‌شود: اگر Ok بود مقدار داخل را می‌دهد و ادامه می‌دهیم؛ اگر Err بود خطا را به‌طور خودکار با تبدیل نوع (From) به نوع خطای تابع جاری تبدیل و return می‌کند. توابعی که ؟ استفاده می‌کنند باید Result برگردانند — این قرارداد باعث می‌شود جریان خطا در کل برنامه شفاف باشد.",
      },
    ],
    keyPoints: [
      "panic! برای باگ‌ها و وضعیت‌های غیرقابل بازیابی",
      "Result<T, E> برای خطاهای قابل انتظار و قابل بازیابی",
      "match شکل صریح و دستی مدیریت Result است",
      "unwrap و expect کوتاه اما پرریسک‌اند",
      "عملگر ؟ خطا را به caller منتقل و نوع خطا را تبدیل می‌کند",
      "محل منطقی پنیک: تست‌ها، پروتوتایپ و نقض قراردادهای API",
    ],
  },
  {
    slug: "generics-traits-lifetimes",
    number: 10,
    title: "انواع جنریک، trait ها و lifetime ها",
    en: "Generic Types, Traits, and Lifetimes",
    summary:
      "جنریک‌ها اجازه می‌دهند تابع یا نوع برای گروهی از انواع کار کند، trait ها رفتار مشترک را تعریف می‌کنند و lifetime ها اعتبار ارجاع‌ها را توصیف می‌کنند. این سه با هم پایه انتزاع در راست‌اند.",
    blocks: [
      {
        type: "p",
        text: "هر سه این ابزارها مشکل یکسانی را حل می‌کنند: نوشتن کد یکسان برای انواع مختلف بدون تکرار و بدون از دست دادن کارایی. راست جنریک‌ها را با تکنیک Monomorphization در زمان کامپایل به کد مخصوص هر نوع تبدیل می‌کند؛ یعنی هزینه اجرایی صفر است.",
      },
      { type: "h3", text: "توابع و ساختارهای جنریک" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut max = list[0];
    for &item in list {
        if item > max {
            max = item;
        }
    }
    max
}

struct Point<T> {
    x: T,
    y: T,
}

fn main() {
    let numbers = vec![34, 50, 25, 100, 65];
    println!("بزرگ‌ترین: {}", largest(&numbers));

    let p = Point { x: 5, y: 10 };
    println!("{} {}", p.x, p.y);
}`,
      },
      { type: "h3", text: "trait ها: قراردادهای رفتاری" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `pub trait Summary {
    fn summarize_author(&self) -> String;

    // پیاده‌سازی پیش‌فرض:
    fn summarize(&self) -> String {
        format!("مطالعه بیشتر از {}", self.summarize_author())
    }
}

pub struct Article {
    pub author: String,
    pub headline: String,
}

impl Summary for Article {
    fn summarize_author(&self) -> String {
        format!("@{}", self.author)
    }
}

fn notify(item: &impl Summary) {
    println!("خبر تازه! {}", item.summarize());
}

fn main() {
    let article = Article {
        author: String::from("سارا"),
        headline: String::from("انتزاع با هزینه صفر"),
    };
    notify(&article);
}`,
      },
      {
        type: "p",
        text: "trait شبیه اینترفیس است اما قوی‌تر: می‌تواند پیاده‌سازی پیش‌فرض داشته باشد و برای انواع کتابخانه استاندارد هم پیاده شود. محدودیت‌ها با + ترکیب می‌شوند: T: Display + Clone. نحوه &impl Summary شکل کوتاه جنریک است و خوانایی کد را بالا می‌برد.",
      },
      { type: "h3", text: "lifetime ها: اعتبار ارجاع‌ها" },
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
    let s1 = String::from("متن طولانی در s1");
    let result;
    {
        let s2 = String::from("s2");
        result = longest(s1.as_str(), s2.as_str());
        println!("بلندتر: {result}");
    }
    // اگر println را بعد از این بلوک می‌گذاشتیم، کامپایل خطا می‌داد
}`,
      },
      {
        type: "list",
        items: [
          "lifetime مقدار اجرایی ندارد؛ صرفاً قراردادی برای تحلیل کامپایلر",
          "خروجی قرض‌گرفته همیشه به اندازه کوتاه‌ترین ورودی زندگی می‌کند",
          "بیشتر lifetime ها با قوانین Elision خودکار حذف می‌شوند",
          "'static یعنی تا پایان اجرای برنامه",
          "جنریک + trait + lifetime با هم: fn longest<'a, T>(x: &'a T, y: &'a T)",
        ],
      },
    ],
    keyPoints: [
      "Monomorphization یعنی جنریک‌ها هزینه اجرایی صفر دارند",
      "trait قرارداد رفتاری است؛ پیاده‌سازی پیش‌فرض هم ممکن است",
      "محدودیت‌ها با + ترکیب می‌شوند: T: Display + Clone",
      "&impl Summary شکل کوتاه پارامتر جنریک است",
      "lifetime داده اجرایی نیست؛ قراردادی برای بررسی ارجاع‌ها",
      "خروجی قرض‌گرفته به اندازه کوتاه‌ترین ورودی زنده است",
    ],
  },
  {
    slug: "testing",
    number: 11,
    title: "نوشتن تست‌های خودکار",
    en: "Writing Automated Tests",
    summary:
      "راست پشتیبانی یکپارچه از تست دارد: تست واحد کنار کد، تست یکپارچه در پوشه tests و تست‌های مستند. cargo test همه را اجرا می‌کند و حتی مطمئن می‌شود مثال‌های مستندات واقعاً کار می‌کنند.",
    blocks: [
      {
        type: "p",
        text: "اصول تست در راست این است: توابع تست با attribute ی #[test] مشخص می‌شوند، در بلوک‌های #[cfg(test)] جمع می‌شوند تا فقط در کامپایل تست حضور داشته باشند و با cargo test اجرا شوند. assert ها پیام شکست گویا می‌دهند و حتی می‌توانید پیام سفارشی اضافه کنید.",
      },
      { type: "h3", text: "تست واحد و #[should_panic]" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn add_two(a: i32) -> i32 {
    a + 2
}

pub fn divide(a: i32, b: i32) -> i32 {
    if b == 0 {
        panic!("تقسیم بر صفر");
    }
    a / b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_adds_two() {
        assert_eq!(add_two(2), 4);
    }

    #[test]
    #[should_panic]
    fn it_panics_on_zero() {
        divide(10, 0);
    }
}`,
      },
      {
        type: "p",
        text: "ماکروهای assert! برای شرط بولی، assert_eq! و assert_ne! برای مقایسه برابری با چاپ زیبای تفاوت‌ها هستند و همه یک آرگومان پیام دلخواه هم می‌پذیرند. attribute ی should_panic تعریف می‌کند که تست فقط وقتی پاس می‌شود که تابع پنیک کند — و با گزینه expected می‌توانید زیررشته پیام پنیک را هم بررسی کنید.",
      },
      { type: "h3", text: "تست‌هایی که Result برمی‌گردانند" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `fn divides(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("b نمی‌تواند صفر باشد"))
    } else {
        Ok(a / b)
    }
}

#[cfg(test)]
mod result_tests {
    use super::*;

    #[test]
    fn ok_case() -> Result<(), String> {
        let result = divides(10.0, 2.0)?;
        assert_eq!(result, 5.0);
        Ok(())
    }
}`,
      },
      { type: "h3", text: "تست یکپارچه در پوشه tests" },
      {
        type: "code",
        lang: "rust",
        title: "tests/integration.rs",
        text: `// ساختار پروژه:
// src/lib.rs   ← تست واحد و رابط عمومی
// tests/
// └── integration.rs

use my_crate::add_two; // فقط رابط عمومی کریت دیده می‌شود

#[test]
fn two_plus_two_is_four() {
    assert_eq!(add_two(2), 4);
}`,
      },
      {
        type: "list",
        items: [
          "cargo test همه تست‌ها را به‌صورت موازی اجرا می‌کند",
          "cargo test نام فقط تست‌هایی که نامشان مطابق است را اجرا می‌کند",
          "cargo test --test integration فقط یک فایل تست یکپارچه را اجرا می‌کند",
          "هر فایل در پوشه tests یک کریت جداگانه است و فقط API عمومی را می‌بیند",
          "تست‌های مستند داخل کامنت‌های /// هم با cargo test اجرا می‌شوند",
        ],
      },
    ],
    keyPoints: [
      "تست واحد در همان فایل منبع داخل #[cfg(test)]",
      "assert_eq! و assert_ne! تفاوت مقادیر را خوانا چاپ می‌کنند",
      "#[should_panic] پنیک مورد انتظار را تست می‌کند",
      "تست می‌تواند Result<(), String> برگرداند و از ؟ استفاده کند",
      "تست یکپارچه فقط رابط عمومی کریت را می‌بیند",
      "cargo test نام_تست فقط همان تست را اجرا می‌کند",
    ],
  },
  {
    slug: "minigrep-io",
    number: 12,
    title: "پروژه I/O: ساخت یک برنامه خط فرمان",
    en: "An I/O Project: Building a Command Line Program",
    summary:
      "در این فصل یک ابزار جستجوی واقعی به نام minigrep می‌سازیم: خواندن آرگومان‌ها، خواندن فایل و چاپ خطوط تطبیق‌یافته. مسیر توسعه تست‌محور (TDD) را هم تمرین می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "این پروژه همه چیزهایی که تا حالا یاد گرفتیم را کنار هم می‌گذارد: مالکیت، ساختارها، trait ها، مدیریت خطا و تست. به‌جای grep واقعی، برنامه ساده‌ای می‌سازیم که یک عبارت را در متن فایل جستجو می‌کند.",
      },
      { type: "h3", text: "خواندن آرگومان‌های خط فرمان" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();
    let query = &args[1];
    let file_path = &args[2];

    println!("جستجوی «{query}» در فایل «{file_path}»");
}`,
      },
      { type: "h3", text: "استخراج به Config و خواندن فایل" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::env;
use std::fs;
use std::process;

pub struct Config {
    pub query: String,
    pub file_path: String,
}

impl Config {
    pub fn build(args: &[String]) -> Result<Config, &'static str> {
        if args.len() < 3 {
            return Err("حداقل دو آرگومان لازم است: query و file_path");
        }
        let query = args[1].clone();
        let file_path = args[2].clone();
        Ok(Config { query, file_path })
    }
}

pub fn run(config: Config) -> Result<(), Box<dyn std::error::Error>> {
    let contents = fs::read_to_string(config.file_path)?;
    println!("محتوای فایل:\\n{contents}");
    Ok(())
}

fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        eprintln!("خطا در پارس آرگومان‌ها: {err}");
        process::exit(1);
    });

    if let Err(e) = run(config) {
        eprintln!("خطای برنامه: {e}");
        process::exit(1);
    }
}`,
      },
      { type: "h3", text: "تابع جستجو با ایتراتورها" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
        .collect()
}

fn main() {
    let contents = "تو امنیت.\\nفروغ فرخزاد\\nصمد بهرنگی";

    for line in search("فرخ", contents) {
        println!("{line}");
    }
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn search_case_insensitive<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    let query = query.to_lowercase();
    contents
        .lines()
        .filter(|line| line.to_lowercase().contains(query.as_str()))
        .collect()
}

fn main() {
    let contents = "RUST قدرتمند است\\nrust سریع است";
    for line in search_case_insensitive("rust", contents) {
        println!("{line}");
    }
}`,
      },
      {
        type: "list",
        items: [
          "env::args().collect() آرگومان‌های خط فرمان را می‌خواند",
          "منطق در lib.rs و نقطه ورود در main.rs",
          "Config::build با Result ورودی نامعتبر را مدیریت می‌کند",
          "Box<dyn Error> هر نوع خطا را در run می‌پذیرد",
          "زنجیره lines و filter و collect جای حلقه دستی را می‌گیرد",
          "پیام خطا به stderr و خروجی عادی به stdout",
        ],
      },
    ],
    keyPoints: [
      "env::args آرگومان‌های خط فرمان را می‌دهد",
      "جداسازی lib و bin تست‌پذیری را بهتر می‌کند",
      "Result و ? ستون‌های مدیریت خطای این پروژه‌اند",
      "Box<dyn Error> نوع خطای عام برای اجرای توابع است",
      "ایتراتورها جستجو را کوتاه و بدون index دستی می‌کنند",
      "lifetime های خروجی تابع search قرارداد را مشخص می‌کنند",
    ],
  },
  {
    slug: "functional-features",
    number: 13,
    title: "ویژگی‌های تابعی: کلوژرها و ایتراتورها",
    en: "Functional Language Features: Iterators and Closures",
    summary:
      "کلوژرها توابعی هستند که محیط اطراف را می‌گیرند و ایتراتورها ابزار پردازش تنبل دنباله‌ها هستند. ترکیب این دو به سبک تابعی کد راست خوانایی و کارایی می‌دهد.",
    blocks: [
      {
        type: "p",
        text: "کلوژر و ایتراتور دو ابزار محبوب زبان‌های تابعی هستند که راست هم با همان فلسفه «هزینه انتزاع صفر» در زبان گنجانده است: کد نهایی به‌اندازه حلقه دستی سریع است، اما خوانایی کد شما مثل زبان‌های سطح بالا می‌شود. کلوژرها متغیرهای اطراف را قرض می‌گیرند یا با move مالک می‌شوند (FnOnce، FnMut و Fn) و ایتراتورها تنبل‌اند: تا متد مصرف‌کننده‌ای مثل collect اجرا نشود هیچ‌چیز اتفاق نمی‌افتد.",
      },
      { type: "h3", text: "کلوژرها: توابعی که محیط را می‌گیرند" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // سه شکل نوشتن کلوژر:
    let add_one = |x: i32| -> i32 { x + 1 };
    let add_two = |x| x + 2;
    let sum = |x: i32, y: i32| x + y;

    // گرفتن متغیر از محیط اطراف (Capture):
    let base = 10;
    let add_base = |x| x + base;

    // گرفتن تغییرپذیر:
    let mut count = 0;
    let mut bump = || count += 1;

    bump();
    bump();

    println!(
        "{} {} {} {} {count}",
        add_one(1),
        add_two(1),
        sum(2, 3),
        add_base(5)
    );
}`,
      },
      { type: "h3", text: "کلوژر به‌عنوان آرگومان تابع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut names = vec!["مریم", "علی", "زهرا", "بهنام"];
    names.sort_by(|a, b| a.len().cmp(&b.len()));
    println!("{names:?}");

    let empty: Option<&str> = None;
    let fallback = empty.unwrap_or_else(|| "پیش‌فرض");
    println!("{fallback}");
}`,
      },
      { type: "h3", text: "ایتراتورها: پردازش تنبل دنباله‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6];

    let evens: Vec<i32> = numbers
        .iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * 2)
        .collect();

    let sum: i32 = numbers.iter().sum();
    let max = numbers.iter().max();

    println!("{evens:?} {sum} {max:?}");
}`,
      },
      { type: "h3", text: "پیاده‌سازی Iterator سفارشی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Counter {
    count: u32,
}

impl Counter {
    fn new() -> Counter {
        Counter { count: 0 }
    }
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.count < 5 {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}

fn main() {
    let sum: u32 = Counter::new()
        .zip(Counter::new().skip(1))
        .map(|(a, b)| a * b)
        .sum();

    println!("مجموع حاصل‌ضرب‌ها: {sum}");
}`,
      },
    ],
    keyPoints: [
      "کلوژر با |args| بدنه نوشته می‌شود و نوع‌ها اغلب استنتاج می‌شوند",
      "کلوژرها محیط را قرض یا با move مالک می‌شوند",
      "FnOnce / FnMut / Fn نحوه گرفتن محیط را توصیف می‌کنند",
      "ایتراتورها تنبل‌اند و فقط با متدهای مصرف‌کننده اجرا می‌شوند",
      "map و filter و sum ترکیب‌پذیر و بدون هزینه اضافه‌اند",
      "پیاده‌سازی trait Iterator برای هر نوع سفارشی ممکن است",
    ],
  },
  {
    slug: "more-cargo",
    number: 14,
    title: "بیشتر درباره Cargo و Crates.io",
    en: "More about Cargo and Crates.io",
    summary:
      "Cargo فقط build نمی‌کند: پروفایل‌های کامپایل، مستندسازی، انتشار در crates.io و فضاهای کاری چندکریتی را هم مدیریت می‌کند. شناخت این ابزارها نشانه حرفه‌ای شدن است.",
    blocks: [
      {
        type: "p",
        text: "Cargo از یک دستور ساده cargo build خیلی بیشتر دارد: چرخه کامل توسعه، انتشار و نگهداری پکیج را پوشش می‌دهد. crates.io مرکز توزیع پکیج‌های راست است و cargo doc مستندات شما را به‌صورت خودکار از کامنت‌های /// می‌سازد.",
      },
      { type: "h3", text: "پروفایل‌های build" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[profile.dev]
opt-level = 0   # کامپایل سریع، بدون بهینه‌سازی

[profile.release]
opt-level = 3   # بیشترین بهینه‌سازی برای انتشار`,
      },
      { type: "h3", text: "فراداده و انتشار در crates.io" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[package]
name = "my_greeting"
version = "0.1.0"
edition = "2024"
description = "یک کتابخانه کوچک سلام و احوال‌پرسی"
license = "MIT OR Apache-2.0"
repository = "https://github.com/user/my_greeting"`,
      },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo login              # ذخیره توکن API از crates.io/me
cargo publish --dry-run  # آزمایش انتشار بدون ارسال واقعی
cargo publish            # انتشار نسخه در crates.io
cargo yank --vers 0.1.1  # پس گرفتن نسخه خراب از وابستگی‌های جدید`,
      },
      { type: "h3", text: "فضای کاری (Workspace)" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml در ریشه فضای کاری",
        text: `[workspace]
resolver = "2"
members = [
    "adder",    # کریت اجرایی
    "add-one",  # کریت کتابخانه‌ای
]`,
      },
      {
        type: "list",
        items: [
          "cargo add rand — افزودن وابستگی بدون ویرایش دستی Cargo.toml",
          "cargo doc --open — ساخت و باز کردن مستندات HTML پروژه",
          "cargo tree — نمایش درخت وابستگی‌ها",
          "cargo install — نصب فایل اجرایی از crates.io روی سیستم",
          "فضای کاری همه کریت‌ها را با یک Cargo.lock مشترک مدیریت می‌کند",
          "crates داخلی فضای کاری با نام پوشه در dependencies ارجاع می‌شوند",
          "انتشار دائمی است؛ yank نسخه را حذف نمی‌کند و فقط جلوی پروژه‌های جدید را می‌گیرد",
        ],
      },
    ],
    keyPoints: [
      "پروفایل dev سریع کامپایل می‌کند و release بهینه",
      "فراداده کامل در Cargo.toml شرط انتشار است",
      "cargo publish نسخه را دائمی منتشر می‌کند؛ yank فقط جلوی نسخه‌های جدید را می‌گیرد",
      "Workspace چند کریت مرتبط را با یک lock مشترک مدیریت می‌کند",
      "cargo doc مستندات HTML را از کامنت‌های /// می‌سازد",
    ],
  },
  {
    slug: "smart-pointers",
    number: 15,
    title: "اشاره‌گرهای هوشمند",
    en: "Smart Pointers",
    summary:
      "اشاره‌گرهای هوشمند ساختارهایی هستند که علاوه بر اشاره به داده، رفتار اضافه هم دارند: Box برای تخصیص هیپ، Rc برای مالکیت مشترک و RefCell برای تغییرپذیری داخلی. قوانین Deref و Drop این قدرت را ممکن می‌کنند.",
    blocks: [
      {
        type: "p",
        text: "اشاره‌گر معمولی فقط یک آدرس است؛ اشاره‌گر هوشمند یک ساختار است که رفتار دارد: شمارش ارجاع، پاک‌سازی خودکار یا قوانین قرض در زمان اجرا. دو trait پایه این دنیا Deref (برای استفاده مثل نوع هدف) و Drop (برای پاک‌سازی) هستند. ترکیب Rc<RefCell<T>> با تغییرپذیری داخلی (Interior Mutability) پایه ساخت درخت‌ها و گراف‌هاست و برای نخ‌ها به‌جایشان Arc<Mutex<T>> می‌آید.",
      },
      { type: "h3", text: "Box<T>: ساده‌ترین اشاره‌گر هوشمند" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum List {
    Node(i32, Box<List>),
    Nil,
}

use List::{Nil, Node};

fn main() {
    // بدون Box، اندازه enum معلوم نمی‌شد و کامپایل خطا می‌داد
    let list = Node(1, Box::new(Node(2, Box::new(Nil))));

    match list {
        Node(value, _) => println!("اولین مقدار: {value}"),
        Nil => println!("خالی"),
    }
}`,
      },
      { type: "h3", text: "Deref: استفاده مثل نوع هدف" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::ops::Deref;

struct MyBox<T>(T);

impl<T> MyBox<T> {
    fn new(x: T) -> MyBox<T> {
        MyBox(x)
    }
}

impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &T {
        &self.0
    }
}

fn hello(name: &str) {
    println!("سلام {name}");
}

fn main() {
    let m = MyBox::new(String::from("راست"));
    hello(&m); // تبدیل خودکار: MyBox<String> → String → str
}`,
      },
      { type: "h3", text: "Drop: پاک‌سازی خودکار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Resource {
    name: String,
}

impl Drop for Resource {
    fn drop(&mut self) {
        println!("پاک‌سازی: {}", self.name);
    }
}

fn main() {
    let a = Resource {
        name: String::from("A"),
    };
    {
        let b = Resource {
            name: String::from("B"),
        };
        println!("b ساخته شد");
        drop(b); // پاک‌سازی زودهنگام
    }
    println!("پایان main — a همین‌جا پاک می‌شود");
}`,
      },
      { type: "h3", text: "Rc و RefCell: مالکیت مشترک و تغییرپذیری داخلی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let messages = Rc::new(RefCell::new(vec![String::from("سلام")]));

    let a = Rc::clone(&messages);
    let b = Rc::clone(&messages);

    println!("شمارنده مالکان: {}", Rc::strong_count(&messages));

    a.borrow_mut().push(String::from("خداحافظ"));

    println!("{:?}", b.borrow());
}`,
      },
    ],
    keyPoints: [
      "Box<T> داده را در هیپ می‌گذارد؛ برای انواع بازگشتی لازم است",
      "Deref اجازه می‌دهد اشاره‌گر هوشمند مثل نوع هدف استفاده شود",
      "Drop هنگام خروج از دامنه صدا زده می‌شود؛ drop برای پاک‌سازی زودهنگام",
      "Rc<T> چند مالک غیرهم‌رسانی می‌دهد و فقط خواندنی است",
      "RefCell<T> قوانین قرض را به زمان اجرا می‌برد",
      "ترکیب Rc<RefCell<T>> پایه ساختارهای داده به‌اشتراک‌گذاشته است",
      "برای نخ‌ها: Arc<Mutex<T>> جایگزین امن است",
    ],
  },
  {
    slug: "fearless-concurrency",
    number: 16,
    title: "هم‌روندی بدون ترس",
    en: "Fearless Concurrency",
    summary:
      "thread::spawn نخ‌های موازی می‌سازد و join منتظرشان می‌ماند. کانال‌ها پیام را بین نخ‌ها منتقل می‌کنند و Mutex حالت مشترک را محافظت می‌کند — و کامپایلر Data Race را در زمان کامپایل می‌گیرد.",
    blocks: [
      {
        type: "p",
        text: "باگ‌های هم‌روندی وحشتناک‌اند چون غیرقطعی و کم‌تکرارند. شعار راست هم‌روندی بدون ترس است: کامپایلر با همان قوانین مالکیت، از Data Race هم جلوگیری می‌کند. کدی که کامپایل می‌شود، عملاً در نخ‌ها هم ایمن است.",
      },
      { type: "h3", text: "ساختن نخ با thread::spawn" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];

    // move مالکیت داده را به کلوژر می‌برد
    let handles: Vec<_> = data
        .into_iter()
        .map(|n| {
            thread::spawn(move || {
                println!("نخ {n} در حال پردازش");
            })
        })
        .collect();

    for handle in handles {
        handle.join().unwrap();
    }
}`,
      },
      { type: "h3", text: "انتقال داده با Channel" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let messages = ["سلام", "از", "نخ", "جدا"];
        for msg in messages {
            tx.send(msg).unwrap();
        }
    });

    // rx مثل یک ایتراتور عمل می‌کند تا فرستنده بسته شود
    for received in rx {
        println!("دریافت: {received}");
    }
}`,
      },
      {
        type: "p",
        text: "کانال‌ها مدل «انتقال مالکیت با پیام» را پیاده می‌کنند: هر مقداری که با send فرستاده می‌شود، مالکش در گیرنده می‌شود. mpsc مخفف Multiple Producer, Single Consumer است — چند فرستنده، یک گیرنده. وقتی همه فرستنده‌ها بسته شوند، حلقه روی گیرنده تمام می‌شود.",
      },
      { type: "h3", text: "اشتراک حالت با Mutex و Arc" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("نتیجه: {}", *counter.lock().unwrap());
}`,
      },
      {
        type: "list",
        items: [
          "Send یعنی انتقال مالکیت یک نوع بین نخ‌ها امن است",
          "Sync یعنی ارجاع اشتراکی (&T) بین نخ‌ها امن است",
          "Rc هر دو را پیاده نمی‌کند؛ نسخه نخ‌پذیر آن Arc است",
          "Mutex به‌تنهایی مالکیت را می‌برد؛ با Arc<Mutex<T>> هم‌رسانی می‌شود",
          "guard قفل با خروج از دامنه آزاد می‌شود؛ deadlock با نگه‌داشتنش رخ می‌دهد",
          "Data Race در راست خطای کامپایل است، نه باگ زمان اجرا",
        ],
      },
    ],
    keyPoints: [
      "کلوژرهای thread::spawn معمولاً به move نیاز دارند",
      "mpsc چند فرستنده و یک گیرنده دارد",
      "بسته شدن فرستنده‌ها، حلقه گیرنده را تمام می‌کند",
      "Mutex::lock یک guard می‌دهد که با خروج آزاد می‌شود",
      "Arc شمارنده ارجاع اتمی برای هم‌رسانی بین نخ‌هاست",
      "Send و Sync دو trait ایمنی هم‌روندی‌اند",
    ],
  },
  {
    slug: "async-await",
    number: 17,
    title: "Async و Await در Rust",
    en: "Async and Await in Rust",
    summary:
      "async/await هم‌روندی سبک و مشارکتی می‌دهد: تسک‌ها روی تعداد کم نخ خوابیده و بیدار می‌شوند. راست Future ها را تنبل تعریف می‌کند و برای اجرا به Runtime ای مثل tokio نیاز دارد.",
    blocks: [
      {
        type: "p",
        text: "برخلاف زبان‌هایی مثل Go که هم‌روندی سبک را در زبان دارند، در راست فقط مختصات async/await در زبان است و اجرا به Runtime واگذار می‌شود. Future در راست تنبل است: تا await نشود هیچ‌چیز اجرا نمی‌شود. آداپتور #[tokio::main] یک main معمولی می‌سازد که Runtime را راه‌اندازی می‌کند و tokio::spawn تسکی مستقل با JoinHandle می‌دهد.",
      },
      { type: "h3", text: "راه‌اندازی" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
tokio = { version = "1", features = ["full"] }`,
      },
      { type: "h3", text: "اولین برنامه async" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::time::Duration;

#[tokio::main]
async fn main() {
    let task = tokio::spawn(async {
        tokio::time::sleep(Duration::from_millis(200)).await;
        2 + 2
    });

    println!("کارها موازی پیش می‌روند");

    let result = task.await.unwrap();
    println!("نتیجه تسک: {result}");
}`,
      },
      { type: "h3", text: "اجرای هم‌زمان چند آینده" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use tokio::time::{sleep, Duration};

async fn download(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("{name} کامل شد")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(
        download("فایل۱", 300),
        download("فایل۲", 150),
    );

    println!("{a} — {b}");
}`,
      },
      { type: "h3", text: "انتخاب اولین آماده با select!" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use tokio::time::{sleep, Duration};

async fn slow_work() {
    sleep(Duration::from_secs(5)).await;
}

#[tokio::main]
async fn main() {
    tokio::select! {
        _ = slow_work() => println!("کار پیش از مهلت تمام شد"),
        _ = sleep(Duration::from_millis(500)) => println!("مهلت تمام شد!"),
    }
}`,
      },
    ],
    keyPoints: [
      "async fn یک Future تنبل برمی‌گرداند؛ تا await نشود اجرا نمی‌شود",
      "اجرای Future ها نیاز به Runtime دارد؛ tokio محبوب‌ترین است",
      "tokio::spawn تسک را روی Runtime موازی می‌کند",
      "tokio::join! چند آینده را هم‌زمان پیش می‌برد",
      "select! هر آینده‌ای که اول تمام شود را برمی‌دارد",
      "بدنه async برای جابه‌جایی بین نخ‌ها باید Send باشد",
    ],
  },
  {
    slug: "patterns-matching",
    number: 18,
    title: "الگوها و تطبیق",
    en: "Patterns and Matching",
    summary:
      "الگوها فقط مخصوص match نیستند: در let، حلقه for، پارامتر تابع و if let هم کار می‌کنند. جداسازی ساختارها، بازه‌ها، گاردها و اتصال @ را در این فصل می‌آموزیم.",
    blocks: [
      {
        type: "p",
        text: "الگو (Pattern) یک گرامر کوچک و قدرتمند برای مقایسه مقادیر با شکل‌هاست. همه‌جای راست حضور دارد: بازوهای match، حاشیه let، پارامتر کلوژر، حلقه for، if let و while let. الگوهای پیچیده کد پردازش داده را خوانا و ایمن می‌کنند.",
      },
      { type: "h3", text: "جداسازی (Destructuring)" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Point {
    x: i32,
    y: i32,
}

enum Shape {
    Circle { radius: f64 },
    Rect(Point, Point),
}

fn main() {
    let p = Point { x: 3, y: -2 };

    let Point { x, y } = p;
    println!("x: {x}، y: {y}");

    let shape = Shape::Rect(Point { x: 0, y: 0 }, Point { x: 4, y: 4 });

    match shape {
        Shape::Circle { radius } => println!("دایره با شعاع {radius}"),
        Shape::Rect(p1, p2) => {
            let Point { x: x1, y: y1 } = p1;
            let Point { x: x2, y: y2 } = p2;
            println!("مستطیل از ({x1},{y1}) تا ({x2},{y2})");
        }
    }
}`,
      },
      { type: "h3", text: "بازه‌ها، گاردها و اتصال @" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let num = 15;

    match num {
        1..=5 => println!("بین ۱ تا ۵"),
        6..=10 => println!("بین ۶ تا ۱۰"),
        n if n % 2 == 0 => println!("عدد زوج بزرگ"),
        n @ 11..=20 => println!("متوسط: {n}"),
        _ => println!("چیز دیگر"),
    }

    let msg = match num {
        2 | 3 | 5 | 7 => "عدد اول کوچک",
        _ => "عدد اول نیست",
    };
    println!("{msg}");
}`,
      },
      { type: "h3", text: "تطبیق الگوهای تو در تو" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[derive(Debug)]
enum State {
    Idle,
    Running(u32),
    Failed(String),
}

fn describe(state: &State) -> String {
    match state {
        State::Idle => String::from("بی‌کار"),
        State::Running(step) if *step < 10 => format!("در گام {step}"),
        State::Running(step) => format!("در گام زیاد: {step}"),
        State::Failed(reason) => format!("شکست: {reason}"),
    }
}

fn main() {
    println!("{}", describe(&State::Running(3)));
    println!("{}", describe(&State::Running(42)));

    let maybe: Option<State> = Some(State::Running(3));
    match maybe {
        Some(State::Running(n)) => println!("در حال اجرا با گام {n}"),
        Some(other) => println!("حالت دیگر: {other:?}"),
        None => println!("هیچ حالتی"),
    }
}`,
      },
      {
        type: "list",
        items: [
          "الگوهای irrefutable مثل اتصال متغیر همیشه تطبیق می‌یابند و let می‌پذیردشان",
          "الگوهای refutable مثل Some(x) ممکن است تطبیق نیابند؛ جایشان if let و match است",
          "در الگو می‌توان ساختار، تاپل و enum تو در تو را هم‌زمان باز کرد",
          "گارد شرطی بعد از الگو، بازو را مشروط می‌کند",
          "n @ بازه یا or-pattern مقدار تطبیق‌یافته را به نام می‌بندد",
          "_ همه‌چیز را تطبیق می‌دهد اما مقدار را نمی‌بندد",
        ],
      },
    ],
    keyPoints: [
      "الگوها در match، let، if let، while let و for کار می‌کنند",
      "let فقط الگوی irrefutable می‌پذیرد",
      "if let و while let برای الگوهای refutable ساخته شده‌اند",
      "جداسازی تو در تو با یک الگو ممکن است",
      "گارد match شرط اضافه روی بازو می‌گذارد",
      "الگوی n @ مقدار را به نام می‌بندد",
    ],
  },
  {
    slug: "advanced-features",
    number: 19,
    title: "ویژگی‌های پیشرفته",
    en: "Advanced Features",
    summary:
      "در عمق راست: بلوک‌های unsafe و اشاره‌گرهای خام، trait های پیشرفته با انواع وابسته، الگوی newtype، نام مستعار انواع و سیستم ماکرو. این ابزارها قدرت و مسئولیت بیشتری می‌دهند.",
    blocks: [
      {
        type: "p",
        text: "مطمئن‌ترین بخش راست همان بخشی است که امنیتش کامپایلر اثبات می‌کند؛ اما بعضی کارها — از FFI تا پیاده‌سازی ساختارهای داده خاص — نیاز به ناحیه‌های ناامن دارند. unsafe یعنی «من مسئولیت این تضمین‌ها را شخصاً بر عهده می‌گیرم»، نه اینکه قوانین لغو شده‌اند.",
      },
      { type: "h3", text: "unsafe و اشاره‌گرهای خام" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut num = 5;

    // اشاره‌گر خام — امکان نقض قوانین مالکیت
    let r1 = &num as *const i32;
    let r2 = &mut num as *mut i32;

    unsafe {
        println!("r1: {}", *r1);
        *r2 = 10;
        println!("r2: {}", *r2);
    }
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::atomic::{AtomicU32, Ordering};

static COUNTER: AtomicU32 = AtomicU32::new(0);

unsafe fn add_to_counter(n: u32) {
    // تابع ناامن یعنی caller باید تضمین‌ها را بدهد
    COUNTER.fetch_add(n, Ordering::SeqCst);
}

fn main() {
    unsafe {
        add_to_counter(3);
        add_to_counter(4);
    }
    println!("شمارنده: {}", COUNTER.load(Ordering::SeqCst));
}`,
      },
      { type: "h3", text: "trait های پیشرفته" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::ops::Add;

#[derive(Debug, Copy, Clone)]
struct Millimeters(u32);
#[derive(Debug, Copy, Clone)]
struct Meters(u32);

impl Add<Meters> for Millimeters {
    type Output = Millimeters;

    fn add(self, other: Meters) -> Millimeters {
        Millimeters(self.0 + other.0 * 1000)
    }
}

trait Container {
    type Item; // نوع وابسته به جای پارامتر جنریک

    fn get(&self, index: usize) -> Option<&Self::Item>;
}

fn main() {
    let a = Millimeters(500);
    let b = Meters(2);
    let c = a + b;
    println!("{c:?}"); // ۲۵۰۰ میلی‌متر
}`,
      },
      { type: "h3", text: "ماکروهای اعلانی با macro_rules!" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `macro_rules! map_values {
    ( $( $k:expr => $v:expr ),* $(,)? ) => {
        {
            let mut m = ::std::collections::HashMap::new();
            $(
                m.insert($k, $v);
            )*
            m
        }
    };
}

fn main() {
    let scores = map_values! {
        "آبی" => 10,
        "زرد" => 50,
    };

    println!("{scores:?}");
}`,
      },
      {
        type: "p",
        text: "ماکروها در زمان کامپایل کد تولید می‌کنند و تنها ابزاری هستند که تعداد آرگومان متغیر می‌پذیرند. الگوی تکرار $( $x ),* عناصر جداشده با کاما را می‌پوشاند. برای کارهای پیچیده‌تر مثل derive های سفارشی، ماکروهای رویه‌ای (proc macro) روی توکن‌های کد کار می‌کنند. ابزارهای دیگر این فصل: newtype برای سیمانتیک جدید روی نوع موجود، type alias برای خوانایی و never type برای توابعی که هرگز برنمی‌گردند.",
      },
    ],
    keyPoints: [
      "unsafe پنج توان اضافه می‌دهد: deref اشاره‌گر خام، FFI، static mut و مشابه‌ها",
      "ناحیه ناامن را کوچک نگه دارید و با اینترفیس امن بپوشانید",
      "type Item نوع وابسته، جایگزین تمیز پارامتر جنریک در trait های تک‌مقداری است",
      "newtype الگوی ساخت نوع معنادار روی نوع موجود است",
      "macro_rules! بازنویسی کد در زمان کامپایل با تطبیق الگو",
      "ماکروهای رویه‌ای برای derive های سفارشی و DSL ها",
    ],
  },
  {
    slug: "final-project-web-server",
    number: 20,
    title: "پروژه نهایی: ساخت وب‌سرور چندنخی",
    en: "Final Project: Building a Multithreaded Web Server",
    summary:
      "پروژه نهایی کتاب: وب‌سرور TCP که با TcpListener درخواست‌ها را می‌پذیرد و با یک استخر نخ واقعی پاسخ می‌دهد. از کانال و Arc برای توزیع کار و از Drop برای خاموشی منظم استفاده می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "در این پروژه نهایی همه مفاهیم کتاب جمع می‌شوند: مالکیت، کلوژرها، trait ها، نخ‌ها، کانال و Arc. وب‌سروری می‌سازیم که فقط با کتابخانه استاندارد کار می‌کند، درخواست HTTP را می‌خواند و پاسخ مناسب می‌دهد — و به‌جای نخ برای هر اتصال، از استخر نخ محدود استفاده می‌کنیم.",
      },
      { type: "h3", text: "گوش دادن به TCP" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::io::{Read, Write};
use std::net::TcpListener;

fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

    for stream in listener.incoming() {
        let mut stream = stream.unwrap();
        let mut buffer = [0; 512];
        stream.read(&mut buffer).unwrap();

        let response =
            "HTTP/1.1 200 OK\\r\\nContent-Length: 12\\r\\n\\r\\nHello world!";
        stream.write_all(response.as_bytes()).unwrap();
        stream.flush().unwrap();
    }
}`,
      },
      { type: "h3", text: "پاسخ متفاوت به مسیرها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::io::{Read, Write};
use std::net::TcpStream;

fn handle_connection(mut stream: TcpStream) {
    let mut buffer = [0; 1024];
    stream.read(&mut buffer).unwrap();

    let get = b"GET / HTTP/1.1\\r\\n";

    let (status_line, contents) = if buffer.starts_with(get) {
        ("200 OK", "<h1>سلام!</h1>")
    } else {
        ("404 NOT FOUND", "<h1>پیدا نشد</h1>")
    };

    let response = format!(
        "HTTP/1.1 {status_line}\\r\\nContent-Length: {}\\r\\n\\r\\n{contents}",
        contents.len()
    );

    stream.write_all(response.as_bytes()).unwrap();
    stream.flush().unwrap();
}`,
      },
      { type: "h3", text: "استخر نخ‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `use std::sync::{mpsc, Arc, Mutex};
use std::thread;

type Job = Box<dyn FnOnce() + Send + 'static>;

enum Message {
    NewJob(Job),
    Terminate,
}

struct Worker {
    id: usize,
    handle: Option<thread::JoinHandle<()>>,
}

struct ThreadPool {
    workers: Vec<Worker>,
    sender: Option<mpsc::Sender<Message>>,
}

impl ThreadPool {
    fn new(size: usize) -> ThreadPool {
        let (sender, receiver) = mpsc::channel();
        let receiver = Arc::new(Mutex::new(receiver));

        let workers = (0..size)
            .map(|id| Worker::new(id, Arc::clone(&receiver)))
            .collect();

        ThreadPool {
            workers,
            sender: Some(sender),
        }
    }

    fn execute<F>(&self, f: F)
    where
        F: FnOnce() + Send + 'static,
    {
        self.sender
            .as_ref()
            .unwrap()
            .send(Message::NewJob(Box::new(f)))
            .unwrap();
    }
}

impl Drop for ThreadPool {
    fn drop(&mut self) {
        drop(self.sender.take());

        for worker in &self.workers {
            if let Some(handle) = worker.handle.take() {
                handle.join().unwrap();
            }
        }
    }
}

impl Worker {
    fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Message>>>) -> Worker {
        let handle = thread::spawn(move || loop {
            let message = receiver.lock().unwrap().recv();

            match message {
                Ok(Message::NewJob(job)) => {
                    println!("نخ {id} کار گرفت");
                    job();
                }
                Ok(Message::Terminate) | Err(_) => {
                    println!("نخ {id} خداحافظ");
                    break;
                }
            }
        });

        Worker {
            id,
            handle: Some(handle),
        }
    }
}`,
      },
      { type: "h3", text: "اتصال همه‌چیز و خاموشی منظم" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::net::{TcpListener, TcpStream};

// handle_connection و ThreadPool از بخش‌های قبل

fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
    let pool = ThreadPool::new(4);

    for stream in listener.incoming().take(3) {
        let stream: TcpStream = stream.unwrap();
        pool.execute(|| {
            handle_connection(stream);
        });
    }

    println!("خاموشی منظم — انتظار برای پایان نخ‌ها");
}`,
      },
    ],
    keyPoints: [
      "TcpListener::bind و incoming حلقه پذیرش اتصال است",
      "پاسخ HTTP باید هدر Content-Length درست داشته باشد",
      "استخر نخ با mpsc و Arc<Mutex<Receiver>> ساخته می‌شود",
      "کارها به‌صورت Box<dyn FnOnce + Send> بین نخ‌ها پخش می‌شوند",
      "پیام Terminate و پیاده‌سازی Drop خاموشی منظم می‌دهد",
      "محدود کردن تعداد نخ‌ها جلوی حملات اشباع را می‌گیرد",
    ],
  },
];
