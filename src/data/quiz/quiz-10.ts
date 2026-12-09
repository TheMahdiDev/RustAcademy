import type { QuizQuestion } from "@/data/types";

/** بخش ۱۰ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch10: QuizQuestion[] = [
  {
    id: 901,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 11;
    let msg = if x >= 25 { "yes" } else { "no" };
    println!("{}", msg);
}`,
    options: [
      `yesno`,
      `11`,
      `no`,
      `NO`,
    ],
    correct: 2,
    explanation: "if در راست عبارت است؛ شرط برای x = ۱۱ برقرار نیست پس «no» انتخاب می‌شود.",
  },
  {
    id: 902,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", 250u8.checked_add(40));
}`,
    options: [
      `None`,
      `Some(255)`,
      `Some(290)`,
      `0`,
    ],
    correct: 0,
    explanation: "checked_add در سرریز به‌جای مقدار، None برمی‌گرداند و خروجی Debug آن None است.",
  },
  {
    id: 903,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![42, 15, 14];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `None`,
      `Some(14)`,
      `14`,
      `Some(15)`,
    ],
    correct: 1,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۱۴) است.",
  },
  {
    id: 904,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(19));
}`,
    options: [
      `255`,
      `269`,
      `19`,
      `13`,
    ],
    correct: 3,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۶۹ فقط ۱۳ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 905,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 19, 11);
    println!("{}", msg);
}`,
    options: [
      `11-91`,
      `30`,
      `19-11`,
      `11-19`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۱۹ و دوم برای ۱۱ است؛ با خط تیره بین‌شان «19-11» ساخته می‌شود.",
  },
  {
    id: 906,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![15, 14, 10, 4, 14];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `55`,
      `57`,
      `58`,
      `59`,
    ],
    correct: 1,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۵ + ۱۴ + ۱۰ + ۴ + ۱۴ = ۵۷.",
  },
  {
    id: 907,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (4, 12);
    println!("{}", a * b + a);
}`,
    options: [
      `52`,
      `51`,
      `104`,
      `0`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۴ و b = ۱۲؛ پس ۴×۱۲ + ۴ = ۵۲.",
  },
  {
    id: 908,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (6 + 5) * 6);
}`,
    options: [
      `66`,
      `33`,
      `64`,
      `65`,
    ],
    correct: 0,
    explanation: "پرانتز اول اجرا می‌شود: ۱۱ ضربدر ۶ برابر ۶۶ است.",
  },
  {
    id: 909,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (2, 8);
    println!("{}", r);
}`,
    options: [
      `-6`,
      `11`,
      `10`,
      `-10`,
    ],
    correct: 2,
    explanation: "کلوژر بلافاصله با ورودی‌های ۲ و ۸ فراخوانی شده و ۱۰ می‌دهد.",
  },
  {
    id: 910,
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
    let r = Rect { w: 5, h: 15 };
    println!("{}", r.area());
}`,
    options: [
      `74`,
      `75`,
      `40`,
      `80`,
    ],
    correct: 1,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۵×۱۵ = ۷۵.",
  },
  {
    id: 911,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "coffee".replace("e", "a"));
}`,
    options: [
      `coffee`,
      `aaaaaa`,
      `coffae`,
      `coffaa`,
    ],
    correct: 3,
    explanation: "replace همه وقوع‌های «e» را عوض می‌کند نه فقط اولی؛ نتیجه «coffaa» است.",
  },
  {
    id: 912,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("cd");
    s.push_str("go");
    println!("{}", s);
}`,
    options: [
      `gocd`,
      `cd`,
      `cdgo`,
      `cd go`,
    ],
    correct: 2,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «cdgo» است.",
  },
  {
    id: 913,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 3;
        b * 2
    };
    println!("{}", a);
}`,
    options: [
      `0`,
      `8`,
      `6`,
      `12`,
    ],
    correct: 2,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۲ یعنی ۶ به a اختصاص می‌یابد.",
  },
  {
    id: 914,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 18, 11);
    println!("{}", msg);
}`,
    options: [
      `29`,
      `18-11`,
      `11-81`,
      `11-18`,
    ],
    correct: 1,
    explanation: "format! جای‌نگهدار اول برای ۱۸ و دوم برای ۱۱ است؛ با خط تیره بین‌شان «18-11» ساخته می‌شود.",
  },
  {
    id: 915,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 28418;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `23`,
      `28418`,
      `46`,
      `22`,
    ],
    correct: 0,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۲۸۴۱۸ برابر ۲۳ است.",
  },
  {
    id: 916,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (10, 9);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `y = 9`,
      `x = 10 y = 9`,
      `x = 10`,
      `other`,
    ],
    correct: 3,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 917,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5 + 6 * 3);
}`,
    options: [
      `23`,
      `11`,
      `14`,
      `46`,
    ],
    correct: 0,
    explanation: "اولویت ضرب بالاتر است: ۶×۳ = ۱۸ و بعد جمع با ۵ می‌شود ۲۳.",
  },
  {
    id: 918,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn square(x: i32) -> i32 {
    x * x
}

fn main() {
    println!("{}", square(8));
}`,
    options: [
      `66`,
      `0`,
      `8`,
      `64`,
    ],
    correct: 3,
    explanation: "تابع «square» مقدار ۸ را می‌گیرد و بر اساس بدنه‌اش ۶۴ برمی‌گرداند.",
  },
  {
    id: 919,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (1, 6));
}`,
    options: [
      `(1, 6)`,
      `(6, 1)`,
      `(1,6)`,
      `1 6`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (1, 6) است نه حالت بدون فاصله.",
  },
  {
    id: 920,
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
    let p = Point::new(7, 14);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `84`,
      `42`,
      `85`,
      `98`,
    ],
    correct: 0,
    explanation: "p.x = ۷ و p.y = ۱۴؛ ترکیب خواسته‌شده ۸۴ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 921,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x *= 3;
    x += 4;
    println!("{}", x);
}`,
    options: [
      `21`,
      `17`,
      `15`,
      `19`,
    ],
    correct: 3,
    explanation: "x اول ۱۵ و بعد با جمع ۴ می‌شود ۱۹.",
  },
  {
    id: 922,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -12 % 8);
}`,
    options: [
      `-2`,
      `-4`,
      `-3`,
      `0`,
    ],
    correct: 1,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۱۲ % ۸ برابر -۴ است نه ۴.",
  },
  {
    id: 923,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "ha".repeat(3));
}`,
    options: [
      `hahaha`,
      `ha ha ha`,
      `ha3`,
      `hahahaha`,
    ],
    correct: 0,
    explanation: "repeat رشته را ۳ بار پشت‌سرهم تکرار می‌کند و «hahaha» می‌سازد.",
  },
  {
    id: 924,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(13));
}`,
    options: [
      `0`,
      `255`,
      `7`,
      `263`,
    ],
    correct: 1,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 925,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=5 {
        for j in 1..=5 {
            s += i * j;
        }
    }
    println!("{}", s);
}`,
    options: [
      `25`,
      `-225`,
      `223`,
      `225`,
    ],
    correct: 3,
    explanation: "حلقه بیرونی ۵ بار و درونی ۵ بار اجرا می‌شود؛ جمع حاصل‌ضرب‌ها برابر ۲۲۵ است.",
  },
  {
    id: 926,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -29 % 7);
}`,
    options: [
      `-1`,
      `6`,
      `-2`,
      `0`,
    ],
    correct: 0,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۹ % ۷ برابر -۱ است نه ۶.",
  },
  {
    id: 927,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).skip(2).take(2).collect();
    println!("{:?}", v);
}`,
    options: [
      `[2, 3, 4]`,
      `[2, 3]`,
      `[3, 4]`,
      `[3, 2]`,
    ],
    correct: 1,
    explanation: "skip ۲ عنصر اول را می‌پرد و take ۲ عنصر بعدی را برمی‌دارد: [2, 3].",
  },
  {
    id: 928,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![5, 43, 18, 30, 13];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `None`,
      `Some(5)`,
      `5`,
      `Some(6)`,
    ],
    correct: 1,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۵) است.",
  },
  {
    id: 929,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 19;
    let x = x as f64 / 2.0;
    println!("{}", x);
}`,
    options: [
      `9`,
      `5.9`,
      `9.5`,
      `10`,
    ],
    correct: 2,
    explanation: "shadowing با نوع جدید مجاز است؛ حاصل تقسیم ۱۹ بر ۲٫۰ عدد اعشاری ۹.۵ است و Display اعداد صحیح اعشاری را بدون ممیز نشان می‌دهد.",
  },
  {
    id: 930,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (13, 5);
    println!("{}", a * b + a);
}`,
    options: [
      `76`,
      `0`,
      `78`,
      `77`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۱۳ و b = ۵؛ پس ۱۳×۵ + ۱۳ = ۷۸.",
  },
  {
    id: 931,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![11, 57, 26, 61];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[11, 26, 57, 61]`,
      `[61, 26, 57, 11]`,
      `[11, 57, 26, 61]`,
      `[11, 26]`,
    ],
    correct: 0,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [11, 26, 57, 61] می‌شود.",
  },
  {
    id: 932,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["z", "y", "y", "x", "z", "y", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `3`,
      `4`,
      `5`,
      `2`,
    ],
    correct: 1,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 933,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 28, 10);
    println!("{}", msg);
}`,
    options: [
      `28-10`,
      `10-28`,
      `38`,
      `01-82`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۲۸ و دوم برای ۱۰ است؛ با خط تیره بین‌شان «28-10» ساخته می‌شود.",
  },
  {
    id: 934,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    match opt {
        Some(x) => println!("{}", x * 2),
        None => println!("0"),
    }
}`,
    options: [
      `0`,
      `28`,
      `14`,
      `Some(28)`,
    ],
    correct: 0,
    explanation: "مقدار None است پس بازوی None اجرا و صفر چاپ می‌شود.",
  },
  {
    id: 935,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (9, 7);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `7 9`,
      `9 7`,
      `18`,
      `14`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۷ و ۹ است.",
  },
  {
    id: 936,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 2.pow(2));
}`,
    options: [
      `0`,
      `-4`,
      `2`,
      `4`,
    ],
    correct: 3,
    explanation: "متد pow توان می‌گیرد: ۲ به توان ۲ برابر ۴ است.",
  },
  {
    id: 937,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![19, 18, 19];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `28`,
      `58`,
      `0`,
      `56`,
    ],
    correct: 3,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۹ + ۱۸ + ۱۹ = ۵۶.",
  },
  {
    id: 938,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 11);
}`,
    options: [
      `110`,
      `011`,
      ` 11`,
      `11`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 011 است.",
  },
  {
    id: 939,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "go".repeat(4));
}`,
    options: [
      `go go go go`,
      `gogogogogo`,
      `gogogogo`,
      `go4`,
    ],
    correct: 2,
    explanation: "repeat رشته را ۴ بار پشت‌سرهم تکرار می‌کند و «gogogogo» می‌سازد.",
  },
  {
    id: 940,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<4}|", 777);
}`,
    options: [
      `777  |`,
      `777 |`,
      ` 777|`,
      `777|`,
    ],
    correct: 1,
    explanation: "چپ‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 941,
    topic: "رشته‌ها",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", "راست".len());
}`,
    options: [
      `8`,
      `12`,
      `7`,
      `0`,
    ],
    correct: 0,
    explanation: "حروف فارسی در UTF-8 دو بایتی‌اند؛ ۴ حرف یعنی ۸ بایت و در کل len برابر ۸ است.",
  },
  {
    id: 942,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (12, 3);
    println!("{}", a * b + a);
}`,
    options: [
      `46`,
      `36`,
      `48`,
      `15`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۱۲ و b = ۳؛ پس ۱۲×۳ + ۱۲ = ۴۸.",
  },
  {
    id: 943,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 92031;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `16`,
      `30`,
      `7`,
      `15`,
    ],
    correct: 3,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۹۲۰۳۱ برابر ۱۵ است.",
  },
  {
    id: 944,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (5, 2);
    println!("{}", r);
}`,
    options: [
      `3`,
      `-7`,
      `8`,
      `7`,
    ],
    correct: 3,
    explanation: "کلوژر بلافاصله با ورودی‌های ۵ و ۲ فراخوانی شده و ۷ می‌دهد.",
  },
  {
    id: 945,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 90035;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `0`,
      `34`,
      `17`,
      `16`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۹۰۰۳۵ برابر ۱۷ است.",
  },
  {
    id: 946,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (1..=16).sum();
    println!("{}", s);
}`,
    options: [
      `-136`,
      `120`,
      `136`,
      `0`,
    ],
    correct: 2,
    explanation: "جمع بازه ۱ تا ۱۶ (شامل دو سر) برابر ۱۳۶ است.",
  },
  {
    id: 947,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn triple(x: i32) -> i32 {
    x * 3
}

fn main() {
    println!("{}", triple(7));
}`,
    options: [
      `21`,
      `19`,
      `7`,
      `9`,
    ],
    correct: 0,
    explanation: "تابع «triple» مقدار ۷ را می‌گیرد و بر اساس بدنه‌اش ۲۱ برمی‌گرداند.",
  },
  {
    id: 948,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (4..=18).sum();
    println!("{}", s);
}`,
    options: [
      `-165`,
      `166`,
      `167`,
      `165`,
    ],
    correct: 3,
    explanation: "جمع بازه ۴ تا ۱۸ (شامل دو سر) برابر ۱۶۵ است.",
  },
  {
    id: 949,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (5..=18).sum();
    println!("{}", s);
}`,
    options: [
      `160`,
      `14`,
      `0`,
      `161`,
    ],
    correct: 3,
    explanation: "جمع بازه ۵ تا ۱۸ (شامل دو سر) برابر ۱۶۱ است.",
  },
  {
    id: 950,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (5..=15).sum();
    println!("{}", s);
}`,
    options: [
      `-110`,
      `110`,
      `105`,
      `0`,
    ],
    correct: 1,
    explanation: "جمع بازه ۵ تا ۱۵ (شامل دو سر) برابر ۱۱۰ است.",
  },
  {
    id: 951,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4.pow(5));
}`,
    options: [
      `512`,
      `9`,
      `1024`,
      `1023`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۴ به توان ۵ برابر ۱۰۲۴ است.",
  },
  {
    id: 952,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![20, 13, 15];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `49`,
      `96`,
      `50`,
      `48`,
    ],
    correct: 3,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۲۰ + ۱۳ + ۱۵ = ۴۸.",
  },
  {
    id: 953,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5 + 2 * 3);
}`,
    options: [
      `11`,
      `0`,
      `13`,
      `12`,
    ],
    correct: 0,
    explanation: "اولویت ضرب بالاتر است: ۲×۳ = ۶ و بعد جمع با ۵ می‌شود ۱۱.",
  },
  {
    id: 954,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (9, 5);
    println!("{}", a * b + a);
}`,
    options: [
      `54`,
      `14`,
      `0`,
      `27`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۹ و b = ۵؛ پس ۹×۵ + ۹ = ۵۴.",
  },
  {
    id: 955,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "chars";
    println!("{}", s.chars().nth(3).unwrap());
}`,
    options: [
      `r`,
      `c`,
      `s`,
      `h`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۳ رشته «chars» کاراکتر «r» است.",
  },
  {
    id: 956,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..15).step_by(4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 4, 8, 12, 15]`,
      `[4, 8, 12]`,
      `[0, 4, 8, 12]`,
      `[1, 5, 9, 13]`,
    ],
    correct: 2,
    explanation: "step_by از صفر با گام ۴ جلو می‌رود و از ۱۵ عبور نمی‌کند؛ نتیجه [0, 4, 8, 12] است.",
  },
  {
    id: 957,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("key", 21);
    m.insert("y", 61);
    println!("{}", *m.get("key").unwrap());
}`,
    options: [
      `20`,
      `0`,
      `21`,
      `10`,
    ],
    correct: 2,
    explanation: "get برای کلید «key» Some(&۲۱) می‌دهد و با unwrap و * مقدار ۲۱ چاپ می‌شود.",
  },
  {
    id: 958,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (6, 8));
}`,
    options: [
      `6 8`,
      `(8, 6)`,
      `(6,8)`,
      `(6, 8)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (6, 8) است نه حالت بدون فاصله.",
  },
  {
    id: 959,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    m.insert("c", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `-3`,
      `0`,
      `3`,
      `4`,
    ],
    correct: 2,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 960,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(22));
}`,
    options: [
      `22`,
      `255`,
      `16`,
      `272`,
    ],
    correct: 2,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۷۲ فقط ۱۶ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 961,
    topic: "رشته‌ها",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", "دنیا".len());
}`,
    options: [
      `10`,
      `4`,
      `8`,
      `16`,
    ],
    correct: 2,
    explanation: "حروف فارسی در UTF-8 دو بایتی‌اند؛ ۴ حرف یعنی ۸ بایت و در کل len برابر ۸ است.",
  },
  {
    id: 962,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 59220;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `17`,
      `18`,
      `19`,
      `20`,
    ],
    correct: 1,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۵۹۲۲۰ برابر ۱۸ است.",
  },
  {
    id: 963,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..6 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `13`,
      `36`,
      `21`,
      `15`,
    ],
    correct: 3,
    explanation: "بازه ۰..۶ عدد ۶ را شامل نمی‌شود؛ جمع اعداد ۰ تا ۵ برابر ۱۵ است.",
  },
  {
    id: 964,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "abcdef";
    println!("{}", &s[3..5]);
}`,
    options: [
      `ef`,
      `abcdef`,
      `def`,
      `de`,
    ],
    correct: 3,
    explanation: "برش [۳..۵] از ایندکس ۳ شروع و قبل از ۵ تمام می‌شود؛ نتیجه «de» است.",
  },
  {
    id: 965,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![67, 95, 21];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `0`,
      `42`,
      `21`,
      `20`,
    ],
    correct: 2,
    explanation: "pop آخرین عنصر یعنی ۲۱ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 966,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (4, 6);
    println!("{}", r);
}`,
    options: [
      `12`,
      `0`,
      `10`,
      `-10`,
    ],
    correct: 2,
    explanation: "کلوژر بلافاصله با ورودی‌های ۴ و ۶ فراخوانی شده و ۱۰ می‌دهد.",
  },
  {
    id: 967,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).skip(1).take(2).collect();
    println!("{:?}", v);
}`,
    options: [
      `[1, 2, 3]`,
      `[1, 2]`,
      `[2, 1]`,
      `[2, 3]`,
    ],
    correct: 1,
    explanation: "skip ۱ عنصر اول را می‌پرد و take ۲ عنصر بعدی را برمی‌دارد: [1, 2].",
  },
  {
    id: 968,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("ef");
    s.push_str("xy");
    println!("{}", s);
}`,
    options: [
      `ef xy`,
      `xyef`,
      `ef`,
      `efxy`,
    ],
    correct: 3,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «efxy» است.",
  },
  {
    id: 969,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 2;
    let x = N * 8;
    println!("{}", x);
}`,
    options: [
      `16`,
      `17`,
      `-16`,
      `32`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۲ است و در ضرب ۸ حاصل ۱۶ چاپ می‌شود.",
  },
  {
    id: 970,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    let opt = Some(13);
    if let Some(x) = opt {
        println!("{}", x * 3);
    } else {
        println!("none");
    }
}`,
    options: [
      `93`,
      `39`,
      `none`,
      `Some(39)`,
    ],
    correct: 1,
    explanation: "الگوی if let مقدار ۱۳ را باز می‌کند و حاصل ضرب در ۳ یعنی ۳۹ چاپ می‌شود.",
  },
  {
    id: 971,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![12, 15, 26, 6, 20];
    println!("{}", v.contains(&75));
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `0`,
      `true`,
      `false`,
    ],
    correct: 3,
    explanation: "عدد ۷۵ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 972,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 6;
    let x = N * 8;
    println!("{}", x);
}`,
    options: [
      `48`,
      `49`,
      `-48`,
      `46`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۶ است و در ضرب ۸ حاصل ۴۸ چاپ می‌شود.",
  },
  {
    id: 973,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = String::new();
    for i in (1..=6).rev() {
        s.push_str(&i.to_string());
    }
    println!("{}", s);
}`,
    options: [
      `21`,
      `123456`,
      `654321`,
      `111111`,
    ],
    correct: 2,
    explanation: "بازه با .rev() برعکس می‌شود؛ ارقام از ۶ تا ۱ پشت‌سرهم به رشته اضافه و عدد ۶۵۴۳۲۱ چاپ می‌شود.",
  },
  {
    id: 974,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (7, 1);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `1 7`,
      `7 1`,
      `2`,
      `14`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۱ و ۷ است.",
  },
  {
    id: 975,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 29;
    let msg = if x > 10 { "big" } else { "small" };
    println!("{}", msg);
}`,
    options: [
      `bigsmall`,
      `29`,
      `big`,
      `small`,
    ],
    correct: 2,
    explanation: "if در راست عبارت است؛ شرط برای x = ۲۹ برقرار پس «big» انتخاب می‌شود.",
  },
  {
    id: 976,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 4;
    let x = N * 2;
    println!("{}", x);
}`,
    options: [
      `10`,
      `8`,
      `-8`,
      `0`,
    ],
    correct: 1,
    explanation: "ثابت N برابر ۴ است و در ضرب ۲ حاصل ۸ چاپ می‌شود.",
  },
  {
    id: 977,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>6}|", 777);
}`,
    options: [
      `   777|`,
      `777|`,
      `    777|`,
      `777   |`,
    ],
    correct: 0,
    explanation: "راست‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 978,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![24, 7, 20, 24, 29, 7];
    println!("{}", v.contains(&20));
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `false`,
      `1`,
      `true`,
    ],
    correct: 3,
    explanation: "عدد ۲۰ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 979,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![19, 5, 1, 1];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `-26`,
      `26`,
      `28`,
      `24`,
    ],
    correct: 1,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۹ + ۵ + ۱ + ۱ = ۲۶.",
  },
  {
    id: 980,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 19 == 11);
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `true`,
      `false`,
      `0`,
    ],
    correct: 2,
    explanation: "مقایسه ۱۹ == ۱۱ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 981,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("ok");
    s.push_str("hi");
    println!("{}", s);
}`,
    options: [
      `ok hi`,
      `ok`,
      `hiok`,
      `okhi`,
    ],
    correct: 3,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «okhi» است.",
  },
  {
    id: 982,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -6 / 4);
}`,
    options: [
      `-1`,
      `-3`,
      `0`,
      `1`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۶ بر ۴ می‌شود -۱ نه گرد به پایین.",
  },
  {
    id: 983,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (11, 0);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 11`,
      `other`,
      `y = 12`,
      `x = 11 y = 12`,
    ],
    correct: 0,
    explanation: "بازوی (0, y) چون مختص اول صفر نیست رد و الگوی (x, 0) با x = ۱۱ اجرا می‌شود.",
  },
  {
    id: 984,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("key", 27);
    m.insert("other", 74);
    println!("{}", *m.get("key").unwrap());
}`,
    options: [
      `28`,
      `26`,
      `27`,
      `-27`,
    ],
    correct: 2,
    explanation: "get برای کلید «key» Some(&۲۷) می‌دهد و با unwrap و * مقدار ۲۷ چاپ می‌شود.",
  },
  {
    id: 985,
    topic: "توابع و بازگشت",
    difficulty: "hard",
    code: `fn fib(n: u32) -> u32 {
    if n < 2 {
        return n;
    }
    fib(n - 1) + fib(n - 2)
}

fn main() {
    println!("{}", fib(6));
}`,
    options: [
      `8`,
      `10`,
      `13`,
      `6`,
    ],
    correct: 0,
    explanation: "دنباله فیبوناچی از fib(0)=۰ شروع می‌شود؛ fib(۶) برابر ۸ است.",
  },
  {
    id: 986,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(28));
}`,
    options: [
      `14`,
      `-28`,
      `28`,
      `30`,
    ],
    correct: 2,
    explanation: "روی None مقدار پیش‌فرض ۲۸ برگردانده می‌شود.",
  },
  {
    id: 987,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 10;
    let x = N * 4;
    println!("{}", x);
}`,
    options: [
      `40`,
      `0`,
      `39`,
      `38`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۱۰ است و در ضرب ۴ حاصل ۴۰ چاپ می‌شود.",
  },
  {
    id: 988,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(8).map(|x| x * 6);
    println!("{}", r.unwrap());
}`,
    options: [
      `24`,
      `50`,
      `48`,
      `47`,
    ],
    correct: 2,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۸ ضربدر ۶ برابر ۴۸ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 989,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![28, 17, 10, 12];
    println!("{}", v.contains(&12));
}`,
    options: [
      `1`,
      `خطای کامپایل می‌شود`,
      `true`,
      `false`,
    ],
    correct: 2,
    explanation: "عدد ۱۲ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 990,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -10 / 6);
}`,
    options: [
      `-2`,
      `-16`,
      `-1`,
      `-3`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۱۰ بر ۶ می‌شود -۱ نه گرد به پایین.",
  },
  {
    id: 991,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("c", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `0`,
      `6`,
      `-3`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 992,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "safe", "iron");
}`,
    options: [
      `safe iron`,
      `ironsafe`,
      `SAFE IRON`,
      `{1} {0}`,
    ],
    correct: 0,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «safe iron».",
  },
  {
    id: 993,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (4 + 3) * 5);
}`,
    options: [
      `17`,
      `35`,
      `33`,
      `23`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۷ ضربدر ۵ برابر ۳۵ است.",
  },
  {
    id: 994,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 7.pow(2));
}`,
    options: [
      `14`,
      `0`,
      `49`,
      `50`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۷ به توان ۲ برابر ۴۹ است.",
  },
  {
    id: 995,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (7, 4);
    println!("{}", r);
}`,
    options: [
      `11`,
      `28`,
      `9`,
      `5`,
    ],
    correct: 0,
    explanation: "کلوژر بلافاصله با ورودی‌های ۷ و ۴ فراخوانی شده و ۱۱ می‌دهد.",
  },
  {
    id: 996,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 45);
    m.insert("y", 63);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `43`,
      `45`,
      `22`,
      `44`,
    ],
    correct: 1,
    explanation: "get برای کلید «a» Some(&۴۵) می‌دهد و با unwrap و * مقدار ۴۵ چاپ می‌شود.",
  },
  {
    id: 997,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 41 / 5);
}`,
    options: [
      `0`,
      `8`,
      `10`,
      `-8`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۴۱ تقسیم بر ۵ می‌شود ۸ باقیمانده ۱.",
  },
  {
    id: 998,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 9;
    let x = N * 2;
    println!("{}", x);
}`,
    options: [
      `0`,
      `36`,
      `9`,
      `18`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۹ است و در ضرب ۲ حاصل ۱۸ چاپ می‌شود.",
  },
  {
    id: 999,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 5;
        b * 7
    };
    println!("{}", a);
}`,
    options: [
      `-35`,
      `0`,
      `17`,
      `35`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۷ یعنی ۳۵ به a اختصاص می‌یابد.",
  },
  {
    id: 1000,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 17 / 2);
}`,
    options: [
      `7`,
      `10`,
      `9`,
      `8`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۱۷ تقسیم بر ۲ می‌شود ۸ باقیمانده ۱.",
  },
];
