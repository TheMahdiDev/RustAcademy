import type { Lesson } from "@/data/types";

/** مرحله ۲ — اصول زبان: متغیرها، انواع داده، توابع و کنترل جریان */
export const lessonsStage2: Lesson[] = [
  {
    slug: "variables-mutability",
    title: "متغیرها و تغییرپذیری",
    en: "Variables and Mutability",
    stage: 2,
    minutes: 15,
    summary:
      "در راست هر متغیر به‌صورت پیش‌فرض تغییرناپذیر است؛ در این درس با mut، shadowing و ثابت‌های const و static آشنا می‌شویم و می‌فهمیم چرا این تصمیم پایه‌ای کیفیت کد را بالا می‌برد.",
    blocks: [
      {
        type: "p",
        text: "در اکثر زبان‌ها متغیرها پیش‌فرض تغییرپذیرند و اگر بخواهید جلوی تغییرشان را بگیرید باید کار خاصی کنید؛ راست دقیقاً برعکس است. هر متغیر پیش‌فرض تغییرناپذیر (immutable) است و تنها اگر صریحاً mut بنویسید اجازه تغییر دارد. این تصمیم عمدی است: وقتی کامپایلر بداند مقداری هرگز عوض نمی‌شود، هم می‌تواند بهینه‌سازی مطمئن‌تری انجام دهد و هم شما می‌توانید منطق برنامه را بدون نگرانی از تغییرات پنهان دنبال کنید.",
      },
      { type: "h3", text: "تغییرناپذیری پیش‌فرض" },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — تلاش برای تغییر یک متغیر immutable",
        text: `fn main() {
    let x = 5;
    x = 6; // این خط اجازه ندارد
    println!("مقدار x: {x}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0382]: cannot assign twice to immutable variable x
 --> src/main.rs:3:5
  |
2 |     let x = 5;
  |         - help: consider making this binding mutable: mut x
3 |     x = 6;
  |     ^^^^^ cannot assign twice to immutable variable`,
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده با mut",
        text: `fn main() {
    let mut x = 5;
    println!("قبل: {x}");
    x = 6; // حالا مجاز است چون x با mut تعریف شده
    println!("بعد: {x}");
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "کلمه mut فقط اجازه تغییر مقدار را می‌دهد و ربطی به مالکیت ندارد؛ مفهوم مالکیت (Ownership) موضوع درس‌های مرحله بعد است. البته پیشنهاد راست این است که فقط جایی mut بنویسید که واقعاً تغییر لازم است — خواننده کد با دیدن mut می‌داند مقدار در جایی از برنامه عوض می‌شود.",
      },
      { type: "h3", text: "Shadowing — سایه‌انداختن" },
      {
        type: "p",
        text: "در راست می‌توانید همان نام را دوباره با let تعریف کنید؛ متغیرِ جدید، متغیر قبلی را سایه می‌اندازد و از آن نقطه به بعد به‌جای قبلی استفاده می‌شود. برخلاف تغییر با mut، اینجا عملاً یک متغیر کاملاً جدید ساخته می‌شود و حتی اجازه دارد نوع متفاوتی داشته باشد.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let x = 5;
    let x = x + 1; // متغیر جدیدی به نام x با مقدار ۶
    {
        let x = x * 2; // فقط داخل این بلوک x برابر ۱۲ است
        println!("داخل بلوک: {x}");
    }
    println!("بیرون بلوک: {x}"); // همان ۶

    // Shadowing اجازه تغییر نوع هم می‌دهد:
    let spaces = "   ";
    let spaces = spaces.len(); // حالا spaces از نوع usize است
    println!("سه فاصله یعنی {spaces} کاراکتر");
}`,
      },
      {
        type: "p",
        text: "اگر به‌جای shadowing از mut استفاده می‌کردیم، همین کد کامپایل نمی‌شد؛ چون mut اجازه تغییر نوع نمی‌دهد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — تغییر نوع روی متغیر mut",
        text: `fn main() {
    let mut spaces = "   ";
    spaces = spaces.len(); // خطا: انتظار &str بود، usize آمد
    println!("{spaces}");
}`,
      },
      { type: "h3", text: "ثابت‌ها: const و static" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// ثابت سراسری — بیرون از هر تابع، در هر جای فایل
const MAX_POINTS: u32 = 100_000;
static APP_NAME: &str = "rust-academy";

fn main() {
    // ثابت محلی — داخل تابع هم کاملاً مجاز است
    const BUFFER_SIZE: usize = 1024;

    let buffer = [0u8; BUFFER_SIZE]; // const در اندازه آرایه استفاده می‌شود
    println!("{APP_NAME} با حداکثر {MAX_POINTS} امتیاز و بافر {BUFFER_SIZE} بایتی");
    println!("طول بافر: {}", buffer.len());
}`,
      },
      {
        type: "list",
        items: [
          "const حتماً باید نوع صریح داشته باشد؛ let معمولاً نوع را استنتاج می‌کند.",
          "مقدار const باید در زمان کامپایل قابل محاسبه باشد؛ let هر مقدار runtime را می‌پذیرد.",
          "const را می‌توان در هر scope تعریف کرد، حتی سراسری و بیرون از توابع.",
          "const آدرس حافظه ثابتی ندارد؛ هرجا استفاده شود همان مقدار inline می‌شود.",
          "static متغیر سراسری با آدرس حافظه ثابت و عمر کل برنامه است؛ نسخه mut آن فقط با unsafe قابل استفاده است و در کد مدرن به‌جایش از AtomicU32 یا Mutex استفاده می‌شود.",
          "نام‌گذاری ثابت‌ها طبق قرارداد SCREAMING_SNAKE_CASE است: MAX_POINTS نه maxPoints.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "در اعداد بزرگ از جداکننده _ استفاده کنید: 100_000 خواناتر از 100000 است و کامپایلر هر دو را یکسان می‌بیند. همین کار را برای بیت‌ها هم می‌توانید بکنید، مثلاً 0b1010_1010.",
      },
    ],
    keyPoints: [
      "متغیرها پیش‌فرض immutable هستند؛ فقط با mut تغییرپذیر می‌شوند",
      "shadowing یک متغیر کاملاً جدید می‌سازد و برخلاف mut اجازه تغییر نوع هم می‌دهد",
      "const نیاز به نوع صریح دارد و مقدارش باید در زمان کامپایل معلوم باشد",
      "static متغیر سراسری با عمر کل برنامه است؛ نسخه mut آن نیاز به unsafe دارد",
      "خطای E0382 یعنی تلاش برای تغییر یا استفاده نادرست از متغیر تغییرناپذیر",
    ],
    tags: ["متغیرها", "mutability", "const"],
  },
  {
    slug: "data-types",
    title: "انواع داده",
    en: "Data Types",
    stage: 2,
    minutes: 20,
    summary:
      "راست زبانی استاتیک‌تایپ است اما اغلب انواع را خودش استنتاج می‌کند؛ در این درس انواع اسکالر و ترکیبی، استنتاج نوع و رفتار سرریز عدد صحیح را می‌بینیم.",
    blocks: [
      {
        type: "p",
        text: "راست زبان statically typed است: در زمان کامپایل نوع هر مقدار مشخص است و کامپایلر روی آن سخت‌گیری می‌کند. اما نگران نوشتن انواع نباشید؛ کامپایلر به‌قدری هوشمند است که اغلب انواع را از بافت کد استنتاج می‌کند و فقط جاهایی که ابهام وجود دارد باید صریح بنویسید.",
      },
      { type: "h3", text: "انواع اسکالر" },
      {
        type: "list",
        items: [
          "صحیح علامت‌دار: i8، i16، i32، i64، i128 و isize (از ۸ تا ۱۲۸ بیت).",
          "صحیح بی‌علامت: u8، u16، u32، u64، u128 و usize.",
          "اعشاری: f32 و f64 — پیش‌فرض کامپایلر f64 است چون دقت بیشتری دارد.",
          "bool و char.",
          "isize و usize اندازه‌شان به معماری بستگی دارد (روی سیستم ۶۴ بیتی، ۶۴ بیت) و برای اندیس‌گذاری استفاده می‌شوند؛ خروجی متد len() همیشه usize است.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // صحیح‌ها
    let tiny: i8 = -128;             // از -128 تا 127
    let byte: u8 = 255;              // از 0 تا 255
    let standard: i32 = 2_147_483_647; // پیش‌فرض صحیح‌ها در راست
    let big: u64 = 18_446_744_073_709_551_615;
    let arch: isize = -42;           // وابسته به معماری

    // اعشاری‌ها
    let pi: f64 = 3.14159;
    let small: f32 = 2.5;

    // بولی — فقط یک بایت
    let is_ready: bool = true;

    // char — چهار بایتی و یونیکد؛ با تک‌کوتیشن
    let persian: char = 'ز';
    let ascii: char = 'R';

    println!("{tiny} {byte} {standard} {big} {arch}");
    println!("{pi} {small} {is_ready} {persian} {ascii}");
}`,
      },
      {
        type: "p",
        text: "char در راست با char در زبان‌های دیگر فرق دارد: یک نویسه کامل یونیکد است، نه یک بایت. هر char چهار بایت جا می‌گیرد و می‌تواند حرف فارسی، حرف چینی یا هر نویسه دیگر یونیکد را در خود نگه دارد.",
      },
      { type: "h3", text: "انواع ترکیبی: tuple" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // tuple — گروهی از مقادیر با انواع متفاوت و طول ثابت
    let person: (&str, i32, bool) = ("سارا", 29, true);

    // دسترسی با نقطه و اندیس
    println!("نام: {}", person.0);
    println!("سن: {}", person.1);

    // یا باز کردن به‌صورت pattern (destructuring)
    let (name, age, active) = person;
    println!("{name} — {age} — فعال: {active}");

    // tuple خالی () یعنی «هیچ مقدار» — همان چیزی که توابع بدون بازگشت می‌دهند
    let nothing: () = ();
    println!("{nothing:?}");
}`,
      },
      { type: "h3", text: "انواع ترکیبی: array" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // array — طول ثابت، همه عناصر هم‌نوع، روی stack
    let mut squares: [i32; 5] = [1, 4, 9, 16, 25];

    squares[0] = 0; // چون mut است می‌توان عوض کرد
    println!("طول: {}", squares.len());
    println!("همه: {:?}", squares);
    println!("دومین عنصر: {}", squares[1]);

    // میان‌بر: n نسخه از یک مقدار
    let zeros = [0u8; 16]; // شانزده صفر
    println!("{zeros:?}");
}`,
      },
      {
        type: "p",
        text: "تفاوت مهم array با tuple این است که عناصر array باید هم‌نوع باشند، اما در عوض طولش در نوع آن ذخیره می‌شود: [i32; 5] نوعی متفاوت از [i32; 6] است. اگر مجموعه‌ای با طول متغیر می‌خواهید، Vec در مرحله ۳ در انتظارتان است.",
      },
      { type: "h3", text: "استنتاج نوع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let x = 5;       // کامپایلر می‌فهمد i32 است
    let f = 2.5;     // و این f64
    let flag = true; // و این bool

    // وقتی چند احتمال وجود دارد باید صریح باشید:
    let guess: u32 = "42".parse().expect("عدد نیست");

    // راست هیچ تبدیل عددی ضمنی ندارد؛ تبدیل صریح با as:
    let scaled = x as f64 * f;
    println!("{scaled} {guess} {flag}");
}`,
      },
      {
        type: "p",
        text: "بی‌رحمی کامپایلر در تبدیل‌ها عمدی است: مثلاً i64 به i32 بدون as رد می‌شود چون ممکن است بیت‌هایی از دست برود. اگر واقعاً می‌خواهید، با as یا متدهای try_from صریحاً بگویید — و این یعنی هر تبدیل خطاخیز، یک تصمیم آگاهانه در کد است، نه یک باگ پنهان.",
      },
      { type: "h3", text: "رفتار سرریز عدد صحیح" },
      {
        type: "p",
        text: "وقتی نتیجه محاسبه از ظرفیت نوع بیرون بزند چه می‌شود؟ جواب به حالت کامپایل بستگی دارد و این یکی از نکات آزمون‌های راست هم هست:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — سرریز در u8",
        text: `fn main() {
    let x: u8 = 255;
    let y = x + 1; // نتیجه ۲۵۶ می‌شود که در u8 جا نمی‌شود
    println!("{y}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "رفتار در حالت debug",
        text: `thread 'main' panicked at src/main.rs:3:13:
attempt to add with overflow`,
      },
      {
        type: "p",
        text: "در حالت release همان کد بدون هیچ هشداری اجرا می‌شود و نتیجه با دو مکمل (two's complement) به ۰ wrap می‌شود. برای اینکه رفتار را خودتان کنترل کنید، راست متدهای صریحی دارد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کنترل صریح سرریز",
        text: `fn main() {
    let x: u8 = 255;

    println!("{}", x.wrapping_add(1));      // 0 — همان رفتار release، بدون panic
    println!("{:?}", x.checked_add(1));     // None — سرریز را به Option گزارش می‌کند
    println!("{}", x.saturating_add(1));    // 255 — روی سقف قفل می‌شود
    println!("{:?}", x.overflowing_add(1)); // (0, true) — نتیجه به‌همراه پرچم سرریز
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "اگر منطق برنامه به عدم سرریز وابسته است، هرگز به wrap شدن در release تکیه نکنید؛ checked_add یا saturating_add را انتخاب کنید. اگر هم در release می‌خواهید رفتار پنیک بماند، گزینه overflow-checks = true را در profile فایل Cargo.toml بگذارید.",
      },
    ],
    keyPoints: [
      "i32 پیش‌فرض صحیح‌ها و f64 پیش‌فرض اعشاری‌هاست",
      "char چهار بایتی است و هر نویسه کامل یونیکد را نگه می‌دارد",
      "tuple انواع متفاوت و array طول ثابت دارد؛ هر دو روی stack زندگی می‌کنند",
      "تبدیل عددی ضمنی وجود ندارد؛ از as یا متدهای صریح استفاده کنید",
      "سرریز در debug پنیک می‌گیرد و در release به‌صورت wrap ادامه می‌دهد",
      "برای کنترل صریح: checked_add، saturating_add، wrapping_add و overflowing_add",
    ],
    tags: ["انواع داده", "types", "overflow"],
  },
  {
    slug: "functions",
    title: "توابع",
    en: "Functions",
    stage: 2,
    minutes: 14,
    summary:
      "تعریف تابع در راست با fn انجام می‌شود؛ پارامترها همیشه نوع صریح دارند و مقدار بازگشتی از آخرین عبارتِ بدون semicolon می‌آید.",
    blocks: [
      {
        type: "p",
        text: "توابع در راست همه‌جا هستند؛ تابع main که نقطه ورود برنامه است هم یک تابع معمولی است. تعریف با کلیدواژه fn انجام می‌شود و طبق قرارداد نام‌گذاری، اسامی توابع با snake_case نوشته می‌شوند: calculate_average نه CalculateAverage.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn add(a: i32, b: i32) -> i32 {
    a + b // آخرین عبارت؛ بدون semicolon — این همان مقدار بازگشتی است
}

fn main() {
    let sum = add(3, 5);
    println!("جمع: {sum}");
}`,
      },
      { type: "h3", text: "پارامترها همیشه نوع می‌خواهند" },
      {
        type: "p",
        text: "برخلاف متغیرهای محلی که نوعشان معمولاً استنتاج می‌شود، پارامترهای تابع همیشه باید نوع صریح داشته باشند. دلیل این است که کامپایلر تعریف تابع را جدا از فراخوانی‌های آن می‌بیند و باید از همان تعریف بداند هر پارامتر چه نوعی دارد؛ استنتاج نوع بین مرز توابع انجام نمی‌شود.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn repeat(text: &str, times: u32) -> String {
    let mut result = String::new();
    for _ in 0..times {
        result.push_str(text);
    }
    result
}

fn main() {
    let banner = repeat("==", 10);
    println!("{banner}");
}`,
      },
      { type: "h3", text: "Statements در برابر Expressions" },
      {
        type: "p",
        text: "statement کاری را انجام می‌دهد و مقداری برنمی‌گرداند؛ expression چیزی را ارزیابی می‌کند و نتیجه دارد. راست برخلاف اکثر زبان‌ها تقریباً همه‌چیز را expression می‌داند و همین موضوع پایه رفتار جالب مقدار بازگشتی است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // statement: تعریف متغیر کاری می‌کند و خودش مقدار ندارد
    let y = 6;

    // expression: یک بلوک آکولادی هم مقدار دارد — مقدارش آخرین عبارت داخلش است
    let y2 = {
        let x = 3;
        x + 1 // بدون semicolon
    };
    println!("y = {y} و y2 = {y2}"); // 6 و 4

    // if هم expression است:
    let max = if y > y2 { y } else { y2 };
    println!("بیشینه: {max}");
}`,
      },
      { type: "h3", text: "خطای رایج: semicolon اضافه" },
      {
        type: "p",
        text: "گذاشتن semicolon انتهای آخرین عبارت، آن را به statement تبدیل می‌کند که مقداری ندارد؛ نتیجه این است که تابع به‌جای نوع بازگشتی اعلام‌شده، unit type یعنی () برمی‌گرداند و کامپایلر خطا می‌دهد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار",
        text: `fn square(x: i32) -> i32 {
    x * x; // با گذاشتن semicolon، عبارت به statement بی‌مقدار تبدیل شد
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0308]: mismatched types
 --> src/main.rs:1:24
  |
1 | fn square(x: i32) -> i32 {
  |    ------             ^ expected i32, found ()
  |    |
  |    implicitly returns () as its body has no tail or return expression
2 |     x * x;
  |         - help: remove this semicolon to return this value`,
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده",
        text: `fn square(x: i32) -> i32 {
    x * x
}`,
      },
      { type: "h3", text: "بازگشت زودهنگام" },
      {
        type: "p",
        text: "کلمه return برای بازگشت زودهنگام از میانه تابع کاملاً مجاز و رایج است؛ فقط در خط آخرِ تابع معمولاً حذفش می‌کنیم چون آخرین عبارت خودش مقدار بازگشتی است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn classify(n: i32) -> &'static str {
    if n < 0 {
        return "منفی"; // بازگشت زودهنگام با return
    }
    if n == 0 {
        return "صفر";
    }
    "مثبت" // آخرین عبارت — بدون return
}

fn main() {
    for n in [-3, 0, 7] {
        println!("{n} → {}", classify(n));
    }
}`,
      },
      { type: "h3", text: "توابع تودرتو" },
      {
        type: "p",
        text: "می‌توانید یک تابع را داخل تابع دیگر تعریف کنید؛ این تابع فقط در همان scope دیده می‌شود و برای کمک‌کننده‌های کوچک محلی عالی است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // فقط داخل main دیده می‌شود
    fn double(n: i32) -> i32 {
        n * 2
    }

    fn quadruple(n: i32) -> i32 {
        double(double(n))
    }

    println!("{}", quadruple(5)); // 20
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "توابعی که نوع بازگشتی ندارند در واقع unit type یعنی () برمی‌گردانند؛ بنابراین fn log(msg: &str) و fn log(msg: &str) -> () یکی هستند. علامت -> فقط وقتی لازم است که نوع بازگشتی غیر از () باشد.",
      },
    ],
    keyPoints: [
      "تعریف تابع با fn و نام‌گذاری با snake_case",
      "پارامترها همیشه نوع صریح می‌خواهند؛ استنتاج بین مرز توابع رخ نمی‌دهد",
      "مقدار بازگشتی = آخرین عبارتِ بدون semicolon؛ یا return صریح",
      "semicolon اضافه در انتهای بدنه باعث خطای E0308 می‌شود",
      "بلوک‌ها و if ها expression هستند و می‌توانند مقدار تولید کنند",
      "تعریف تابع داخل تابع مجاز است و محدود به همان scope",
    ],
    tags: ["توابع", "functions", "syntax"],
  },
  {
    slug: "control-flow",
    title: "کنترل جریان",
    en: "Control Flow",
    stage: 2,
    minutes: 18,
    summary:
      "در راست حتی if و loop عبارت‌اند و مقدار برمی‌گردانند؛ در این درس با if/else، حلقه loop با برچسب و مقدار break، و حلقه‌های while و for آشنا می‌شویم.",
    blocks: [
      {
        type: "p",
        text: "کنترل جریان در راست با چند تصمیم طراحی جسورانه از زبان‌های C خانواده جدا می‌شود: شرط‌ها فقط bool می‌پذیرند، آکولادها همیشه اجباری‌اند و مهم‌تر از همه، if و loop در راست expression هستند — یعنی مقدار دارند و می‌توانند سمت راست یک let بنشینند.",
      },
      { type: "h3", text: "if به‌عنوان expression" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let number = 7;

    // شرط فقط bool می‌پذیرد؛ «عدد غیرصفر» مثل زبان C صادق حساب نمی‌شود
    if number % 2 == 0 {
        println!("{number} زوج است");
    } else if number % 3 == 0 {
        println!("{number} بر ۳ بخش‌پذیر است");
    } else {
        println!("{number} نه زوج است نه بر ۳ بخش‌پذیر");
    }

    // if مقدار دارد — معادل ternary در زبان‌های دیگر، اما با پشتیبانی کامل نوع‌ها
    let parity = if number % 2 == 0 { "زوج" } else { "فرد" };
    println!("{number} {parity} است");
}`,
      },
      {
        type: "p",
        text: "چون if expression است، دو شاخه آن باید هم‌نوع باشند؛ در غیر این صورت کامپایلر نمی‌تواند نوع نتیجه را در زمان کامپایل تعیین کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — شاخه‌های ناهم‌نوع",
        text: `fn main() {
    let condition = true;
    let value = if condition { 5 } else { "شش" }; // یک شاخه i32 و دیگری &str
    println!("{value}");
}`,
      },
      {
        type: "p",
        text: "کامپایلر خطای mismatched types می‌دهد و پیشنهاد می‌کند شاخه‌ها را هم‌نوع کنید. این سخت‌گیری همان چیزی است که بعداً اجازه می‌دهد match هم به‌عنوان expression با اطمینان کامل استفاده شود.",
      },
      { type: "h3", text: "حلقه loop و break با مقدار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 10 {
            break count * 2; // loop می‌تواند با break مقدار برگرداند
        }
    };
    println!("{result}"); // 20
}`,
      },
      {
        type: "p",
        text: "loop حلقه بی‌نهایت است تا وقتی که با break خارج شوید. وقتی چند حلقه تودرتو دارید، برچسب‌ها (labels) به شما اجازه می‌دهند break یا continue را مستقیماً به حلقه بیرونی هدایت کنید — چیزی که در زبان‌های دیگر با پرچم‌های اضافه شبیه‌سازی می‌شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // برچسب با تک‌کوتیشن تعریف می‌شود: 'outer
    'outer: for i in 1..=3 {
        for j in 1..=3 {
            if i == 2 && j == 2 {
                continue 'outer; // به دور بعدی حلقه بیرونی برو
            }
            if i == 3 && j == 3 {
                break 'outer; // از هر دو حلقه خارج شو
            }
            print!("({i},{j}) ");
        }
    }
    println!();
    // خروجی: (1,1) (1,2) (1,3) (2,1) (3,1) (3,2)
}`,
      },
      { type: "h3", text: "حلقه while" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut n = 1u64;
    while n < 1_000_000 {
        print!("{n} ");
        n *= 4;
    }
    println!();
    // خروجی: 1 4 16 64 256 1024 4096 16384 65536 262144
}`,
      },
      { type: "h3", text: "حلقه for روی بازه‌ها و مجموعه‌ها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // بازه نیمه‌باز: ۱ تا ۴
    for i in 1..5 {
        print!("{i} ");
    }
    println!(); // 1 2 3 4

    // بازه بسته: ۱ تا ۵
    for i in 1..=5 {
        print!("{i} ");
    }
    println!(); // 1 2 3 4 5

    // پیمایش معکوس
    for i in (1..6).rev() {
        print!("{i} ");
    }
    println!(); // 5 4 3 2 1

    // روی مجموعه — با ایندکس و مقدار به‌طور هم‌زمان
    let langs = ["Rust", "Go", "Python"];
    for (idx, lang) in langs.iter().enumerate() {
        println!("{idx}: {lang}");
    }
}`,
      },
      { type: "h3", text: "تفاوت‌های مهم با زبان‌های دیگر" },
      {
        type: "list",
        items: [
          "شرط همیشه باید bool باشد؛ هیچ مفهوم truthy/falsy وجود ندارد — عدد صفر، رشته خالی یا null صادق حساب نمی‌شوند.",
          "پرانتز دور شرط لازم نیست اما آکولاد حتی برای تک‌خطی هم اجباری است.",
          "if و loop و بلوک‌های آکولادی expression هستند و مقدار برمی‌گردانند.",
          "do-while وجود ندارد؛ معادل آن loop است که شرط خروجش با break در انتها بررسی شود.",
          "برای پیمایش مجموعه‌ها همیشه for را به while ترجیح دهید؛ کامپایلر محدوده را بررسی می‌کند و خطای off-by-one ناممکن می‌شود.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "اگر حلقه‌ای می‌نویسید که یک بار حتماً باید اجرا شود و بعد شرط خروج را چک می‌کند، به‌جای تقلید do-while از loop با break در انتها استفاده کنید؛ هم خواناتر است هم کامپایلر بهتر بهینه‌سازی می‌کند.",
      },
    ],
    keyPoints: [
      "if فقط شرط bool می‌پذیرد و خودش یک expression با مقدار است",
      "دو شاخه if باید هم‌نوع باشند وگرنه خطای کامپایل می‌گیرید",
      "loop با break می‌تواند مقدار برگرداند و با برچسب‌ها ('outer) چندلایه کنترل می‌شود",
      "for با بازه‌های .. و ..= و متدهای rev و enumerate کار می‌کند",
      "while برای شرط‌های پویاست اما پیمایش مجموعه‌ها با for امن‌تر است",
      "آکولاد همیشه اجباری و پرانتز دور شرط غیرلازم است",
    ],
    tags: ["کنترل جریان", "loop", "for"],
  },
];
