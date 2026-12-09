import type { QuizQuestion } from "@/data/types";

/** بخش ۵ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch5: QuizQuestion[] = [
  {
    id: 401,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (2, 6);
    println!("{}", r);
}`,
    options: [
      `16`,
      `12`,
      `0`,
      `8`,
    ],
    correct: 3,
    explanation: "کلوژر بلافاصله با ورودی‌های ۲ و ۶ فراخوانی شده و ۸ می‌دهد.",
  },
  {
    id: 402,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (3..=10).sum();
    println!("{}", s);
}`,
    options: [
      `104`,
      `52`,
      `50`,
      `54`,
    ],
    correct: 1,
    explanation: "جمع بازه ۳ تا ۱۰ (شامل دو سر) برابر ۵۲ است.",
  },
  {
    id: 403,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![8, 17, 15, 2];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `41`,
      `42`,
      `40`,
      `-42`,
    ],
    correct: 1,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۸ + ۱۷ + ۱۵ + ۲ = ۴۲.",
  },
  {
    id: 404,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 109);
}`,
    options: [
      `109 `,
      `109`,
      `901`,
      `09`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 109 است.",
  },
  {
    id: 405,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn sum_to(n: u32) -> u32 {
    if n == 0 {
        return 0;
    }
    n + sum_to(n - 1)
}

fn main() {
    println!("{}", sum_to(14));
}`,
    options: [
      `91`,
      `14`,
      `107`,
      `105`,
    ],
    correct: 3,
    explanation: "تابع بازگشتی اعداد ۱۴ تا ۱ را جمع می‌کند و حاصل ۱۰۵ است.",
  },
  {
    id: 406,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn sum_to(n: u32) -> u32 {
    if n == 0 {
        return 0;
    }
    n + sum_to(n - 1)
}

fn main() {
    println!("{}", sum_to(16));
}`,
    options: [
      `137`,
      `272`,
      `136`,
      `138`,
    ],
    correct: 2,
    explanation: "تابع بازگشتی اعداد ۱۶ تا ۱ را جمع می‌کند و حاصل ۱۳۶ است.",
  },
  {
    id: 407,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![50, 46, 36, 8, 19];
    println!("{}", v[1]);
}`,
    options: [
      `46`,
      `-46`,
      `50`,
      `48`,
    ],
    correct: 0,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۴۶ است.",
  },
  {
    id: 408,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(90);
    v.push(60);
    v.push(60);
    println!("{:?}", v);
}`,
    options: [
      `[90, 60, 60]`,
      `[90, 60]`,
      `[60, 60, 90]`,
      `(90, 60, 60)`,
    ],
    correct: 0,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [90, 60, 60].",
  },
  {
    id: 409,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 6 != 20);
}`,
    options: [
      `false`,
      `1`,
      `true`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 2,
    explanation: "مقایسه ۶ != ۲۰ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 410,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "fast", "iron");
}`,
    options: [
      `FAST IRON`,
      `fast iron`,
      `{1} {0}`,
      `ironfast`,
    ],
    correct: 1,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «fast iron».",
  },
  {
    id: 411,
    topic: "ساختارها و متدها",
    difficulty: "easy",
    code: `struct Rect {
    w: i32,
    h: i32,
}

impl Rect {
    fn area(&self) -> i32 {
        self.w * self.h
    }
}

fn main() {
    let r = Rect { w: 7, h: 10 };
    println!("{}", r.area());
}`,
    options: [
      `34`,
      `17`,
      `69`,
      `70`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۷×۱۰ = ۷۰.",
  },
  {
    id: 412,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![19, 26, 24, 4, 15];
    println!("{}", v.contains(&59));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `0`,
      `true`,
    ],
    correct: 0,
    explanation: "عدد ۵۹ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 413,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", 250u8.checked_add(33));
}`,
    options: [
      `Some(255)`,
      `0`,
      `Some(283)`,
      `None`,
    ],
    correct: 3,
    explanation: "checked_add در سرریز به‌جای مقدار، None برمی‌گرداند و خروجی Debug آن None است.",
  },
  {
    id: 414,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "ok".repeat(3));
}`,
    options: [
      `okokokok`,
      `ok3`,
      `ok ok ok`,
      `okokok`,
    ],
    correct: 3,
    explanation: "repeat رشته را ۳ بار پشت‌سرهم تکرار می‌کند و «okokok» می‌سازد.",
  },
  {
    id: 415,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 26 % 3);
}`,
    options: [
      `2`,
      `0`,
      `3`,
      `-2`,
    ],
    correct: 0,
    explanation: "باقیمانده تقسیم ۲۶ بر ۳ برابر ۲ است.",
  },
  {
    id: 416,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 7 + 4 * 2);
}`,
    options: [
      `15`,
      `22`,
      `0`,
      `7`,
    ],
    correct: 0,
    explanation: "اولویت ضرب بالاتر است: ۴×۲ = ۸ و بعد جمع با ۷ می‌شود ۱۵.",
  },
  {
    id: 417,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![17, 13, 11, 8, 2];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `53`,
      `0`,
      `49`,
      `51`,
    ],
    correct: 3,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۷ + ۱۳ + ۱۱ + ۸ + ۲ = ۵۱.",
  },
  {
    id: 418,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![21, 5, 34, 36, 42];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `42`,
      `Some(43)`,
      `Some(42)`,
      `None`,
    ],
    correct: 2,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۲) است.",
  },
  {
    id: 419,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(50);
    v.push(50);
    v.push(80);
    println!("{:?}", v);
}`,
    options: [
      `[50, 50]`,
      `[50, 50, 80]`,
      `(50, 50, 80)`,
      `[80, 50, 50]`,
    ],
    correct: 1,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [50, 50, 80].",
  },
  {
    id: 420,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("hi");
    s.push_str("ok");
    println!("{}", s);
}`,
    options: [
      `hi`,
      `okhi`,
      `hiok`,
      `hi ok`,
    ],
    correct: 2,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «hiok» است.",
  },
  {
    id: 421,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![7, 21, 27, 3];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `Some(3)`,
      `None`,
      `Some(4)`,
      `3`,
    ],
    correct: 0,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۳) است.",
  },
  {
    id: 422,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("c", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `0`,
      `3`,
      `1`,
      `4`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 423,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![28, 24, 14, 21, 42];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(42)`,
      `42`,
      `None`,
      `Some(43)`,
    ],
    correct: 0,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۲) است.",
  },
  {
    id: 424,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(15);
    println!("{}", opt.unwrap_or(33));
}`,
    options: [
      `17`,
      `-15`,
      `13`,
      `15`,
    ],
    correct: 3,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۱۵) داریم همان ۱۵ چاپ می‌شود.",
  },
  {
    id: 425,
    topic: "ساختارها و متدها",
    difficulty: "medium",
    code: `struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn new(x: i32, y: i32) -> Self {
        Point { x, y }
    }
}

fn main() {
    let p = Point::new(12, 5);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `125`,
      `126`,
      `123`,
      `-125`,
    ],
    correct: 0,
    explanation: "p.x = ۱۲ و p.y = ۵؛ ترکیب خواسته‌شده ۱۲۵ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 426,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -25 % 2);
}`,
    options: [
      `-1`,
      `0`,
      `1`,
      `-2`,
    ],
    correct: 0,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۵ % ۲ برابر -۱ است نه ۱.",
  },
  {
    id: 427,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 18;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `mid`,
      `high`,
      `low`,
      `HIGH`,
    ],
    correct: 1,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۱۸ در بازه «high» قرار می‌گیرد.",
  },
  {
    id: 428,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 7;
    x += 5;
    x -= 2;
    println!("{}", x);
}`,
    options: [
      `11`,
      `-10`,
      `10`,
      `8`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۷ + ۵ = ۱۲ و سپس منها ی ۲ می‌شود ۱۰.",
  },
  {
    id: 429,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(13).unwrap());
}`,
    options: [
      `6`,
      `12`,
      `13`,
      `0`,
    ],
    correct: 2,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۱۳ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 430,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 9, B = 10, C = 23 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `1`,
      `11`,
      `0`,
      `10`,
    ],
    correct: 3,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۰ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 431,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 357 as u8);
}`,
    options: [
      `357`,
      `103`,
      `50`,
      `101`,
    ],
    correct: 3,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۵۷ در قالب u8 به‌صورت ۳۵۷ % ۲۵۶ = ۱۰۱ ذخیره می‌شود.",
  },
  {
    id: 432,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(26).unwrap());
}`,
    options: [
      `13`,
      `-26`,
      `26`,
      `27`,
    ],
    correct: 2,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲۶ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 433,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("c", 1);
    m.insert("d", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `6`,
      `1`,
      `3`,
      `-3`,
    ],
    correct: 2,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 434,
    topic: "ساختارها و متدها",
    difficulty: "medium",
    code: `struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn new(x: i32, y: i32) -> Self {
        Point { x, y }
    }
}

fn main() {
    let p = Point::new(7, 7);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `49`,
      `79`,
      `77`,
      `76`,
    ],
    correct: 2,
    explanation: "p.x = ۷ و p.y = ۷؛ ترکیب خواسته‌شده ۷۷ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 435,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(9);
    println!("{}", opt.unwrap_or(24));
}`,
    options: [
      `9`,
      `4`,
      `7`,
      `18`,
    ],
    correct: 0,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۹) داریم همان ۹ چاپ می‌شود.",
  },
  {
    id: 436,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).skip(3).take(5).collect();
    println!("{:?}", v);
}`,
    options: [
      `[4, 5, 6, 7, 8]`,
      `[7, 6, 5, 4, 3]`,
      `[3, 4, 5, 6, 7, 8]`,
      `[3, 4, 5, 6, 7]`,
    ],
    correct: 3,
    explanation: "skip ۳ عنصر اول را می‌پرد و take ۵ عنصر بعدی را برمی‌دارد: [3, 4, 5, 6, 7].",
  },
  {
    id: 437,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 387 as u8);
}`,
    options: [
      `0`,
      `131`,
      `65`,
      `-131`,
    ],
    correct: 1,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۸۷ در قالب u8 به‌صورت ۳۸۷ % ۲۵۶ = ۱۳۱ ذخیره می‌شود.",
  },
  {
    id: 438,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 3;
    x += 3;
    x -= 1;
    println!("{}", x);
}`,
    options: [
      `10`,
      `4`,
      `3`,
      `5`,
    ],
    correct: 3,
    explanation: "ترتیب اجرا: ۳ + ۳ = ۶ و سپس منها ی ۱ می‌شود ۵.",
  },
  {
    id: 439,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", [8i32; 2]);
}`,
    options: [
      `[8, 8]`,
      `8`,
      `[8, 8, 8]`,
      `[8]`,
    ],
    correct: 0,
    explanation: "آرایه تکراری n عنصر یکسان می‌سازد و Debug آن با کاما و فاصله چاپ می‌شود: [8, 8].",
  },
  {
    id: 440,
    topic: "ساختارها و متدها",
    difficulty: "medium",
    code: `struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn new(x: i32, y: i32) -> Self {
        Point { x, y }
    }
}

fn main() {
    let p = Point::new(5, 12);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `62`,
      `17`,
      `63`,
      `124`,
    ],
    correct: 0,
    explanation: "p.x = ۵ و p.y = ۱۲؛ ترکیب خواسته‌شده ۶۲ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 441,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 19 / 7);
}`,
    options: [
      `0`,
      `2`,
      `1`,
      `3`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۱۹ تقسیم بر ۷ می‌شود ۲ باقیمانده ۵.",
  },
  {
    id: 442,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 12;
    let x = N * 9;
    println!("{}", x);
}`,
    options: [
      `109`,
      `107`,
      `110`,
      `108`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۱۲ است و در ضرب ۹ حاصل ۱۰۸ چاپ می‌شود.",
  },
  {
    id: 443,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[5..9]);
}`,
    options: [
      `OPER`,
      `per`,
      `developer`,
      `oper`,
    ],
    correct: 3,
    explanation: "برش [۵..۹] از ایندکس ۵ شروع و قبل از ۹ تمام می‌شود؛ نتیجه «oper» است.",
  },
  {
    id: 444,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 4;
    x += 9;
    x *= 3;
    println!("{}", x);
}`,
    options: [
      `0`,
      `38`,
      `39`,
      `13`,
    ],
    correct: 2,
    explanation: "x اول ۱۳ و بعد ضربدر ۳ می‌شود ۳۹.",
  },
  {
    id: 445,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(3);
    println!("{}", opt.unwrap_or(32));
}`,
    options: [
      `4`,
      `32`,
      `3`,
      `-3`,
    ],
    correct: 2,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۳) داریم همان ۳ چاپ می‌شود.",
  },
  {
    id: 446,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (2..=17).sum();
    println!("{}", s);
}`,
    options: [
      `150`,
      `152`,
      `-152`,
      `0`,
    ],
    correct: 1,
    explanation: "جمع بازه ۲ تا ۱۷ (شامل دو سر) برابر ۱۵۲ است.",
  },
  {
    id: 447,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 8;
    {
        let x = x + 6;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 14
outer 8`,
      `inner 8
outer 8`,
      `outer 8
inner 14`,
      `inner 14
outer 14`,
    ],
    correct: 0,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۴ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۸ باقی می‌ماند.",
  },
  {
    id: 448,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("c", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `-3`,
      `3`,
      `5`,
      `0`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 449,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![43, 58, 39];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `39`,
      `19`,
      `-39`,
      `0`,
    ],
    correct: 0,
    explanation: "pop آخرین عنصر یعنی ۳۹ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 450,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![23, 20, 7, 21];
    println!("{}", v.contains(&21));
}`,
    options: [
      `true`,
      `خطای کامپایل می‌شود`,
      `false`,
      `1`,
    ],
    correct: 0,
    explanation: "عدد ۲۱ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 451,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("c", 1);
    m.insert("a", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `-3`,
      `0`,
      `6`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 452,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<(i32, &str)> = (1..=2).zip(["y", "x"]).collect();
    println!("{:?}", v);
}`,
    options: [
      `[(1, "Y"), (2, "X")]`,
      `[(1, "x"), (2, "y")]`,
      `[(0, "y"), (1, "x")]`,
      `[(1, "y"), (2, "x")]`,
    ],
    correct: 3,
    explanation: "zip عناصر دو دنباله را جفت می‌کند؛ اعداد از ۱ شروع شده‌اند و Debug رشته‌ها را با کوتیشن دوبل نشان می‌دهد.",
  },
  {
    id: 453,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 1042 as u8);
}`,
    options: [
      `255`,
      `0`,
      `19`,
      `18`,
    ],
    correct: 3,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۱۰۴۲ در قالب u8 به‌صورت ۱۰۴۲ % ۲۵۶ = ۱۸ ذخیره می‌شود.",
  },
  {
    id: 454,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 7, B = 8, C = 18 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `6`,
      `7`,
      `4`,
      `8`,
    ],
    correct: 3,
    explanation: "با تعیین صریح مقادیر، B برابر ۸ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 455,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![4, 10, 20];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `0`,
      `68`,
      `34`,
      `17`,
    ],
    correct: 2,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۴ + ۱۰ + ۲۰ = ۳۴.",
  },
  {
    id: 456,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `2`,
      `3`,
      `5`,
      `0`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 457,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 10, B = 11, C = 17 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `2`,
      `5`,
      `11`,
      `22`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۱ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 458,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('e' as u8 + 2) as char);
}`,
    options: [
      `h`,
      `G`,
      `f`,
      `g`,
    ],
    correct: 3,
    explanation: "کد کاراکتر «e» برابر ۵مین حرف است؛ با افزودن ۲ واحد و تبدیل به char کاراکتر «g» چاپ می‌شود.",
  },
  {
    id: 459,
    topic: "ساختارها و متدها",
    difficulty: "medium",
    code: `struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn new(x: i32, y: i32) -> Self {
        Point { x, y }
    }
}

fn main() {
    let p = Point::new(1, 1);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `22`,
      `11`,
      `1`,
      `13`,
    ],
    correct: 1,
    explanation: "p.x = ۱ و p.y = ۱؛ ترکیب خواسته‌شده ۱۱ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 460,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (8, 2);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 8`,
      `y = 2`,
      `other`,
      `x = 8 y = 2`,
    ],
    correct: 2,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 461,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("cd");
    s.push_str("ef");
    println!("{}", s);
}`,
    options: [
      `cd`,
      `cd ef`,
      `cdef`,
      `efcd`,
    ],
    correct: 2,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «cdef» است.",
  },
  {
    id: 462,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(27));
}`,
    options: [
      `21`,
      `0`,
      `255`,
      `277`,
    ],
    correct: 2,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 463,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "fast", "bold");
}`,
    options: [
      `boldfast`,
      `FAST BOLD`,
      `{1} {0}`,
      `fast bold`,
    ],
    correct: 3,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «fast bold».",
  },
  {
    id: 464,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 23, 9);
    println!("{}", msg);
}`,
    options: [
      `23-9`,
      `9-23`,
      `32`,
      `9-32`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۲۳ و دوم برای ۹ است؛ با خط تیره بین‌شان «23-9» ساخته می‌شود.",
  },
  {
    id: 465,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![3, 3, 10];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `16`,
      `17`,
      `32`,
      `0`,
    ],
    correct: 0,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۳ + ۳ + ۱۰ = ۱۶.",
  },
  {
    id: 466,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(27).unwrap());
}`,
    options: [
      `27`,
      `13`,
      `26`,
      `28`,
    ],
    correct: 0,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲۷ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 467,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 10 >= 2);
}`,
    options: [
      `false`,
      `1`,
      `true`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 2,
    explanation: "مقایسه ۱۰ >= ۲ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 468,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 9;
    x += 7;
    x *= 8;
    println!("{}", x);
}`,
    options: [
      `65`,
      `129`,
      `256`,
      `128`,
    ],
    correct: 3,
    explanation: "x اول ۱۶ و بعد ضربدر ۸ می‌شود ۱۲۸.",
  },
  {
    id: 469,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..17).step_by(4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 4, 8, 12, 16, 17]`,
      `[1, 5, 9, 13, 17]`,
      `[4, 8, 12, 16]`,
      `[0, 4, 8, 12, 16]`,
    ],
    correct: 3,
    explanation: "step_by از صفر با گام ۴ جلو می‌رود و از ۱۷ عبور نمی‌کند؛ نتیجه [0, 4, 8, 12, 16] است.",
  },
  {
    id: 470,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -28 / 5);
}`,
    options: [
      `-3`,
      `-33`,
      `-10`,
      `-5`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۲۸ بر ۵ می‌شود -۵ نه گرد به پایین.",
  },
  {
    id: 471,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=18 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `171`,
      `342`,
      `0`,
      `153`,
    ],
    correct: 0,
    explanation: "بازه ۱..=۱۸ شامل خود ۱۸ هم هست؛ جمع ۱ تا ۱۸ برابر ۱۷۱ می‌شود.",
  },
  {
    id: 472,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let v: Vec<i32> = (1..=6).map(|x| x * 4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[4, 8, 12, 16, 20]`,
      `84`,
      `[0, 4, 8, 12, 16, 20]`,
      `[4, 8, 12, 16, 20, 24]`,
    ],
    correct: 3,
    explanation: "map هر عنصر را در ۴ ضرب می‌کند؛ خروجی collect [4, 8, 12, 16, 20, 24] است.",
  },
  {
    id: 473,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=18).filter(|x| x % 2 == 0).collect();
    println!("{:?}", v);
}`,
    options: [
      `[2, 4, 6, 8, 10, 12, 14, 16, 18]`,
      `(2, 4, 6, 8, 10, 12, 14, 16, 18)`,
      `[18, 16, 14, 12, 10, 8, 6, 4, 2]`,
      `[2, 4, 6, 8, 10, 12, 14, 16]`,
    ],
    correct: 0,
    explanation: "فیلتر مضارب ۲ تا ۱۸ را نگه می‌دارد و collect آن‌ها را وکتور می‌کند: [2, 4, 6, 8, 10, 12, 14, 16, 18].",
  },
  {
    id: 474,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(90);
    v.push(90);
    v.push(20);
    println!("{:?}", v);
}`,
    options: [
      `[90, 90]`,
      `[20, 90, 90]`,
      `[90, 90, 20]`,
      `(90, 90, 20)`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [90, 90, 20].",
  },
  {
    id: 475,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:?}", "dev");
}`,
    options: [
      `"dev"`,
      `dev`,
      `Some(dev)`,
      `'dev'`,
    ],
    correct: 0,
    explanation: "فرمت Debug رشته را همراه کوتیشن دوبل چاپ می‌کند؛ کوتیشن‌ها بخشی از خروجی‌اند.",
  },
  {
    id: 476,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 8 / 3);
}`,
    options: [
      `-2`,
      `2`,
      `4`,
      `3`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۸ تقسیم بر ۳ می‌شود ۲ باقیمانده ۲.",
  },
  {
    id: 477,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 8.pow(3));
}`,
    options: [
      `513`,
      `0`,
      `512`,
      `6561`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۸ به توان ۳ برابر ۵۱۲ است.",
  },
  {
    id: 478,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("c", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `4`,
      `-3`,
      `2`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 479,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 8;
    x *= 8;
    x += 9;
    println!("{}", x);
}`,
    options: [
      `-73`,
      `74`,
      `72`,
      `73`,
    ],
    correct: 3,
    explanation: "x اول ۶۴ و بعد با جمع ۹ می‌شود ۷۳.",
  },
  {
    id: 480,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(22).unwrap());
}`,
    options: [
      `22`,
      `0`,
      `21`,
      `44`,
    ],
    correct: 0,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲۲ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 481,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (5, 7);
    println!("{}", r);
}`,
    options: [
      `-2`,
      `35`,
      `12`,
      `24`,
    ],
    correct: 2,
    explanation: "کلوژر بلافاصله با ورودی‌های ۵ و ۷ فراخوانی شده و ۱۲ می‌دهد.",
  },
  {
    id: 482,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 86);
}`,
    options: [
      ` 86`,
      `086`,
      `680`,
      `86`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 086 است.",
  },
  {
    id: 483,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![53, 77, 83];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `166`,
      `83`,
      `53`,
      `82`,
    ],
    correct: 1,
    explanation: "pop آخرین عنصر یعنی ۸۳ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 484,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(80);
    v.push(50);
    v.push(20);
    println!("{:?}", v);
}`,
    options: [
      `[20, 50, 80]`,
      `[80, 50, 20]`,
      `[80, 50]`,
      `(80, 50, 20)`,
    ],
    correct: 1,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [80, 50, 20].",
  },
  {
    id: 485,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 17 / 3);
}`,
    options: [
      `-5`,
      `10`,
      `5`,
      `6`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۱۷ تقسیم بر ۳ می‌شود ۵ باقیمانده ۲.",
  },
  {
    id: 486,
    topic: "ساختارها و متدها",
    difficulty: "easy",
    code: `struct Rect {
    w: i32,
    h: i32,
}

impl Rect {
    fn area(&self) -> i32 {
        self.w * self.h
    }
}

fn main() {
    let r = Rect { w: 11, h: 12 };
    println!("{}", r.area());
}`,
    options: [
      `134`,
      `133`,
      `264`,
      `132`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۱×۱۲ = ۱۳۲.",
  },
  {
    id: 487,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 49231;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `18`,
      `5`,
      `19`,
      `17`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۴۹۲۳۱ برابر ۱۹ است.",
  },
  {
    id: 488,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(5);
    println!("{}", opt.unwrap_or(30));
}`,
    options: [
      `10`,
      `30`,
      `6`,
      `5`,
    ],
    correct: 3,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۵) داریم همان ۵ چاپ می‌شود.",
  },
  {
    id: 489,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![19, 14, 20, 4];
    println!("{}", v.contains(&83));
}`,
    options: [
      `true`,
      `false`,
      `0`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "عدد ۸۳ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 490,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "fast", "main");
}`,
    options: [
      `{1} {0}`,
      `FAST MAIN`,
      `mainfast`,
      `fast main`,
    ],
    correct: 3,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «fast main».",
  },
  {
    id: 491,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let r: i32 = (1..=7).fold(1, |a, b| a * b);
    println!("{}", r);
}`,
    options: [
      `5040`,
      `5039`,
      `0`,
      `128`,
    ],
    correct: 0,
    explanation: "fold مقدار اولیه را با هر عنصر ترکیب می‌کند؛ نتیجه نهایی ۵۰۴۰ است.",
  },
  {
    id: 492,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "a,b,c".split(',').count());
}`,
    options: [
      `3`,
      `1`,
      `2`,
      `5`,
    ],
    correct: 0,
    explanation: "split حتی بخش خالی بین جداکننده‌های کنار هم را هم یک قطعه می‌شمارد؛ تعداد قطعه‌ها ۳ است.",
  },
  {
    id: 493,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "RUST".to_lowercase());
}`,
    options: [
      `rust `,
      `RUST`,
      `tsur`,
      `rust`,
    ],
    correct: 3,
    explanation: "to_lowercase حالت تمام حروف را عوض می‌کند و «rust» می‌دهد.",
  },
  {
    id: 494,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(70);
    v.push(10);
    v.push(10);
    println!("{:?}", v);
}`,
    options: [
      `(70, 10, 10)`,
      `[70, 10]`,
      `[70, 10, 10]`,
      `[10, 10, 70]`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [70, 10, 10].",
  },
  {
    id: 495,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 65);
}`,
    options: [
      `065`,
      `65`,
      ` 65`,
      `560`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 065 است.",
  },
  {
    id: 496,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=12).filter(|x| x % 3 == 0).collect();
    println!("{:?}", v);
}`,
    options: [
      `[12, 9, 6, 3]`,
      `[3, 6, 9]`,
      `[3, 6, 9, 12]`,
      `(3, 6, 9, 12)`,
    ],
    correct: 2,
    explanation: "فیلتر مضارب ۳ تا ۱۲ را نگه می‌دارد و collect آن‌ها را وکتور می‌کند: [3, 6, 9, 12].",
  },
  {
    id: 497,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 11, B = 12, C = 20 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `12`,
      `-12`,
      `10`,
      `11`,
    ],
    correct: 0,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۲ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 498,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 10 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `14`,
      `15`,
      `28`,
      `10`,
    ],
    correct: 0,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۱۰ یعنی ۱۴ با break برگردانده می‌شود.",
  },
  {
    id: 499,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -22 / 5);
}`,
    options: [
      `-8`,
      `4`,
      `-4`,
      `-3`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۲۲ بر ۵ می‌شود -۴ نه گرد به پایین.",
  },
  {
    id: 500,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('r' as u8 + 3) as char);
}`,
    options: [
      `t`,
      `u`,
      `v`,
      `U`,
    ],
    correct: 1,
    explanation: "کد کاراکتر «r» برابر ۱۸مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «u» چاپ می‌شود.",
  },
];
