/**
 * محتوای «Rust by Example» — به‌صورت بومی و کامل داخل سایت.
 * ساختار فصل‌ها مطابق نسخه رسمی doc.rust-lang.org/rust-by-example است.
 */

import type { ExampleChapter } from "@/data/types";

export const exampleChapters: ExampleChapter[] = [
  {
    slug: "hello-world",
    number: 1,
    title: "Hello World",
    en: "Hello World",
    intro:
      "کوچک‌ترین برنامه ممکن: چاپ یک خط با ماکرو println!. در همین فصل کوچک، فرمت‌دهی خروجی و انواع کامنت‌ها را هم می‌بینیم.",
    blocks: [
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    println!("سلام دنیا!");
}`,
      },
      { type: "h3", text: "فرمت‌دهی خروجی" },
      {
        type: "code",
        lang: "rust",
        title: "الگوهای پرکاربرد println!",
        text: `fn main() {
    // جای‌گذاری موقعیتی با شماره:
    println!("{0}، این {1} است. {1}؟ بله {1}!", "آلیس", "باب");

    // جای‌گذاری نام‌دار:
    println!("{name} نمره {score} گرفت", name = "سارا", score = 100);

    // هم‌ترازی و پر کردن با صفر:
    println!("{:>8} | {:<8}", "راست", "چپ");
    println!("{:08.2}", 3.14159);

    // نمایش دودویی و دیباگ ساختارها:
    println!("{:b}", 5);
    println!("{:?}", (1, 2, "سه"));
}`,
      },
      { type: "h3", text: "کامنت‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "سه نوع کامنت",
        text: `// کامنت تک‌خطی

/* کامنت چندخطی
   که تا اینجا ادامه دارد */

/// کامنت مستند: با cargo doc به HTML تبدیل می‌شود
fn documented() {}

fn main() {
    documented();
}`,
      },
    ],
  },
  {
    slug: "primitives",
    number: 2,
    title: "انواع اولیه",
    en: "Primitives",
    intro:
      "انواع داده پایه راست: صحیح علامت‌دار و بی‌علامت، اعشاری، بولی و کاراکتر؛ به‌همراه تاپل، آرایه با طول ثابت و اسلایس.",
    blocks: [
      { type: "h3", text: "اعداد و عملگرها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let sum = 5 + 10;
    let difference = 95.5 - 4.3;
    let product = 4 * 30;
    let quotient = 56.7 / 32.2;
    let truncated = -5 / 3; // تقسیم صحیح: -1
    let remainder = 43 % 7;

    // زیرخط برای خوانایی و پسوندهای عددی:
    let million = 1_000_000;
    let hex = 0xff;
    let octal = 0o77;
    let binary = 0b1111_0000;
    let byte = b'A'; // u8

    println!("{sum} {difference} {product} {quotient} {truncated} {remainder}");
    println!("{million} {hex} {octal} {binary} {byte}");
}`,
      },
      { type: "h3", text: "تاپل‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let long_tuple = (1u8, 2u16, 3u32, 'a', true);
    println!("اولین عضو: {}", long_tuple.0);

    // تاپل تو در تو و دسترسی زنجیره‌ای:
    let nested = ((1, 2), (3, 4));
    println!("دو/دو: {}", nested.1.1);

    // جداسازی (Destructuring):
    let (a, b) = (1, 2);
    println!("{a} {b}");
}`,
      },
      { type: "h3", text: "آرایه و اسلایس" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn analyze_slice(arr: &[i32]) {
    println!(
        "اولین: {} آخرین: {} طول: {}",
        arr[0],
        arr[arr.len() - 1],
        arr.len()
    );
}

fn main() {
    // آرایه طول ثابت دارد و روی پشته زندگی می‌کند:
    let xs: [i32; 5] = [1, 2, 3, 4, 5];
    let zeros = [0; 10];

    analyze_slice(&xs);
    analyze_slice(&xs[1..4]); // اسلایس: نمای ارجاعی به بخشی از آرایه
    println!("{} {}", zeros.len(), xs.len());
}`,
      },
    ],
  },
  {
    slug: "custom-types",
    number: 3,
    title: "انواع سفارشی",
    en: "Custom Types",
    intro:
      "ساخت نوع‌های خودی: ساختارها با متد، enum ها با داده در هر واریانت، و ثابت‌های static و const با نام مستعار انواع.",
    blocks: [
      { type: "h3", text: "ساختار و متد" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Person {
    name: String,
    age: u8,
}

impl Person {
    fn greet(&self) -> String {
        format!("سلام، من {} هستم و {} سال دارم", self.name, self.age)
    }
}

fn main() {
    let peter = Person {
        name: String::from("پدرام"),
        age: 27,
    };

    println!("{}", peter.greet());
}`,
      },
      { type: "h3", text: "enum با داده" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum WebEvent {
    PageLoad,
    PageUnload,
    KeyPress(char),
    Paste(String),
    Click { x: i64, y: i64 },
}

fn inspect(event: WebEvent) {
    match event {
        WebEvent::PageLoad => println!("صفحه بارگذاری شد"),
        WebEvent::PageUnload => println!("صفحه تخلیه شد"),
        WebEvent::KeyPress(c) => println!("کلید «{c}» فشرده شد"),
        WebEvent::Paste(text) => println!("متن چسبانده شد: {text}"),
        WebEvent::Click { x, y } => println!("کلیک در ({x}, {y})"),
    }
}

fn main() {
    let pressed = WebEvent::KeyPress('x');
    inspect(pressed);
    inspect(WebEvent::Click { x: 20, y: 80 });
}`,
      },
      { type: "h3", text: "static، const و نام مستعار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `static LANGUAGE: &str = "Rust";
const THRESHOLD: i32 = 10;

type Numeric = i32; // نام مستعار نوع

fn is_big(n: Numeric) -> bool {
    n > THRESHOLD
}

fn main() {
    println!("زبان: {LANGUAGE}");
    println!("{} بزرگ است؟ {}", THRESHOLD, is_big(THRESHOLD));
}`,
      },
    ],
  },
  {
    slug: "variable-bindings",
    number: 4,
    title: "اتصال متغیرها",
    en: "Variable Bindings",
    intro:
      "اتصال متغیر با let: تغییرپذیری به‌صورت پیش‌فرض خاموش است، سایه‌زنی اتصال جدید می‌سازد و اعلام بدون مقداردهی اولیه هم ممکن است.",
    blocks: [
      { type: "h3", text: "تغییرپذیری و سایه‌زنی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let _immutable_binding = 1;
    let mut mutable_binding = 1;

    mutable_binding += 1; // فقط چون mut است مجاز است

    // سایه‌زنی: اتصال جدید با همان نام و حتی نوع دیگر
    let shadowed = 42;
    let shadowed = shadowed + 1;
    let shadowed = "حالا یک رشته است";

    println!("{mutable_binding} {shadowed}");
}`,
      },
      { type: "h3", text: "دامنه" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let outer = 1;

    {
        let outer = 2; // سایه‌زنی داخل بلوک
        println!("داخل: {outer}");
    } // اتصال داخلی اینجا تمام می‌شود

    println!("بیرون: {outer}");
}`,
      },
      { type: "h3", text: "const و اعلام بدون مقدار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `const CONSTANT: i32 = 100;

fn main() {
    let x;

    // متغیر اعلام می‌شود و بعداً مقدار می‌گیرد؛
    // استفاده پیش از مقداردهی خطای کامپایل است
    x = 5;

    println!("{x} {CONSTANT}");
}`,
      },
    ],
  },
  {
    slug: "types",
    number: 5,
    title: "انواع",
    en: "Types",
    intro:
      "سیستم نوع راست: تبدیل صریح با as و رفتار سرریز، پسوندهای عددی روی literal ها و استنتاج نوع که حاشیه‌نویسی را کم می‌کند.",
    blocks: [
      { type: "h3", text: "تبدیل با as و سرریز" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let decimal = 65.4321_f32;

    let integer = decimal as u8; // برش اعشار: 65
    let character = integer as char; // 'A'

    println!("{decimal} → {integer} → {character}");

    // سرریز در as رفتار مشخص دارد: باقیمانده مد ۲۵۶
    println!("1000 as u8 → {}", 1000 as u8);
}`,
      },
      { type: "h3", text: "نوع‌گذاری literal ها و استنتاج" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    type Speed = u32; // نام مستعار نوع

    let suffixed = 42i32; // پسوند نوع
    let speed: Speed = 120;
    let f2 = 1.0; // بدون پسوند: f64 پیش‌فرض

    let elem = 5u8;
    let mut vec = Vec::new();
    vec.push(elem); // نوع وکتور از elem استنتاج می‌شود

    println!("{suffixed} {speed} {f2} {vec:?}");
}`,
      },
    ],
  },
  {
    slug: "conversion",
    number: 6,
    title: "تبدیل",
    en: "Conversion",
    intro:
      "تبدیل بین انواع با trait های استاندارد: From و Into برای تبدیل مطمئن، TryFrom و TryInto برای تبدیل‌های شکست‌پذیر و FromStr برای پارس رشته.",
    blocks: [
      { type: "h3", text: "From و Into" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::convert::From;

#[derive(Debug)]
struct Number {
    value: i32,
}

impl From<i32> for Number {
    fn from(item: i32) -> Self {
        Number { value: item }
    }
}

fn main() {
    let num = Number::from(30);
    println!("{num:?}");

    // Into به‌صورت خودکار وقتی From پیاده شده باشد:
    let int = 5;
    let num2: Number = int.into();
    println!("{num2:?}");
}`,
      },
      { type: "h3", text: "TryFrom و TryInto" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::convert::{TryFrom, TryInto};

#[derive(Debug, PartialEq)]
struct EvenNumber(i32);

impl TryFrom<i32> for EvenNumber {
    type Error = ();

    fn try_from(value: i32) -> Result<Self, Self::Error> {
        if value % 2 == 0 {
            Ok(EvenNumber(value))
        } else {
            Err(())
        }
    }
}

fn main() {
    assert_eq!(EvenNumber::try_from(8), Ok(EvenNumber(8)));
    assert_eq!(EvenNumber::try_from(5), Err(()));

    let result: Result<EvenNumber, ()> = 5i32.try_into();
    assert_eq!(result, Err(()));

    // تبدیل عددی شکست‌پذیر:
    let below_zero: Result<i16, _> = (-300).try_into();
    println!("{below_zero:?}");
}`,
      },
      { type: "h3", text: "ToString و FromStr" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt;
use std::str::FromStr;

struct Circle {
    radius: i32,
}

impl fmt::Display for Circle {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "دایره با شعاع {}", self.radius)
    }
}

impl FromStr for Circle {
    type Err = ();

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        let parts: Vec<&str> = s.split(':').collect();
        if parts.len() == 2 && parts[0] == "circle" {
            if let Ok(r) = parts[1].parse::<i32>() {
                return Ok(Circle { radius: r });
            }
        }
        Err(())
    }
}

fn main() {
    let circle = Circle { radius: 6 };
    println!("{}", circle.to_string()); // با Display

    let parsed: Circle = "circle:5".parse().unwrap(); // با FromStr
    println!("{}", parsed.radius);
}`,
      },
    ],
  },
  {
    slug: "expressions",
    number: 7,
    title: "عبارت‌ها",
    en: "Expressions",
    intro:
      "تقریباً همه‌چیز در راست عبارت است و مقدار می‌دهد: بلوک‌ها، if ها و حتی break. فقط گزاره‌هایی مثل let مقداری به بیرون نمی‌دهند.",
    blocks: [
      { type: "h3", text: "بلوک به‌عنوان عبارت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let x = 5u32;

    let y = {
        let x_squared = x * x;
        let x_cube = x_squared * x;
        x_cube + x_squared + x // بدون سمی‌کولن: مقدار بلوک
    };

    let z = {
        2 * x; // با سمی‌کولن: مقدار بلوک () می‌شود
    };

    println!("x: {x}، y: {y}، z: {z:?}");
}`,
      },
      { type: "h3", text: "گزاره let" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // let یک گزاره است و نمی‌توان مقدارش را به متغیر داد:
    // let v = let a = 0; // خطای کامپایل

    // اما عبارت‌ها مقدار می‌دهند:
    let n = {
        let a = 2;
        a * 10
    };

    println!("{n}");
}`,
      },
      { type: "h3", text: "if و loop با مقدار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let size = if 3 > 2 { "بزرگ" } else { "کوچک" };

    let found = loop {
        break 7 * 7;
    };

    println!("{size} {found}");
}`,
      },
    ],
  },
  {
    slug: "flow-control",
    number: 8,
    title: "کنترل جریان",
    en: "Flow of Control",
    intro:
      "ساختارهای تصمیم و تکرار: if/else، حلقه loop با برچسب و مقدار، while و for، و ابزارهای تطبیق یعنی match، if let و while let.",
    blocks: [
      { type: "h3", text: "if / else و if به‌عنوان عبارت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let n = 5;

    if n < 0 {
        println!("منفی");
    } else if n > 0 {
        println!("مثبت");
    } else {
        println!("صفر");
    }

    // if یک عبارت است؛ بازوها هم‌نوع باید باشند:
    let big = if n > 10 { true } else { false };
    println!("{big}");
}`,
      },
      { type: "h3", text: "حلقه‌ها: loop، برچسب، while و for" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut count = 0u32;

    // برچسب برای خروج از حلقه بیرونی:
    'counting: loop {
        println!("count = {count}");

        let mut remaining = 10;

        loop {
            if remaining == 9 {
                break;
            }
            if count == 2 {
                break 'counting;
            }
            remaining -= 1;
        }

        count += 2;
    }

    // break می‌تواند مقدار برگرداند:
    let result = loop {
        count += 1;
        if count == 10 {
            break count * 2;
        }
    };

    let mut n = 1;
    while n < 100 {
        n *= 2;
    }

    for i in 0..5 {
        print!("{i} ");
    }

    println!("| {result} | {n}");
}`,
      },
      { type: "h3", text: "match، if let و while let" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let number = 13;

    let text = match number {
        1 => "یک",
        2 | 4 | 6 | 8 => "زوج کوچک",
        13..=19 => "نوجوان",
        _ => "چیز دیگر",
    };

    println!("{text}");

    let optional = Some(7);

    if let Some(i) = optional {
        println!("{i}");
    }

    let mut stack = vec![1, 2, 3];

    while let Some(top) = stack.pop() {
        print!("{top} ");
    }
    println!();
}`,
      },
    ],
  },
  {
    slug: "functions",
    number: 9,
    title: "توابع",
    en: "Functions",
    intro:
      "توابع آزاد و متدهای ساختار، کلوژرهایی که محیط را می‌گیرند، توابع مرتبه‌بالا و توابعی که هرگز برنمی‌گردند.",
    blocks: [
      { type: "h3", text: "توابع و متدها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn is_divisible_by(lhs: u32, rhs: u32) -> bool {
    if rhs == 0 {
        return false; // return زودهنگام
    }
    lhs % rhs == 0 // آخرین عبارت = مقدار بازگشتی
}

struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    println!("{}", is_divisible_by(10, 2));
    println!("{}", is_divisible_by(10, 0));

    let rect = Rectangle {
        width: 5,
        height: 10,
    };
    println!("{}", rect.area());
}`,
      },
      { type: "h3", text: "کلوژرها و گرفتن محیط" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let color = String::from("قرمز");

    // کلوژر متغیر بیرونی را قرض می‌گیرد:
    let print_with_color = || println!("{color}");
    print_with_color();

    // move: مالکیت به کلوژر منتقل می‌شود:
    let consume = move || println!("مالکیت با من: {color}");
    consume();
    // println!("{color}"); // خطا: color منتقل شده است
}`,
      },
      { type: "h3", text: "توابع مرتبه‌بالا و واگرا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn exit_early() -> ! {
    std::process::exit(1);
}

fn apply(f: fn(i32) -> i32, x: i32) -> i32 {
    f(x) + f(x)
}

fn main() {
    let double = |x| x * 2;

    println!("{}", apply(double, 3));
    println!("{}", apply(|x| x + 1, 3));

    // نوع ! با هر نوعی سازگار است:
    let value = 42;
    let result = if value == 42 { "پیدا شد" } else { exit_early() };
    println!("{result}");
}`,
      },
    ],
  },
  {
    slug: "modules",
    number: 10,
    title: "ماژول‌ها",
    en: "Modules",
    intro:
      "سازمان‌دهی کد با ماژول‌ها: دیداری‌بودن توابع و فیلدها، آوردن مسیرها با use و self، و جداسازی ماژول‌ها در فایل‌های جدا.",
    blocks: [
      { type: "h3", text: "دیداری‌بودن توابع و فیلدها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `mod my {
    // فیلد خصوصی: فقط از داخل ماژول my دسترس‌پذیر
    pub struct ClosedBox<T> {
        contents: T,
    }

    // فیلد عمومی:
    pub struct OpenBox<T> {
        pub contents: T,
    }

    impl<T> ClosedBox<T> {
        pub fn new(contents: T) -> ClosedBox<T> {
            ClosedBox { contents }
        }
    }
}

pub fn public_function() {
    println!("تابع عمومی");
}

fn main() {
    public_function();

    let open = my::OpenBox {
        contents: "کتاب",
    };
    println!("{}", open.contents);

    let closed = my::ClosedBox::new("گنج");
    // println!("{}", closed.contents); // خطا: فیلد خصوصی است
}`,
      },
      { type: "h3", text: "use، self و super" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `mod outer {
    pub mod inner {
        pub fn function() {
            println!("تابع داخل inner");
        }
    }
}

fn main() {
    use self::outer::inner::function;
    function();

    use crate::outer::inner;
    inner::function();
}`,
      },
      { type: "h3", text: "جداسازی در فایل‌های جدا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `mod split;

fn main() {
    split::function();
}

// محتوای src/split.rs:
// pub fn function() {
//     println!("از فایل جداگانه صدا زده شدم");
// }`,
      },
    ],
  },
  {
    slug: "crates",
    number: 11,
    title: "کریت‌ها",
    en: "Crates",
    intro:
      "یک پکیج می‌تواند هم‌زمان کریت کتابخانه‌ای و کریت اجرایی داشته باشد: lib.rs برای کتابخانه و main.rs برای فایل اجرایی که از آن استفاده می‌کند.",
    blocks: [
      { type: "h3", text: "ساختار کریت" },
      {
        type: "code",
        lang: "text",
        title: "درخت پوشه‌ها",
        text: `my_crate/
├── Cargo.toml
└── src/
    ├── lib.rs              # ریشه کریت کتابخانه‌ای
    ├── main.rs             # ریشه کریت اجرایی
    └── my_module/
        ├── mod.rs          # بدنه ماژول my_module
        └── sub_module.rs   # زیرماژول my_module::sub_module`,
      },
      { type: "h3", text: "کریت با بخش کتابخانه‌ای و اجرایی" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub mod my_module;

pub fn public_function() {
    println!("تابع عمومی کریت");
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use my_crate::my_module::function;
use my_crate::public_function;

fn main() {
    public_function();
    function();
}`,
      },
      {
        type: "p",
        text: "قرارداد mod.rs می‌گوید بدنه ماژول my_module را می‌توان در src/my_module/mod.rs نوشت یا هم‌تراز آن در src/my_module.rs؛ زیرماژول‌ها در پوشه my_module قرار می‌گیرند. cargo run کریت اجرایی را اجرا می‌کند و cargo test تست‌های هر دو را.",
      },
    ],
  },
  {
    slug: "cargo",
    number: 12,
    title: "کارگو",
    en: "Cargo",
    intro:
      "Cargo ساخت، تست و انتشار را مدیریت می‌کند: وابستگی‌ها در Cargo.toml، قرارداد پوشه‌های پروژه و تست‌های یکپارچه با کریت کتابخانه‌ای.",
    blocks: [
      { type: "h3", text: "وابستگی‌ها در Cargo.toml" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[package]
name = "my_project"
version = "0.1.0"
edition = "2024"

[dependencies]
rand = "0.8"
serde = { version = "1.0", features = ["derive"] }

[dev-dependencies]
pretty_assertions = "1.4"`,
      },
      { type: "h3", text: "قراردادهای پروژه" },
      {
        type: "code",
        lang: "text",
        title: "ساختار پوشه‌ها",
        text: `my_project/
├── Cargo.toml
├── src/
│   ├── main.rs        # نقطه ورود باینری
│   └── lib.rs         # منطق کتابخانه‌ای
├── tests/             # تست‌های یکپارچه
├── examples/          # نمونه‌های استفاده
└── benches/           # بنچمارک‌ها`,
      },
      { type: "h3", text: "تست در پروژه Cargo" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_add() {
        assert_eq!(add(2, 3), 5);
    }
}`,
      },
    ],
  },
  {
    slug: "attributes",
    number: 13,
    title: "attribute ها",
    en: "Attributes",
    intro:
      "attribute ها فراداده‌ای برای کامپایلرند: هشدارها را خاموش می‌کنند، نشانه‌گذاری سطح کریت دارند و کامپایل شرطی با cfg ممکن می‌کنند.",
    blocks: [
      { type: "h3", text: "dead_code" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn unused_function() {} // هشدار: dead_code

#[allow(dead_code)]
fn tolerated_unused() {} // بدون هشدار

fn main() {
    println!("برنامه فقط این را اجرا می‌کند");
}`,
      },
      { type: "h3", text: "attribute های سطح کریت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#![allow(unused_variables)] // کل کریت/ماژول

fn main() {
    let x = 5; // هشدار unused نمی‌گیرد
}`,
      },
      { type: "h3", text: "cfg و کامپایل شرطی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// فقط روی ویندوز کامپایل می‌شود:
#[cfg(target_os = "windows")]
fn windows_only() {
    println!("ویندوز!");
}

// فقط در بیلدهای debug:
#[cfg(debug_assertions)]
fn debug_only() {
    println!("حالت دیباگ");
}

fn main() {
    #[cfg(target_os = "windows")]
    {
        windows_only();
    }

    #[cfg(debug_assertions)]
    {
        debug_only();
    }

    println!("همیشه اجرا می‌شود");
}`,
      },
    ],
  },
  {
    slug: "generics",
    number: 14,
    title: "جنریک‌ها",
    en: "Generics",
    intro:
      "نوع‌هایی که روی انواع کار می‌کنند: تابع و ساختار جنریک، محدودیت‌های trait، بند where برای خوانایی امضاهای پیچیده و الگوی newtype.",
    blocks: [
      { type: "h3", text: "تابع و ساختار جنریک" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn swap<T>(a: T, b: T) -> (T, T) {
    (b, a)
}

struct Pair<T> {
    first: T,
    second: T,
}

fn main() {
    let (a, b) = swap(1, 2);
    println!("{a} {b}");

    let pair = Pair {
        first: "یک",
        second: "دو",
    };
    println!("{} {}", pair.first, pair.second);
}`,
      },
      { type: "h3", text: "محدودیت‌ها (Bounds) و where" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt::{Debug, Display};

struct Pair<T> {
    first: T,
    second: T,
}

impl<T: Display> Pair<T> {
    fn show(&self) {
        println!("({}، {})", self.first, self.second);
    }
}

fn print_pair<T: Debug, U: Debug>(a: T, b: U) {
    println!("{a:?} — {b:?}");
}

fn compare<T, U>(a: T, b: U) -> String
where
    T: Debug + PartialOrd,
    U: Debug,
{
    format!("مقایسه {a:?} با {b:?}")
}

fn main() {
    let pair = Pair { first: 1, second: 2 };
    pair.show();

    print_pair("متن", 3.14);
    println!("{}", compare(3, "سه"));
}`,
      },
      { type: "h3", text: "الگوی نوع جدید (New Type)" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Years(i64);

struct Person {
    name: String,
    age: Years,
}

impl Years {
    fn get(&self) -> i64 {
        self.0
    }
}

fn main() {
    let age = Years(30);
    let p = Person {
        name: String::from("پریسا"),
        age,
    };

    println!("{} سال", p.age.get());
}`,
      },
    ],
  },
  {
    slug: "scope",
    number: 15,
    title: "قوانین دامنه",
    en: "Scope",
    intro:
      "داده بین دامنه‌ها زندگی و مرگ دارد: RAII و پاک‌سازی خودکار با Drop، مالکیت و جابه‌جایی، قرض‌دادن و lifetime ها.",
    blocks: [
      { type: "h3", text: "RAII و Drop" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct ToDrop {
    name: &'static str,
}

impl Drop for ToDrop {
    fn drop(&mut self) {
        println!("پاک‌سازی شد: {}", self.name);
    }
}

fn main() {
    let a = ToDrop { name: "A" };
    {
        let b = ToDrop { name: "B" };
        println!("b داخل بلوک است");
    } // اینجا b پاک می‌شود
    println!("پایان بلوک داخلی");
}`,
      },
      { type: "h3", text: "مالکیت و جابه‌جایی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn consume(s: String) {
    println!("برده شد: {s}");
}

fn main() {
    let s = String::from("مالکیت");
    consume(s);
    // println!("{s}"); // خطا: مالکیت منتقل شده

    let x = 5;
    let y = x; // انواع Copy جابه‌جا نمی‌شوند
    println!("{x} {y}");
}`,
      },
      { type: "h3", text: "قرض‌دادن و lifetime ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn borrow(s: &String) {
    println!("قرض گرفته شد: {s}");
}

fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let s = String::from("قرض");
    borrow(&s);
    println!("{s} همچنان در دسترس است");

    let s1 = "متن طولانی اول";
    let s2 = "دوم";
    println!("{}", longest(s1, s2));
}`,
      },
    ],
  },
  {
    slug: "traits",
    number: 16,
    title: "trait ها",
    en: "Traits",
    intro:
      "trait ها قراردادهای رفتاری‌اند: derive برای پیاده‌سازی خودکار، Display و سربارگذاری عملگر، Iterator سفارشی و فراخوانی پویا با dyn.",
    blocks: [
      { type: "h3", text: "derive، Display و سربارگذاری عملگرها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt;
use std::ops::Add;

#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

impl Add for Point {
    type Output = Point;

    fn add(self, rhs: Point) -> Point {
        Point {
            x: self.x + rhs.x,
            y: self.y + rhs.y,
        }
    }
}

fn main() {
    let a = Point { x: 1, y: 2 };
    let b = Point { x: 3, y: 4 };

    println!("{a:?}"); // Debug از derive
    println!("{}", a + b); // Add سربارگذاری‌شده
}`,
      },
      { type: "h3", text: "Iterator سفارشی و فراخوانی پویا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Fibonacci {
    curr: u64,
    next: u64,
}

impl Iterator for Fibonacci {
    type Item = u64;

    fn next(&mut self) -> Option<u64> {
        let current = self.curr;
        if current > 100 {
            return None;
        }
        self.curr = self.next;
        self.next = current + self.next;
        Some(current)
    }
}

trait Speak {
    fn speak(&self) -> String;
}

struct Dog;
struct Robot;

impl Speak for Dog {
    fn speak(&self) -> String {
        String::from("هاپ هاپ")
    }
}

impl Speak for Robot {
    fn speak(&self) -> String {
        String::from("بیپ")
    }
}

fn main() {
    let fib = Fibonacci { curr: 1, next: 1 };
    for n in fib.take(8) {
        print!("{n} ");
    }
    println!();

    // فراخوانی پویا با dyn:
    let speakers: Vec<Box<dyn Speak>> = vec![Box::new(Dog), Box::new(Robot)];
    for s in &speakers {
        println!("{}", s.speak());
    }
}`,
      },
      { type: "h3", text: "محدودیت‌ها با where" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt::Debug;

fn inspect<T, U>(a: T, b: U) -> String
where
    T: Debug,
    U: Debug,
{
    format!("{a:?} و {b:?}")
}

fn main() {
    println!("{}", inspect(1, "یک"));
}`,
      },
    ],
  },
  {
    slug: "macros",
    number: 17,
    title: "ماکروها",
    en: "Macros",
    intro:
      "ماکروها در زمان کامپایل کد تولید می‌کنند؛ macro_rules! ساده‌ترین شکل آن است و با تطبیق الگو، توابع و کدهای تکراری را از بین می‌برد.",
    blocks: [
      { type: "h3", text: "تعریف ساده با macro_rules!" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `macro_rules! say_hello {
    () => {
        println!("سلام!");
    };
}

// ساخت تابع با نام دلخواه در زمان کامپایل:
macro_rules! create_function {
    ($func_name:ident) => {
        fn $func_name() {
            println!("تابع {:?} ساخته شد", stringify!($func_name));
        }
    };
}

create_function!(greet);

fn main() {
    say_hello!();
    greet();
}`,
      },
      { type: "h3", text: "طراحی‌کننده‌ها و آرگومان متغیر" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `macro_rules! print_all {
    ($($item:expr),*) => {
        {
            let mut count = 0;
            $(
                println!("{:?}", $item);
                count += 1;
            )*
            count
        }
    };
}

fn main() {
    let n = print_all!(1, "دو", 3.0, true);
    println!("تعداد: {n}");
}`,
      },
      { type: "h3", text: "DRY: حذف کد تکراری" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `macro_rules! test_eq {
    ($left:expr, $right:expr) => {
        if $left == $right {
            println!("برابر: {:?}", $left);
        } else {
            println!("متفاوت: {:?} != {:?}", $left, $right);
        }
    };
}

fn main() {
    test_eq!(2 + 2, 4);
    test_eq!(1 + 1, 3);
}`,
      },
    ],
  },
  {
    slug: "error-handling",
    number: 18,
    title: "مدیریت خطا",
    en: "Error Handling",
    intro:
      "مدیریت خطا در راست با Option و Result انجام می‌شود: از panic و unwrap تا عملگر ؟ و حتی main با نوع بازگشتی Result.",
    blocks: [
      { type: "h3", text: "panic و Option" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let opt = Some(5);

    // unwrap روی Some مقدار می‌دهد و روی None پنیک می‌کند:
    println!("{}", opt.unwrap());

    let empty: Option<i32> = None;
    println!("{}", empty.unwrap_or(0));
}`,
      },
      { type: "h3", text: "Result و عملگر ؟" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::num::ParseIntError;

fn parse_number(s: &str) -> Result<i32, ParseIntError> {
    let n: i32 = s.parse()?; // خطا به caller منتقل می‌شود
    Ok(n * 2)
}

fn main() {
    println!("{:?}", parse_number("21"));
    println!("{:?}", parse_number("abc"));
}`,
      },
      { type: "h3", text: "main با Result و نام مستعار خطا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::error::Error;
use std::num::ParseIntError;

type BoxResult<T> = Result<T, Box<dyn Error>>;

fn run(content: &str) -> BoxResult<i32> {
    let n: i32 = content.trim().parse()?;
    Ok(n)
}

fn main() -> Result<(), ParseIntError> {
    match run("42") {
        Ok(n) => println!("{n}"),
        Err(e) => println!("خطا: {e}"),
    }

    Ok(())
}`,
      },
    ],
  },
  {
    slug: "std-types",
    number: 19,
    title: "انواع کتابخانه استاندارد",
    en: "Std Library Types",
    intro:
      "چهار نوع پربسامد کتابخانه استاندارد: Box برای تخصیص هیپ، Vector برای لیست پویا، String برای متن مالک‌دار و HashMap برای نگاشت کلید به مقدار.",
    blocks: [
      { type: "h3", text: "Box و Vector" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let boxed = Box::new(5);
    println!("{boxed}");

    // Box برای نوع‌های بازگشتی مثل لیست پیوندی ضروری است:
    enum List {
        Node(i32, Box<List>),
        Nil,
    }

    let list = List::Node(1, Box::new(List::Nil));
    if let List::Node(v, _) = list {
        println!("{v}");
    }

    let mut v = vec![1, 2, 3];
    v.push(4);
    println!("طول: {} دوم: {}", v.len(), v[1]);

    let squared: Vec<i32> = v.iter().map(|&x| x * x).collect();
    println!("{squared:?}");
}`,
      },
      { type: "h3", text: "String و HashMap" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::collections::HashMap;

fn main() {
    let mut s = String::from("سلام");
    s.push_str(" دنیا");

    let concat = format!("{s} — {s}");
    println!("{concat}");

    for (i, c) in s.chars().enumerate() {
        if i > 3 {
            break;
        }
        print!("{c} ");
    }
    println!();

    let mut counts: HashMap<String, i32> = HashMap::new();

    for word in ["سیب", "پرتقال", "سیب", "موز", "سیب"] {
        *counts.entry(word.to_string()).or_insert(0) += 1;
    }

    println!("{counts:?}");
}`,
      },
    ],
  },
  {
    slug: "std-misc",
    number: 20,
    title: "متفرقه استاندارد",
    en: "Std Library Misc",
    intro:
      "ابزارهای متفرقه کتابخانه استاندارد: نخ‌ها و کانال‌ها، مسیر و فایل و پیمایش پوشه‌ها، و اجرای برنامه‌های فرزند.",
    blocks: [
      { type: "h3", text: "نخ‌ها و کانال‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    for i in 0..3 {
        let tx = tx.clone();
        thread::spawn(move || {
            tx.send(format!("پیام از نخ {i}")).unwrap();
        });
    }

    drop(tx); // بستن فرستنده اصلی برای پایان گرفتن حلقه

    for received in rx {
        println!("{received}");
    }
}`,
      },
      { type: "h3", text: "مسیر، فایل و پوشه‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fs;
use std::io::Write;
use std::path::Path;

fn main() -> std::io::Result<()> {
    let dir = Path::new("tmp/notes");
    fs::create_dir_all(dir)?;

    let path = dir.join("note.txt");
    let mut file = fs::File::create(&path)?;
    file.write_all(b"سلام فایل")?;

    println!("وجود دارد؟ {}", path.exists());
    println!("پسوند: {:?}", path.extension());

    for entry in fs::read_dir(dir)? {
        println!("{:?}", entry?.path());
    }

    let content = fs::read_to_string(&path)?;
    println!("{content}");

    fs::remove_dir_all("tmp")?;
    Ok(())
}`,
      },
      { type: "h3", text: "اجرای برنامه‌های فرزند" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::process::Command;

fn main() {
    let output = Command::new("echo")
        .arg("سلام از فرزند")
        .output()
        .expect("اجرا شکست خورد");

    println!("{}", String::from_utf8_lossy(&output.stdout));

    let status = Command::new("ls")
        .arg("-l")
        .status()
        .expect("اجرا شکست خورد");

    println!("موفق؟ {}", status.success());
}`,
      },
    ],
  },
  {
    slug: "testing",
    number: 21,
    title: "تست",
    en: "Testing",
    intro:
      "سه لایه تست در راست: تست واحد کنار کد، تست مستند داخل کامنت‌های /// و تست یکپارچه در پوشه tests؛ همه با cargo test اجرا می‌شوند.",
    blocks: [
      { type: "h3", text: "تست واحد (Unit)" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `pub fn is_even(n: u32) -> bool {
    n % 2 == 0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn even_numbers() {
        assert!(is_even(4));
        assert_eq!(is_even(7), false);
    }

    #[test]
    fn ten_is_bigger() {
        assert!(10 > 9);
    }
}`,
      },
      { type: "h3", text: "تست مستند (Doc Test)" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `/// جمع دو عدد صحیح.
///
/// مثال استفاده (در فایل واقعی، این خطوط داخل بلوک کد کامنت /// می‌نشینند
/// و cargo test آن‌ها را کامپایل و اجرا می‌کند):
/// let result = add(2, 3);
/// assert_eq!(result, 5);
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    println!("{}", add(2, 3));
}`,
      },
      { type: "h3", text: "تست یکپارچه (Integration)" },
      {
        type: "code",
        lang: "rust",
        title: "tests/integration.rs",
        text: `// ساختار پروژه:
// src/lib.rs
// tests/integration.rs

use my_crate::add; // فقط رابط عمومی کریت

#[test]
fn add_works_from_outside() {
    assert_eq!(add(1, 2), 3);
}`,
      },
    ],
  },
  {
    slug: "unsafe",
    number: 22,
    title: "عملیات ناامن",
    en: "Unsafe Operations",
    intro:
      "درون ناحیه unsafe قدرت‌های اضافه آزاد می‌شوند: ارجاع‌زدایی اشاره‌گر خام، توابع ناامن و transmute — همراه با مسئولیت کامل تضمین‌های حافظه.",
    blocks: [
      { type: "h3", text: "اشاره‌گرهای خام" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut num = 5;

    let r1 = &num as *const i32;
    let r2 = &mut num as *mut i32;

    unsafe {
        println!("r1: {}", *r1);
        *r2 = 10;
        println!("r2: {}", *r2);
    }
}`,
      },
      { type: "h3", text: "تابع ناامن و بلوک ناامن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `static mut COUNTER: u32 = 0;

// SAFETY: صدا زدن هم‌زمان از چند نخ، رفتار تعریف‌نشده دارد
unsafe fn bump_counter() {
    // در ویرایش ۲۰۲۴ بدنه تابع ناامن به‌تنهایی کافی نیست
    unsafe { COUNTER += 1; }
}

fn main() {
    unsafe {
        bump_counter();
        bump_counter();
        println!("شمارنده: {}", std::ptr::addr_of!(COUNTER).read());
    }
}`,
      },
      { type: "h3", text: "transmute و جایگزین امن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let bytes: [u8; 4] = [1, 0, 0, 0];

    // transmute فقط وقتی امن است که اندازه‌ها دقیقاً مشخص باشند:
    let as_u32: u32 = unsafe { std::mem::transmute(bytes) };
    println!("{as_u32}");

    // ترجیح بدهید: تبدیل امن و خوانا با API استاندارد
    let from_bytes = u32::from_le_bytes(bytes);
    println!("{from_bytes}");
}`,
      },
    ],
  },
];
