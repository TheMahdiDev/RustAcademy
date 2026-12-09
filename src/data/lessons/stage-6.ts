import type { Lesson } from "@/data/types";

/** مرحله ۶ — بخش «ماستری زبان»: unsafe، ماکروها، trait های پیشرفته، FFI، وب و CLI */
export const lessonsStage6: Lesson[] = [
  {
    slug: "unsafe",
    title: "Rust ناامن",
    en: "Unsafe Rust",
    stage: 6,
    minutes: 25,
    summary:
      "پنج کاری که فقط در unsafe ممکن است، unsafe block و unsafe fn، این‌که borrow checker خاموش نمی‌شود بلکه مسئولیت به انسان منتقل می‌شود و الگوی حرفه‌ای بستن unsafety در API امن.",
    blocks: [
      {
        type: "p",
        text: "Rust ناامن (unsafe) پنجره‌ای به قدرت کامل زبان است: کارهایی که کامپایلر نمی‌تواند اثبات کند. نکته مهم را همین اول جا بگیرید: unsafe چیز خاموش‌کردن borrow checker نیست — قوانین مالکیت همچنان وجود دارند؛ فقط خودتان باید دستی تضمین‌شان کنید و اگر خراب شود، Undefined Behavior می‌گیرید نه پیام خطای دوستانه.",
      },
      { type: "h3", text: "پنج کار ممنوع در کد امن" },
      {
        type: "list",
        items: [
          "Dereference کردن اشاره‌گر خام (raw pointer) — اشاره‌گرهایی مثل *const T و *mut T که عمر و اعتبارشان تضمین نمی‌شود.",
          "فراخوانی توابع unsafe — توابعی که قراردادشان را کامپایلر نمی‌تواند بررسی کند.",
          "دسترسی و تغییر متغیرهای static mut — بدون قفل و بدون تضمین Data Race بودن.",
          "دسترسی به فیلدهای union — چون راست نمی‌داند کدام variant واقعاً فعال است.",
          "پیاده‌سازی trait های unsafe — مثل Send و Sync که وعده‌ای به کامپایلر می‌دهند.",
        ],
      },
      { type: "h3", text: "اشاره‌گر خام و unsafe block" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut num = 5;

    // ساختن اشاره‌گر خام در کد امن مجاز است:
    let r1 = &num as *const i32;
    let r2 = &mut num as *mut i32;

    // اما dereference فقط داخل unsafe block:
    unsafe {
        println!("r1: {}", *r1);
        *r2 = 10;
        println!("r2: {}", *r2);
    }
}`,
      },
      {
        type: "p",
        text: "چرا اصلاً raw pointer؟ برای تعامل با C، برای ساختارهای داده‌ای که کامپایلر نمی‌فهمد (مثل دو نیمه جدا از یک آرایه) و برای بهینه‌سازی‌های دستی. unsafe block سند صریح است: هر جا دیدید، یعنی نویسنده مسئول درستی این چند خط است.",
      },
      { type: "h3", text: "unsafe fn" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// تابعی که کل مسئولیتش با فراخوان است:
unsafe fn read_at(ptr: *const u8, index: usize) -> u8 {
    // قرارداد: ptr باید معتبر و index داخل محدوده باشد
    unsafe { *ptr.add(index) }
}

fn main() {
    let data = [10u8, 20, 30];

    // unsafe fn فقط داخل unsafe block قابل فراخوانی است:
    let value = unsafe { read_at(data.as_ptr(), 1) };
    println!("{value}"); // 20
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "از نسخه ۲۰۲۴ ادیشن، unsafe block داخل unsafe fn هم لازم است (lint با نام unsafe_op_in_unsafe_fn). یعنی unsafety همیشه به‌صورت صریح و قابل‌دیدن باقی می‌ماند.",
      },
      { type: "h3", text: "مثال کلاسیک: split_at_mut" },
      {
        type: "p",
        text: "چه می‌شود اگر بخواهیم یک slice را به دو نیمه قابل‌تغییر جدا کنیم؟ کامپایلر اجازه نمی‌دهد چون هر دو نیمه از یک مرجع می‌آیند — هرچند عملاً هم‌پوشان نیستند. اینجا unsafe منطقی است چون ما خودمان معتبر بودن را ثابت می‌کنیم:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه ساده‌شده ایده std::slice::split_at_mut",
        text: `fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = values.len();
    assert!(mid <= len, "mid باید داخل محدوده باشد");

    let ptr = values.as_mut_ptr();

    unsafe {
        (
            std::slice::from_raw_parts_mut(ptr, mid),
            std::slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}

fn main() {
    let mut data = [1, 2, 3, 4, 5];
    let (left, right) = split_at_mut(&mut data, 2);
    left[0] = 100;
    right[0] = 300;
    println!("{:?}", data); // [100, 2, 300, 4, 5]
}`,
      },
      { type: "h3", text: "الگوی حرفه‌ای: unsafety را در API امن ببندید" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::ffi::c_int;

unsafe extern "C" {
    // اعلان تابع C — در ادیشن‌های قدیمی‌تر فقط extern "C" نوشته می‌شد
    fn abs(input: c_int) -> c_int;
}

/// نسخه امن از تابع C: unsafety از کاربر پنهان می‌شود
fn abs_safe(n: i32) -> i32 {
    if n == i32::MIN {
        // abs(MIN) در C رفتار تعریف‌نشده دارد؛ خودمان مدیریتش می‌کنیم
        return i32::MIN;
    }
    unsafe { abs(n) }
}

fn main() {
    println!("{}", abs_safe(-42)); // 42
}`,
      },
      {
        type: "list",
        items: [
          "کد unsafe را در لایه‌ای کوچک و مستند نگه دارید و API امن تحویل دهید.",
          "قبل از هر unsafe block در کامنت بنویسید چرا این کار امن است — مستندسازی قرارداد.",
          "در تست‌ها و CI از ابزارهایی مثل Miri برای یافتن Undefined Behavior استفاده کنید.",
          "هرجا می‌توانید معادل امن داشته باشید: Arc<Mutex> به‌جای static mut، اشاره‌گر به‌جای ارجاع خام.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "کل کتابخانه استاندارد راست روی این لایه بنا شده: Vec و HashMap و String همه در پایین‌ترین نقطه‌شان چند خط unsafe دارند که در wrapper های امن و پرتست پنهان شده‌اند. unsafe ابزار است، نه ننگ.",
      },
    ],
    keyPoints: [
      "پنج توانایی فقط در unsafe: deref اشاره‌گر خام، unsafe fn، static mut، union field، unsafe trait impl",
      "unsafe borrow checker را خاموش نمی‌کند؛ مسئولیت اثبات ایمنی به انسان می‌رود",
      "خطای unsafe یعنی Undefined Behavior، نه پیام کامپایلر",
      "الگوی استاندارد: unsafety را در بسته‌بندی امن و مستند محبوس کنید",
      "split_at_mut نمونه کلاسیک unsafety با توجیه روشن است",
      "با Miri رفتار undefined را قبل از انتشار پیدا کنید",
    ],
    tags: ["unsafe", "raw-pointer", "memory"],
  },
  {
    slug: "macros",
    title: "ماکروها",
    en: "Macros",
    stage: 6,
    minutes: 22,
    summary:
      "ماکروها کد را در زمان کامپایل تولید می‌کنند: با macro_rules! الگو و تکرار می‌نویسیم، مفهوم hygiene را می‌فهمیم و خانواده ماکروهای procedural را مرور می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "ماکرو کدی است که کد می‌نویسد — در زمان کامپایل باز می‌شود و خروجی AST تولید می‌کند. تفاوت با تابع: تعداد آرگومان متغیر، اجرا در زمان کامپایل، پذیرش هر syntax ای (نه فقط expression) و باید قبل از استفاده تعریف شده باشد. علامت ! بعد از اسم همیشه خبر از ماکرو می‌دهد.",
      },
      { type: "h3", text: "macro_rules! — ماکروی الگومحور" },
      {
        type: "code",
        lang: "rust",
        title: "ماکروی شبیه vec! با دو الگو",
        text: `macro_rules! my_vec {
    // الگوی [x; n] — تکرار مقدار:
    ($val:expr; $count:expr) => {{
        let mut v = Vec::new();
        for _ in 0..$count {
            v.push($val);
        }
        v
    }};
    // الگوی [a, b, c] — لیست با تکرار $(...),+ و کاما پایانی اختیاری:
    ($($x:expr),+ $(,)?) => {{
        let mut v = Vec::new();
        $(v.push($x);)+
        v
    }};
}

fn main() {
    let a = my_vec![1, 2, 3];
    let b = my_vec![7; 4];
    println!("{a:?}"); // [1, 2, 3]
    println!("{b:?}"); // [7, 7, 7, 7]
}`,
      },
      {
        type: "p",
        text: "بدنه ماکرو یک match بزرگ روی syntax است: هر arm یک الگو دارد. fragment مشخص‌کننده‌ها مثل expr و ident و tt و ty به کامپایلر می‌گویند چه چیزی می‌پذیرید. تکرار با $( ... ) separator و کمیته‌های تکرار مثل * و + و ? نوشته می‌شود — همان زبانی که regex ها با شما صحبت می‌کنند، این‌جا بین ماکرو و متن است.",
      },
      { type: "h3", text: "Hygiene — بهداشت ماکرو" },
      {
        type: "p",
        text: "در macro_rules! شناسه‌هایی که داخل ماکرو ساخته می‌شوند از دنیای فراخوان جدا هستند: متغیر v در مثال بالا با هیچ v ای از بیرون تداخل نمی‌کند و برعکس، ماکرو نمی‌تواند به متغیرهای بیرون ارجاع دهد مگر آن‌ها را به‌عنوان ورودی بگیرد. این یعنی ماکروها را می‌توان بدون نگرانی درباره زمینه استفاده کرد — دغدغه‌ای که ماکروهای قدیمی C بی‌امان ایجاد می‌کردند.",
      },
      { type: "h3", text: "ماکروهای procedural — مرور کوتاه" },
      {
        type: "list",
        items: [
          "derive macro — مثل #[derive(Serialize)]: روی struct و enum اعمال می‌شود و کد trait را تولید می‌کند؛ با کریت‌های syn و quote ساخته می‌شود.",
          "attribute macro — مثل #[route(GET, \"/\")]: روی آیتم‌ها اعمال می‌شود و خودش syntax دلخواه می‌پذیرد.",
          "function-like macro — مثل sql!(SELECT ...) با فراخوانی‌شکل تابع؛ متداول‌ترین شکل در SQL ای مد‌هاست.",
          "هر سه باید در کریت جداگانه‌ای با proc-macro = true ساخته شوند و ورودی و خروجی‌شان TokenStream است.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "ماکروی کاربردی برای لاگ‌زدن سریع متغیر",
        text: `macro_rules! dbg_label {
    ($name:ident) => {
        println!("{} = {:?}", stringify!($name), $name);
    };
}

fn main() {
    let count = 3;
    let names = vec!["rust", "golang"];
    dbg_label!(count); // count = 3
    dbg_label!(names); // names = ["rust", "golang"]
}`,
      },
      { type: "h3", text: "ماکروهای مهم کتابخانه استاندارد" },
      {
        type: "list",
        items: [
          "println! و eprintln! و format! — چاپ و ساخت رشته با فرمت‌دهی.",
          "vec! — ساخت Vec از عناصر لیست‌شده.",
          "assert! و assert_eq! و assert_ne! — پایه تست‌نویسی.",
          "panic! و todo! و unimplemented! — توقف یا نگه‌داشتن کد ناتمام.",
          "matches! — بررسی الگو به‌صورت عبارت بولی.",
          "include_str! و include_bytes! و concat! و stringify! — جاسازی فایل و متادیتا در زمان کامپایل.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "قاعده تصمیم‌گیری: اگر تابع کافی است، تابع بنویسید. ماکرو فقط وقتی لازم است که تعداد یا شکل آرگومان‌ها متغیر باشد یا بخواهید کد را در زمان کامپایل تولید کنید. ماکروهای procedural را معمولاً وقتی می‌نویسید که derive سفارشی برای چند struct مشابه لازم دارید.",
      },
    ],
    keyPoints: [
      "ماکرو در زمان کامپایل باز می‌شود؛ ! نشان آن است",
      "macro_rules! با الگو و fragment مثل expr و ident و تکرار $(...)* کار می‌کند",
      "تعریف macro_rules! باید قبل از استفاده در فایل بیاید (ترتیب متنی)",
      "hygiene یعنی شناسه‌های داخل ماکرو از فراخوان جداست",
      "سه خانواده procedural: derive، attribute و function-like",
      "syn و quote ابزارهای اصلی ساخت ماکرو procedural هستند",
    ],
    tags: ["macro", "macro_rules", "metaprogramming"],
  },
  {
    slug: "advanced-traits",
    title: "trait های پیشرفته",
    en: "Advanced Traits",
    stage: 6,
    minutes: 24,
    summary:
      "associated types، پارامترهای generic پیش‌فرض، fully qualified syntax برای رفع ابهام، supertrait، الگوی newtype برای trait های خارجی و overloading عملگرها با std::ops.",
    blocks: [
      {
        type: "p",
        text: "بعد از trait های پایه، راست ابزارهای پیشرفته‌تری دارد که در کتابخانه استاندارد همه‌جا دیده می‌شوند. این‌ها ویژگی‌های حاشیه‌ای نیستند — درکشان برای خواندن مستندات std و نوشتن API حرفه‌ای لازم است.",
      },
      { type: "h3", text: "Associated Types — نوع مرتبط" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `trait Container {
    type Item; // یک نوع مرتبط با هر پیاده‌سازی
    fn get(&self, index: usize) -> Option<&Self::Item>;
}

struct Numbers(Vec<i32>);

impl Container for Numbers {
    type Item = i32;
    fn get(&self, index: usize) -> Option<&i32> {
        self.0.get(index)
    }
}

fn main() {
    let nums = Numbers(vec![10, 20, 30]);
    println!("{:?}", nums.get(1)); // Some(20)
}`,
      },
      {
        type: "p",
        text: "چرا به‌جای generic روی trait؟ چون یک نوع فقط یک‌بار می‌تواند trait را پیاده کند: با associated types تضمین می‌شود Container برای Numbers فقط یک Item دارد و همه signature ها هم‌نوع می‌مانند. با generic، فراخوان می‌توانست چند پیاده‌سازی مختلف برای همان struct داشته باشد و ابهام ایجاد می‌شد.",
      },
      { type: "h3", text: "پارامتر generic پیش‌فرض" },
      {
        type: "code",
        lang: "rust",
        title: "امضای واقعی trait Add در std",
        text: `use std::ops::Add;

#[derive(Debug, PartialEq)]
struct Millimeters(u32);
#[derive(Debug, PartialEq)]
struct Meters(u32);

// امضای trait در کتابخانه استاندارد:
// trait Add<Rhs = Self> { type Output; fn add(self, rhs: Rhs) -> Self::Output; }
// یعنی اگر Rhs را ننویسید، پیش‌فرض همان خود نوع است.

impl Add<Meters> for Millimeters {
    type Output = Millimeters;

    fn add(self, other: Meters) -> Millimeters {
        Millimeters(self.0 + other.0 * 1000)
    }
}

fn main() {
    let sum = Millimeters(50) + Meters(2);
    println!("{sum:?}"); // Millimeters(2050)
}`,
      },
      { type: "h3", text: "Fully Qualified Syntax برای ابهام" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `trait Pilot {
    fn fly(&self);
}

trait Wizard {
    fn fly(&self);
}

struct Human;

impl Pilot for Human {
    fn fly(&self) {
        println!("این کاپیتان است، لطفاً کمربند ببندید");
    }
}

impl Wizard for Human {
    fn fly(&self) {
        println!("جارو بلند شو!");
    }
}

impl Human {
    fn fly(&self) {
        println!("*با دست تکان می‌دهد*");
    }
}

fn main() {
    let h = Human;
    h.fly();                            // متد خود struct — اولویت دارد
    Pilot::fly(&h);                     // متد trait Pilot
    <Human as Wizard>::fly(&h);         // fully qualified syntax
}`,
      },
      { type: "h3", text: "Supertrait — وابستگی trait ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/lib.rs",
        text: `use std::fmt;

// هر نوعی که OutlinePrint باشد باید Display هم پیاده کند:
trait OutlinePrint: fmt::Display {
    fn outline_print(&self) {
        // به‌خاطر supertrait، to_string تضمین‌شده کار می‌کند:
        let text = self.to_string();
        let border = "-".repeat(text.len() + 2);
        println!("{border}");
        println!(" {text} ");
        println!("{border}");
    }
}

struct Point {
    x: i32,
    y: i32,
}

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

// چون Point نمایش Display دارد، پیاده‌سازی خالی کافی است:
impl OutlinePrint for Point {}

fn main() {
    let p = Point { x: 3, y: 7 };
    p.outline_print();
}`,
      },
      { type: "h3", text: "الگوی Newtype و قابلیت overloading" },
      {
        type: "p",
        text: "قانون orphan rule می‌گوید trait یا نوع باید حداقل یکی مال خود شما باشد تا impl بنویسید. پس نمی‌توانید Display را برای Vec<String> پیاده کنید — هر دو بیرونی‌اند. راه‌حل، الگوی newtype است: یک struct تکی با یک فیلد می‌سازید و trait را برای آن پیاده می‌کنید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::fmt;

struct Wrapper(Vec<String>);

impl fmt::Display for Wrapper {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "[{}]", self.0.join(", "))
    }
}

fn main() {
    let w = Wrapper(vec![String::from("hello"), String::from("world")]);
    println!("w = {w}"); // w = [hello, world]
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "overloading عملگرها با std::ops",
        text: `use std::ops::{Add, Mul};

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

impl Mul<f64> for Vec2 {
    type Output = Vec2;
    fn mul(self, k: f64) -> Vec2 {
        Vec2 { x: self.x * k, y: self.y * k }
    }
}

fn main() {
    let a = Vec2 { x: 1.0, y: 2.0 };
    let b = Vec2 { x: 3.0, y: 4.0 };
    let scaled = (a + b) * 2.0;
    println!("{scaled:?}"); // Vec2 { x: 8.0, y: 12.0 }
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "overloading در راست با trait ها انجام می‌شود نه با syntax خاص: هر عملگر یک trait در std::ops دارد (Add، Sub، Mul، Index و...). برای همین می‌توانید رفتار + را بین دو نوع مختلف هم تعریف کنید — چیزی که با پارامتر پیش‌فرض Rhs ممکن شد.",
      },
    ],
    keyPoints: [
      "associated types یک نوع برای هر impl تضمین می‌کنند و ابهام generic را حذف می‌کنند",
      "پارامتر پیش‌فرض مثل Rhs = Self در trait Add استاندارد است",
      "با <Type as Trait>::method() ابهام متدهای هم‌نام را حل می‌کنید",
      "supertrait با OutlinePrint: Display یعنی وابستگی الزامی به trait دیگر",
      "newtype برای دور زدن orphan rule و پیاده‌سازی trait خارجی روی نوع خارجی",
      "overloading عملگرها با trait های std::ops انجام می‌شود",
    ],
    tags: ["trait", "associated-types", "newtype", "ops"],
  },
  {
    slug: "ffi",
    title: "FFI و ارتباط با C",
    en: "FFI and C Interop",
    stage: 6,
    minutes: 26,
    summary:
      "چرا FFI به‌طور پیش‌فرض unsafe است، چیدمان #[repr(C)]، اعلان و صدور توابع با extern و no_mangle، کامپایل‌کردن کتابخانه C با build.rs و bindgen، کال‌بک و بسته‌بندی امن.",
    blocks: [
      {
        type: "p",
        text: "کریت C پل ارتباطی دنیای نرم‌افزار است: هر کتابخانه سیستمی، هر لایه‌ای از OpenSSL تا سیستم‌عامل، ABI ای دارد که راست می‌تواند با آن صحبت کند. اما مرز دو زبان جایی است که هیچ تضمینی دیگر برقرار نیست — به همین دلیل هر تعامل FFI به‌طور پیش‌فرض unsafe است.",
      },
      { type: "h3", text: "چیدمان حافظه با #[repr(C)]" },
      {
        type: "code",
        lang: "rust",
        title: "سازه‌های سازگار با C",
        text: `// پیش‌فرض راست چیدمان فیلدها را تغییر می‌دهد؛
// با repr(C) ترتیب C اجرا می‌شود و ABI سازگار می‌ماند:
#[repr(C)]
pub struct Point {
    pub x: f64,
    pub y: f64,
}

// این تابع از سمت C قابل فراخوانی است:
// در ادیشن ۲۰۲۴ نوشتن unsafe برای attribute الزامی است؛
// در ادیشن‌های قدیمی‌تر فقط #[no_mangle] بود:
#[unsafe(no_mangle)]
pub extern "C" fn add_numbers(a: i32, b: i32) -> i32 {
    a + b
}`,
      },
      { type: "h3", text: "فراخوانی C از راست — یک مثال واقعی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cmp::Ordering;
use std::ffi::{c_int, c_void};
use std::mem::size_of;

unsafe extern "C" {
    // اعلان qsort از کتابخانه C — چون libc از قبل لینک است، بدون کتابخانه اضافه کار می‌کند:
    fn qsort(
        base: *mut c_void,
        nmemb: usize,
        size: usize,
        compar: unsafe extern "C" fn(*const c_void, *const c_void) -> c_int,
    );
}

// کال‌بک ما — باید extern "C" باشد تا از سمت C صدا زده شود:
unsafe extern "C" fn compare(a: *const c_void, b: *const c_void) -> c_int {
    // اشاره‌گرهای void را به int تبدیل و می‌خوانیم — اینجا خودمان مسئول ایمنی هستیم:
    let x = unsafe { *(a as *const c_int) };
    let y = unsafe { *(b as *const c_int) };
    match x.cmp(&y) {
        Ordering::Less => -1,
        Ordering::Equal => 0,
        Ordering::Greater => 1,
    }
}

fn main() {
    let mut data: [c_int; 5] = [5, 1, 4, 2, 3];

    unsafe {
        qsort(
            data.as_mut_ptr() as *mut c_void,
            data.len(),
            size_of::<c_int>(),
            compare,
        );
    }

    println!("{data:?}"); // [1, 2, 3, 4, 5]
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "امضای اعلان FFI باید دقیقاً با امضای C یکی باشد؛ یک خطای کوچک (مثلاً i32 به‌جای i64) رفتار undefined می‌سازد بدون هیچ هشداری. null pointer و اشاره‌گر معلق و طول نادرست، سه منبع اصلی باگ‌های FFI هستند.",
      },
      { type: "h3", text: "build.rs و bindgen" },
      {
        type: "list",
        items: [
          "build.rs — اسکریپت build که قبل از کامپایل اصلی اجرا می‌شود؛ برای لینک کتابخانه C و تولید کد.",
          "bindgen — کریتی که از هدرهای C اعلان‌های Rust تولید می‌کند و امضای دستی را حذف می‌کند.",
          "cc — کریتی که کامپایل سورس‌های C را در build.rs مدیریت می‌کند.",
          "الگوی مرسوم: هدر C → bindgen → ماژول اعلان‌ها → wrapper امن.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "build.rs",
        text: `fn main() {
    // لینک کتابخانه استاتیک C به نام mylib از پوشه جاری:
    println!("cargo:rustc-link-lib=static=mylib");
    println!("cargo:rustc-link-search=native=.");
    // اگر هدر تغییر کند، کامپایل دوباره انجام شود:
    println!("cargo:rerun-if-changed=mylib.h");
    println!("cargo:rerun-if-changed=build.rs");
}`,
      },
      { type: "h3", text: "الگوی بسته‌بندی امن" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::ffi::c_int;

// ۱) اعلان خام را در ماژولی خصوصی نگه دارید:
mod ffi {
    use std::ffi::c_int;

    // در ادیشن ۲۰۲۴ توابع داخل unsafe extern به‌طور پیش‌فرض unsafe هستند:
    unsafe extern "C" {
        pub fn abs(input: c_int) -> c_int;
    }
}

// ۲) wrapper امن: unsafety پنهان، قرارداد مستند، ورودی اعتبارسنجی‌شده
fn abs_safe(n: i32) -> i32 {
    if n == i32::MIN {
        // abs(MIN) در C رفتار تعریف‌نشده دارد؛ خودمان مدیریتش می‌کنیم
        return i32::MIN;
    }
    unsafe { ffi::abs(n) }
}

fn main() {
    println!("{}", abs_safe(-42)); // 42
}`,
      },
      {
        type: "p",
        text: "این الگو قرارداد طلایی اکوسیستم است: crate های معروف مثل libc و openssl و sqlite در پشت wrapper های امن زندگی می‌کنند و unsafety در حداقل خطوط ممکن محبوس می‌ماند. کاربر نهایی هیچ unsafe ای نمی‌بیند.",
      },
      {
        type: "note",
        tone: "tip",
        text: "از هر دو سمت می‌شود حرکت کرد: راست می‌تواند تابع C را صدا بزند (extern block) و تابعی برای C صادر کند (extern fn با no_mangle). ابزار cbindgen هم هدرهای C را از کد راست تولید می‌کند تا پروژه‌های C بتوانند کتابخانه راست شما را استفاده کنند.",
      },
    ],
    keyPoints: [
      "هر تعامل FFI به‌طور پیش‌فرض unsafe است چون کامپایلر قرارداد سمت دیگر را نمی‌بیند",
      "#[repr(C)] چیدمان سازگار با C می‌سازد؛ no_mangle اسم را دست‌نخورده صادر می‌کند",
      "extern block برای فراخوانی C و extern fn برای صدور تابع به C",
      "کال‌بک باید extern \"C\" باشد و اشاره‌گرهای c_void را خودمان ایمن تبدیل کنیم",
      "build.rs برای لینک و bindgen برای تولید اعلان‌ها از هدرهای C",
      "الگوی حرفه‌ای: اعلان خام خصوصی + wrapper امن + اعتبارسنجی ورودی",
    ],
    tags: ["ffi", "c", "extern", "unsafe"],
  },
  {
    slug: "web-ecosystem",
    title: "اکوسیستم وب",
    en: "The Web Ecosystem",
    stage: 6,
    minutes: 25,
    summary:
      "یک API واقعی با axum می‌سازیم: Router و Json و State؛ سریالیزیشن با serde؛ اشاره کوتاه به actix-web و sqlx؛ و معرفی پنج کریت پرکاربرد اکوسیستم وب راست.",
    blocks: [
      {
        type: "p",
        text: "اکوسیستم وب راست بالغ شده است: فریم‌ورک‌های سریع، سریالیزیشن استاندارد و دیتابیس تایپ‌سیف. در این درس با axum — فریم‌ورک خانواده tokio — یک API واقعی می‌سازیم و ابزارهای اطرافش را مرور می‌کنیم.",
      },
      { type: "h3", text: "پروژه و وابستگی‌ها" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1"`,
      },
      { type: "h3", text: "یک API کامل با Router و Json و State" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use axum::{
    extract::{Path, State},
    routing::get,
    Json, Router,
};
use serde::Serialize;
use std::sync::{Arc, Mutex};

// حالت مشترک برنامه — همان الگوی Arc<Mutex> مرحله قبل:
#[derive(Clone)]
struct AppState {
    visits: Arc<Mutex<u32>>,
}

#[derive(Serialize)]
struct User {
    id: u32,
    name: String,
}

async fn hello() -> &'static str {
    "سلام از axum"
}

async fn get_user(Path(id): Path<u32>) -> Json<User> {
    Json(User { id, name: "سارا".into() })
}

async fn increment(State(state): State<AppState>) -> String {
    let mut v = state.visits.lock().unwrap();
    *v += 1;
    format!("بازدیدها: {v}")
}

#[tokio::main]
async fn main() {
    let state = AppState {
        visits: Arc::new(Mutex::new(0)),
    };

    let app = Router::new()
        .route("/", get(hello))
        .route("/users/{id}", get(get_user))
        .route("/visit", get(increment))
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    axum::serve(listener, app).await.unwrap();
}`,
      },
      {
        type: "p",
        text: "سه مفهوم axum را می‌بینید: Router مسیرها را به handler ها می‌بندد؛ Json extractor و Json پاسخ داده‌ها را با serde جابه‌جا می‌کنند؛ State حالت مشترک را به handler تزریق می‌کند. handler ها فقط توابع async معمولی‌اند — هر چیزی که trait های لازم را داشته باشند (مثل Result) می‌تواند پاسخ باشد.",
      },
      { type: "h3", text: "serde — سریالیزیشن استاندارد" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug)]
struct Product {
    name: String,
    price: f64,
    // اگر فیلد در JSON نبود، از این پیش‌فرض استفاده کن:
    #[serde(default)]
    in_stock: bool,
}

fn main() {
    let json = r#"{"name": "Mechanical Keyboard", "price": 89.5}"#;
    let p: Product = serde_json::from_str(json).unwrap();
    println!("{p:?}"); // in_stock به‌طور پیش‌فرض false شد

    println!("{}", serde_json::to_string_pretty(&p).unwrap());
}`,
      },
      {
        type: "p",
        text: "serde قلب JSON، TOML، YAML و ده‌ها فرمت دیگر در راست است: با یک derive هر struct را قابل تبدیل می‌کنید و attribute هایی مثل rename و default و skip و flatten رفتار هر فیلد را تنظیم می‌کنند.",
      },
      { type: "h3", text: "اشاره کوتاه: actix-web و sqlx" },
      {
        type: "code",
        lang: "rust",
        title: "سرویس دیتابیس با sqlx (الگوی کلی)",
        text: `// sqlx کوئری‌ها را در زمان کامپایل بررسی می‌کند (نیازمند DATABASE_URL):
//
// let user: User = sqlx::query_as::<_, User>(
//     "SELECT id, name FROM users WHERE id = ?"
// )
// .bind(id)
// .fetch_one(&pool)
// .await?;
//
// و با actix-web همین handler ها sync یا async نوشته می‌شوند:
//
// #[actix_web::get("/users/{id}")]
// async fn show(path: web::Path<u32>) -> impl Responder {
//     web::Json(find_user(path.into_inner()))
// }`,
      },
      {
        type: "list",
        items: [
          "axum — فریم‌ورک رسمی خانواده tokio؛ انتخاب پیش‌فرض پروژه‌های جدید.",
          "actix-web — فریم‌ورک بلوغ‌یافته و بسیار سریع با مدل actor و اکوسیستم مخصوص خودش.",
          "serde و serde_json — سریالیزیشن و دیسریالیزیشن استاندارد کل اکوسیستم.",
          "sqlx — کلاینت async دیتابیس (Postgres، MySQL، SQLite) با بررسی کوئری در کامپایل.",
          "reqwest — کلاینت HTTP برای صدا زدن API های دیگر.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "پنج کریت بالا تقریباً هر پروژه وب راستی می‌سازند: axum برای سرور، reqwest برای کلاینت، serde برای داده، sqlx برای دیتابیس و tower برای middleware و لاگ. برای فیلترها و ابرکاربردهای پیچیده، tracing را هم به این مجموعه اضافه کنید.",
      },
    ],
    keyPoints: [
      "axum با Router و route و with_state API می‌سازد؛ handler ها توابع async هستند",
      "Json از serde برای ورودی و خروجی استفاده می‌کند و State حالت مشترک را تزریق می‌کند",
      "serde با derive و attribute ها قلب سریالیزیشن اکوسیستم است",
      "actix-web گزینه بلوغ‌یافته‌تر با مدل actor است",
      "sqlx کوئری‌ها را در زمان کامپایل با دیتابیس واقعی بررسی می‌کند",
      "پنج کریت پرکاربرد: axum، serde، tokio، sqlx و reqwest",
    ],
    tags: ["web", "axum", "serde", "http"],
  },
  {
    slug: "cli-apps",
    title: "برنامه‌های خط فرمان",
    en: "CLI Applications",
    stage: 6,
    minutes: 24,
    summary:
      "با clap و API derive آرگومان‌ها را parse می‌کنیم، یک grep کوچک کامل با مدیریت خطا و exit code می‌نویسیم و نگاهی به indicatif و dialoguer و ساخت باینری توزیع‌پذیر می‌اندازیم.",
    blocks: [
      {
        type: "p",
        text: "راست برای CLI ها ساخته شده: باینری‌های تک‌فایلی بدون وابستگی runtime، سرعت شروع بی‌نظیر و کتابخانه‌هایی که تمام جزئیات UX خط فرمان را پوشش می‌دهند. محبوب‌ترین ابزار، clap است که با derive API آرگومان‌ها را به struct تبدیل می‌کند.",
      },
      { type: "h3", text: "پروژه و تعریف آرگومان‌ها با derive" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
clap = { version = "4.5", features = ["derive"] }`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs — تعریف رابط",
        text: `use clap::Parser;
use std::path::PathBuf;

/// جستجوی یک الگو در فایل متنی — نسخه کوچک grep
#[derive(Parser)]
#[command(version, about)]
struct Args {
    /// الگوی جستجو
    pattern: String,

    /// مسیر فایل ورودی
    path: PathBuf,

    /// نمایش شماره خط‌ها
    #[arg(short, long)]
    numbers: bool,
}`,
      },
      {
        type: "p",
        text: "کافی است؛ clap از این struct: help خودکار، --version، اعتبارسنجی نوع، --numbers و -n و پیام خطای واضح برای ورودی غلط می‌سازد. کامنت‌های /// روی هر فیلد به متن help تبدیل می‌شوند.",
      },
      { type: "h3", text: "برنامه کامل: grep کوچک" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use clap::Parser;
use std::{fs, path::PathBuf, process::ExitCode};

/// جستجوی یک الگو در فایل — grep کوچک
#[derive(Parser)]
#[command(version, about)]
struct Args {
    /// الگوی جستجو
    pattern: String,
    /// مسیر فایل
    path: PathBuf,
    /// نمایش شماره خط‌ها
    #[arg(short, long)]
    numbers: bool,
}

fn run(args: &Args) -> Result<(), String> {
    let content = fs::read_to_string(&args.path)
        .map_err(|e| format!("خواندن {:?} ناموفق بود: {e}", args.path))?;

    let mut found = 0;
    for (i, line) in content.lines().enumerate() {
        if line.contains(&args.pattern) {
            found += 1;
            if args.numbers {
                println!("{}: {line}", i + 1);
            } else {
                println!("{line}");
            }
        }
    }

    if found == 0 {
        // خطای واقعی — نه crash:
        return Err(format!("الگوی {:?} پیدا نشد", args.pattern));
    }
    println!("تعداد یافته‌ها: {found}");
    Ok(())
}

fn main() -> ExitCode {
    // ورودی نامعتبر؟ clap خودش پیام help می‌دهد و با کد ۲ خارج می‌شود:
    let args = Args::parse();

    match run(&args) {
        Ok(()) => ExitCode::SUCCESS,
        Err(msg) => {
            eprintln!("خطا: {msg}");
            ExitCode::FAILURE // کد ۱
        }
    }
}`,
      },
      {
        type: "p",
        text: "قرارداد exit code ها را جدی بگیرید: صفر یعنی موفق، غیرصفر یعنی خطا و ابزارهای shell و CI روی این اعداد تصمیم می‌گیرند. main می‌تواند ExitCode برگرداند یا با std::process::exit(n) خارج شود؛ clap برای آرگومان غلط از قبل کد ۲ می‌دهد.",
      },
      { type: "h3", text: "اشاره کوتاه: UX پیشرفته" },
      {
        type: "list",
        items: [
          "indicatif — نوار پیشرفت (progress bar) و spinner برای کارهای طولانی.",
          "dialoguer — ورودی تعاملی: انتخاب، تایید (yes/no) و ورودی متنی با ظاهر تمیز.",
          "console — ابزار رنگ و سبک‌دهی ترمینال که زیربنای هر دو است.",
          "colored و anstyle — ساده‌ترین راه رنگ‌کردن خروجی برای ترمینال‌های مختلف.",
        ],
      },
      { type: "h3", text: "ساخت باینری توزیع‌پذیر" },
      {
        type: "code",
        lang: "bash",
        title: "Terminal",
        text: `cargo build --release                  # کامپایل با بهینه‌سازی کامل؛ خروجی در target/release
strip target/release/minigrep          # حذف نمادهای دیباگ برای کاهش حجم (ابزار سیستم‌عامل)

# توزیع روی پلتفرم دیگر — کامپایل متقاطع با cross:
cargo install cross
cross build --release --target x86_64-pc-windows-gnu`,
      },
      {
        type: "note",
        tone: "tip",
        text: "برای انتشار گسترده، GitHub Actions می‌تواند برای همه پلتفرم‌ها build بگیرد و باینری‌ها را در Release بگذارد؛ الگوی cargo-dist این گردش کار را خودکار می‌کند. با cargo binstall هم کاربران می‌توانند باینری را مستقیم نصب کنند.",
      },
    ],
    keyPoints: [
      "clap با derive: هر struct آرگومان‌ها را تعریف می‌کند و help و validation رایگان می‌آید",
      "کامنت /// روی فیلدها متن help می‌شود",
      "خطاها را Result نگه دارید و در main به ExitCode تبدیل کنید",
      "قرارداد exit code: صفر موفق، غیرصفر خطا؛ clap آرگومان غلط را با ۲ می‌بندد",
      "indicatif و dialoguer تجربه کاربری خط فرمان را حرفه‌ای می‌کنند",
      "باینری release + strip برای توزیع؛ cross برای کامپایل متقاطع",
    ],
    tags: ["cli", "clap", "exit-code"],
  },
];
