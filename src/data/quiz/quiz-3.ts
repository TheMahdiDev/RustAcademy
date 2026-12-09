import type { QuizQuestion } from "@/data/types";

/** بخش ۳ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch3: QuizQuestion[] = [
  {
    id: 201,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 5;
    let x = N * 7;
    println!("{}", x);
}`,
    options: [
      `70`,
      `35`,
      `17`,
      `36`,
    ],
    correct: 1,
    explanation: "ثابت N برابر ۵ است و در ضرب ۷ حاصل ۳۵ چاپ می‌شود.",
  },
  {
    id: 202,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    let opt = Some(19);
    if let Some(x) = opt {
        println!("{}", x * 3);
    } else {
        println!("none");
    }
}`,
    options: [
      `75`,
      `none`,
      `57`,
      `Some(57)`,
    ],
    correct: 2,
    explanation: "الگوی if let مقدار ۱۹ را باز می‌کند و حاصل ضرب در ۳ یعنی ۵۷ چاپ می‌شود.",
  },
  {
    id: 203,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 3.pow(2));
}`,
    options: [
      `0`,
      `4`,
      `9`,
      `5`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۳ به توان ۲ برابر ۹ است.",
  },
  {
    id: 204,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 8);
}`,
    options: [
      `008`,
      `  8`,
      `8`,
      `08`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 008 است.",
  },
  {
    id: 205,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let r: i32 = (1..=5).fold(1, |a, b| a * b);
    println!("{}", r);
}`,
    options: [
      `120`,
      `122`,
      `0`,
      `119`,
    ],
    correct: 0,
    explanation: "fold مقدار اولیه را با هر عنصر ترکیب می‌کند؛ نتیجه نهایی ۱۲۰ است.",
  },
  {
    id: 206,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'o' as u32);
}`,
    options: [
      `111`,
      `0`,
      `109`,
      `222`,
    ],
    correct: 0,
    explanation: "کد یونیکد کاراکتر «o» برابر ۱۱۱ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 207,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 43);
    m.insert("other", 83);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `43`,
      `42`,
      `-43`,
      `86`,
    ],
    correct: 0,
    explanation: "get برای کلید «x» Some(&۴۳) می‌دهد و با unwrap و * مقدار ۴۳ چاپ می‌شود.",
  },
  {
    id: 208,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![1, 3, 5, 10];
    println!("{}", v.contains(&3));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `true`,
      `1`,
    ],
    correct: 2,
    explanation: "عدد ۳ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 209,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (7, 4);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `4 7`,
      `14`,
      `8`,
      `7 4`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۴ و ۷ است.",
  },
  {
    id: 210,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(14));
}`,
    options: [
      `264`,
      `255`,
      `0`,
      `8`,
    ],
    correct: 1,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 211,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('w' as u8 + 2) as char);
}`,
    options: [
      `y`,
      `Y`,
      `x`,
      `z`,
    ],
    correct: 0,
    explanation: "کد کاراکتر «w» برابر ۲۳مین حرف است؛ با افزودن ۲ واحد و تبدیل به char کاراکتر «y» چاپ می‌شود.",
  },
  {
    id: 212,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 11;
    let f = |x| x + n;
    println!("{}", f(4));
}`,
    options: [
      `0`,
      `11`,
      `15`,
      `14`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۱۱ را از محیط می‌گیرد؛ برای ورودی ۴ خروجی ۱۵ می‌شود.",
  },
  {
    id: 213,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 16;
    let x = x as f64 / 2.0;
    println!("{}", x);
}`,
    options: [
      `8.5`,
      `8 `,
      `8.0`,
      `8`,
    ],
    correct: 3,
    explanation: "shadowing با نوع جدید مجاز است؛ حاصل تقسیم ۱۶ بر ۲٫۰ عدد اعشاری ۸ است و Display اعداد صحیح اعشاری را بدون ممیز نشان می‌دهد.",
  },
  {
    id: 214,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (2 + 6) * 2);
}`,
    options: [
      `17`,
      `15`,
      `16`,
      `8`,
    ],
    correct: 2,
    explanation: "پرانتز اول اجرا می‌شود: ۸ ضربدر ۲ برابر ۱۶ است.",
  },
  {
    id: 215,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (7 + 2) * 3);
}`,
    options: [
      `26`,
      `27`,
      `25`,
      `23`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۹ ضربدر ۳ برابر ۲۷ است.",
  },
  {
    id: 216,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>5}|", 55);
}`,
    options: [
      `55|`,
      `   55|`,
      `    55|`,
      `55   |`,
    ],
    correct: 1,
    explanation: "راست‌چین در پهنای ۵ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 217,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 12 > 16);
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `true`,
      `false`,
      `0`,
    ],
    correct: 2,
    explanation: "مقایسه ۱۲ > ۱۶ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 218,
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
    let p = Point::new(5, 5);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `10`,
      `55`,
      `25`,
      `53`,
    ],
    correct: 1,
    explanation: "p.x = ۵ و p.y = ۵؛ ترکیب خواسته‌شده ۵۵ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 219,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 9;
        b * 8
    };
    println!("{}", a);
}`,
    options: [
      `72`,
      `9`,
      `70`,
      `36`,
    ],
    correct: 0,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۸ یعنی ۷۲ به a اختصاص می‌یابد.",
  },
  {
    id: 220,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 21, 16);
    println!("{}", msg);
}`,
    options: [
      `61-12`,
      `21-16`,
      `16-21`,
      `37`,
    ],
    correct: 1,
    explanation: "format! جای‌نگهدار اول برای ۲۱ و دوم برای ۱۶ است؛ با خط تیره بین‌شان «21-16» ساخته می‌شود.",
  },
  {
    id: 221,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let v: Vec<i32> = (1..=7).map(|x| x * 4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 4, 8, 12, 16, 20, 24]`,
      `[4, 8, 12, 16, 20, 24, 28]`,
      `[4, 8, 12, 16, 20, 24]`,
      `112`,
    ],
    correct: 1,
    explanation: "map هر عنصر را در ۴ ضرب می‌کند؛ خروجی collect [4, 8, 12, 16, 20, 24, 28] است.",
  },
  {
    id: 222,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 13;
    let x = x as f64 / 2.0;
    println!("{}", x);
}`,
    options: [
      `6.5`,
      `5.6`,
      `6`,
      `7`,
    ],
    correct: 0,
    explanation: "shadowing با نوع جدید مجاز است؛ حاصل تقسیم ۱۳ بر ۲٫۰ عدد اعشاری ۶.۵ است و Display اعداد صحیح اعشاری را بدون ممیز نشان می‌دهد.",
  },
  {
    id: 223,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![43, 10, 26];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `43`,
      `Some(43)`,
      `Some(44)`,
      `None`,
    ],
    correct: 1,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۳) است.",
  },
  {
    id: 224,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 13 > 9);
}`,
    options: [
      `false`,
      `true`,
      `1`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "مقایسه ۱۳ > ۹ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 225,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(70);
    v.push(60);
    v.push(60);
    println!("{:?}", v);
}`,
    options: [
      `[70, 60]`,
      `[60, 60, 70]`,
      `(70, 60, 60)`,
      `[70, 60, 60]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [70, 60, 60].",
  },
  {
    id: 226,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 354 as u8);
}`,
    options: [
      `97`,
      `98`,
      `100`,
      `354`,
    ],
    correct: 1,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۵۴ در قالب u8 به‌صورت ۳۵۴ % ۲۵۶ = ۹۸ ذخیره می‌شود.",
  },
  {
    id: 227,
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
    let r = Rect { w: 8, h: 14 };
    println!("{}", r.area());
}`,
    options: [
      `-112`,
      `110`,
      `112`,
      `44`,
    ],
    correct: 2,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۸×۱۴ = ۱۱۲.",
  },
  {
    id: 228,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 46 / 7);
}`,
    options: [
      `-6`,
      `12`,
      `0`,
      `6`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۴۶ تقسیم بر ۷ می‌شود ۶ باقیمانده ۴.",
  },
  {
    id: 229,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(6));
}`,
    options: [
      `256`,
      `0`,
      `6`,
      `255`,
    ],
    correct: 1,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۵۶ فقط ۰ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 230,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 17 >= 8);
}`,
    options: [
      `false`,
      `true`,
      `1`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "مقایسه ۱۷ >= ۸ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 231,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("c", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `2`,
      `3`,
      `4`,
      `6`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 232,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 14);
    m.insert("c", 84);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `-14`,
      `14`,
      `7`,
      `15`,
    ],
    correct: 1,
    explanation: "get برای کلید «x» Some(&۱۴) می‌دهد و با unwrap و * مقدار ۱۴ چاپ می‌شود.",
  },
  {
    id: 233,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 1;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `high`,
      `low`,
      `LOW`,
      `mid`,
    ],
    correct: 1,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۱ در بازه «low» قرار می‌گیرد.",
  },
  {
    id: 234,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("cd");
    s.push_str("xy");
    println!("{}", s);
}`,
    options: [
      `cdxy`,
      `xycd`,
      `cd`,
      `cd xy`,
    ],
    correct: 0,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «cdxy» است.",
  },
  {
    id: 235,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["y", "y", "x", "y", "z", "z", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `8`,
      `2`,
      `7`,
      `4`,
    ],
    correct: 3,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 236,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (12, 15));
}`,
    options: [
      `(15, 12)`,
      `12 15`,
      `(12,15)`,
      `(12, 15)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (12, 15) است نه حالت بدون فاصله.",
  },
  {
    id: 237,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn main() {
    let mut n = 6;
    let mut f = 1;
    while n > 1 {
        f *= n;
        n -= 1;
    }
    println!("{}", f);
}`,
    options: [
      `722`,
      `1440`,
      `64`,
      `720`,
    ],
    correct: 3,
    explanation: "حلقه while ضرب‌های ۶ تا ۲ را در f انباشته و ۷۲۰ چاپ می‌شود.",
  },
  {
    id: 238,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "bytes";
    println!("{}", s.chars().nth(3).unwrap());
}`,
    options: [
      `e`,
      `y`,
      `b`,
      `Some(e)`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۳ رشته «bytes» کاراکتر «e» است.",
  },
  {
    id: 239,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 2;
        if c > 32 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `-34`,
      `17`,
      `32`,
      `34`,
    ],
    correct: 3,
    explanation: "حلقه با گام ۲ جلو می‌رود و اولین مقدار بیشتر از ۳۲ یعنی ۳۴ با break برگردانده می‌شود.",
  },
  {
    id: 240,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 7 > 15);
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `false`,
      `0`,
      `true`,
    ],
    correct: 1,
    explanation: "مقایسه ۷ > ۱۵ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 241,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", '8' as u32);
}`,
    options: [
      `28`,
      `112`,
      `65`,
      `56`,
    ],
    correct: 3,
    explanation: "کد یونیکد کاراکتر «8» برابر ۵۶ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 242,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 31 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `32`,
      `33`,
      `35`,
      `-35`,
    ],
    correct: 2,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۳۱ یعنی ۳۵ با break برگردانده می‌شود.",
  },
  {
    id: 243,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 4;
        b * 7
    };
    println!("{}", a);
}`,
    options: [
      `14`,
      `28`,
      `30`,
      `27`,
    ],
    correct: 1,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۷ یعنی ۲۸ به a اختصاص می‌یابد.",
  },
  {
    id: 244,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(18));
}`,
    options: [
      `-18`,
      `0`,
      `18`,
      `9`,
    ],
    correct: 2,
    explanation: "روی None مقدار پیش‌فرض ۱۸ برگردانده می‌شود.",
  },
  {
    id: 245,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![10, 80, 38, 59];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[10, 38, 59, 80]`,
      `[10, 80, 38, 59]`,
      `[10, 38]`,
      `[59, 38, 80, 10]`,
    ],
    correct: 0,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [10, 38, 59, 80] می‌شود.",
  },
  {
    id: 246,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (2 + 7) * 2);
}`,
    options: [
      `17`,
      `0`,
      `20`,
      `18`,
    ],
    correct: 3,
    explanation: "پرانتز اول اجرا می‌شود: ۹ ضربدر ۲ برابر ۱۸ است.",
  },
  {
    id: 247,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 3;
    let x = N * 5;
    println!("{}", x);
}`,
    options: [
      `15`,
      `0`,
      `14`,
      `30`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۳ است و در ضرب ۵ حاصل ۱۵ چاپ می‌شود.",
  },
  {
    id: 248,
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
    let p = Point::new(6, 13);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `71`,
      `73`,
      `74`,
      `0`,
    ],
    correct: 1,
    explanation: "p.x = ۶ و p.y = ۱۳؛ ترکیب خواسته‌شده ۷۳ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 249,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 31);
    m.insert("y", 96);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `32`,
      `31`,
      `29`,
      `30`,
    ],
    correct: 1,
    explanation: "get برای کلید «b» Some(&۳۱) می‌دهد و با unwrap و * مقدار ۳۱ چاپ می‌شود.",
  },
  {
    id: 250,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 2;
    x += 5;
    x -= 2;
    println!("{}", x);
}`,
    options: [
      `6`,
      `4`,
      `5`,
      `7`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۲ + ۵ = ۷ و سپس منها ی ۲ می‌شود ۵.",
  },
  {
    id: 251,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 9.pow(4));
}`,
    options: [
      `6561`,
      `13122`,
      `3280`,
      `36`,
    ],
    correct: 0,
    explanation: "متد pow توان می‌گیرد: ۹ به توان ۴ برابر ۶۵۶۱ است.",
  },
  {
    id: 252,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 4, 23);
    println!("{}", msg);
}`,
    options: [
      `32-4`,
      `23-4`,
      `27`,
      `4-23`,
    ],
    correct: 3,
    explanation: "format! جای‌نگهدار اول برای ۴ و دوم برای ۲۳ است؛ با خط تیره بین‌شان «4-23» ساخته می‌شود.",
  },
  {
    id: 253,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "ok");
}`,
    options: [
      `Some(ok)`,
      `'ok'`,
      `"ok'`,
      `ok`,
    ],
    correct: 3,
    explanation: "فرمت Display رشته را بدون هیچ کوتیشنی چاپ می‌کند: ok.",
  },
  {
    id: 254,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 2;
        b * 7
    };
    println!("{}", a);
}`,
    options: [
      `9`,
      `14`,
      `7`,
      `15`,
    ],
    correct: 1,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۷ یعنی ۱۴ به a اختصاص می‌یابد.",
  },
  {
    id: 255,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![10, 41, 43, 26];
    println!("{}", v[2]);
}`,
    options: [
      `26`,
      `-43`,
      `21`,
      `43`,
    ],
    correct: 3,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۲] عنصر ۳-ام لیست یعنی ۴۳ است.",
  },
  {
    id: 256,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rustacean";
    println!("{}", &s[3..6]);
}`,
    options: [
      `tace`,
      `tac`,
      `rustacean`,
      `ace`,
    ],
    correct: 1,
    explanation: "برش [۳..۶] از ایندکس ۳ شروع و قبل از ۶ تمام می‌شود؛ نتیجه «tac» است.",
  },
  {
    id: 257,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 12, 19);
    println!("{}", msg);
}`,
    options: [
      `31`,
      `91-21`,
      `12-19`,
      `19-12`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۱۲ و دوم برای ۱۹ است؛ با خط تیره بین‌شان «12-19» ساخته می‌شود.",
  },
  {
    id: 258,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 97076;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `29`,
      `27`,
      `28`,
      `0`,
    ],
    correct: 0,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۹۷۰۷۶ برابر ۲۹ است.",
  },
  {
    id: 259,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 28089;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `5`,
      `29`,
      `25`,
      `27`,
    ],
    correct: 3,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۲۸۰۸۹ برابر ۲۷ است.",
  },
  {
    id: 260,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (2, 3);
    println!("{}", a * b + a);
}`,
    options: [
      `0`,
      `6`,
      `8`,
      `-8`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۲ و b = ۳؛ پس ۲×۳ + ۲ = ۸.",
  },
  {
    id: 261,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(15);
    println!("{}", opt.unwrap_or(22));
}`,
    options: [
      `14`,
      `15`,
      `13`,
      `17`,
    ],
    correct: 1,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۱۵) داریم همان ۱۵ چاپ می‌شود.",
  },
  {
    id: 262,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (8, 3);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `3 8`,
      `16`,
      `6`,
      `8 3`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۳ و ۸ است.",
  },
  {
    id: 263,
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
    let r = Rect { w: 6, h: 10 };
    println!("{}", r.area());
}`,
    options: [
      `61`,
      `0`,
      `32`,
      `60`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۶×۱۰ = ۶۰.",
  },
  {
    id: 264,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x += 3;
    x -= 5;
    println!("{}", x);
}`,
    options: [
      `6`,
      `0`,
      `-3`,
      `3`,
    ],
    correct: 3,
    explanation: "ترتیب اجرا: ۵ + ۳ = ۸ و سپس منها ی ۵ می‌شود ۳.",
  },
  {
    id: 265,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rustacean";
    println!("{}", &s[2..8]);
}`,
    options: [
      `rustacean`,
      `stacea`,
      `stacean`,
      `tacean`,
    ],
    correct: 1,
    explanation: "برش [۲..۸] از ایندکس ۲ شروع و قبل از ۸ تمام می‌شود؛ نتیجه «stacea» است.",
  },
  {
    id: 266,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let p: u32 = (1..=5).product();
    println!("{}", p);
}`,
    options: [
      `25`,
      `120`,
      `119`,
      `60`,
    ],
    correct: 1,
    explanation: "product عناصر بازه ۱ تا ۵ را ضرب می‌کند: ۱۲۰.",
  },
  {
    id: 267,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (9, 10);
    println!("{}", a * b + a);
}`,
    options: [
      `97`,
      `99`,
      `-99`,
      `100`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۹ و b = ۱۰؛ پس ۹×۱۰ + ۹ = ۹۹.",
  },
  {
    id: 268,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 7;
    x += 7;
    x *= 4;
    println!("{}", x);
}`,
    options: [
      `112`,
      `14`,
      `56`,
      `54`,
    ],
    correct: 2,
    explanation: "x اول ۱۴ و بعد ضربدر ۴ می‌شود ۵۶.",
  },
  {
    id: 269,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 6, B = 9, C = 20 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `11`,
      `9`,
      `18`,
      `0`,
    ],
    correct: 1,
    explanation: "با تعیین صریح مقادیر، B برابر ۹ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 270,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(20));
}`,
    options: [
      `255`,
      `270`,
      `20`,
      `14`,
    ],
    correct: 3,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۷۰ فقط ۱۴ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 271,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -18 % 8);
}`,
    options: [
      `2`,
      `-4`,
      `-2`,
      `-3`,
    ],
    correct: 2,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۱۸ % ۸ برابر -۲ است نه ۶.",
  },
  {
    id: 272,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 49;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `ODD`,
      `evenodd`,
      `49`,
      `odd`,
    ],
    correct: 3,
    explanation: "if در راست عبارت است؛ شرط برای x = ۴۹ برقرار نیست پس «odd» انتخاب می‌شود.",
  },
  {
    id: 273,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 1217 as u8);
}`,
    options: [
      `-193`,
      `193`,
      `255`,
      `192`,
    ],
    correct: 1,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۱۲۱۷ در قالب u8 به‌صورت ۱۲۱۷ % ۲۵۶ = ۱۹۳ ذخیره می‌شود.",
  },
  {
    id: 274,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(9));
}`,
    options: [
      `3`,
      `255`,
      `0`,
      `259`,
    ],
    correct: 1,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 275,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![22, 13, 98, 50];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[13, 22]`,
      `[13, 22, 50, 98]`,
      `[22, 13, 98, 50]`,
      `[50, 98, 13, 22]`,
    ],
    correct: 1,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [13, 22, 50, 98] می‌شود.",
  },
  {
    id: 276,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (2, 7);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `14`,
      `4`,
      `7 2`,
      `2 7`,
    ],
    correct: 2,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۷ و ۲ است.",
  },
  {
    id: 277,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![47, 19, 36, 18, 26];
    println!("{}", v[1]);
}`,
    options: [
      `-19`,
      `17`,
      `19`,
      `38`,
    ],
    correct: 2,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۱۹ است.",
  },
  {
    id: 278,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 9;
    x *= 3;
    x += 2;
    println!("{}", x);
}`,
    options: [
      `31`,
      `29`,
      `28`,
      `14`,
    ],
    correct: 1,
    explanation: "x اول ۲۷ و بعد با جمع ۲ می‌شود ۲۹.",
  },
  {
    id: 279,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![49, 78, 32, 11];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[11, 32, 78, 49]`,
      `[49, 78, 32, 11]`,
      `[11, 32, 49, 78]`,
      `[11, 32]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [11, 32, 49, 78] می‌شود.",
  },
  {
    id: 280,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 38);
}`,
    options: [
      `38`,
      `830`,
      ` 38`,
      `038`,
    ],
    correct: 3,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 038 است.",
  },
  {
    id: 281,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("key", 19);
    m.insert("c", 53);
    println!("{}", *m.get("key").unwrap());
}`,
    options: [
      `17`,
      `-19`,
      `19`,
      `21`,
    ],
    correct: 2,
    explanation: "get برای کلید «key» Some(&۱۹) می‌دهد و با unwrap و * مقدار ۱۹ چاپ می‌شود.",
  },
  {
    id: 282,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -11 / 5);
}`,
    options: [
      `-4`,
      `-1`,
      `-2`,
      `-16`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۱۱ بر ۵ می‌شود -۲ نه گرد به پایین.",
  },
  {
    id: 283,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 3);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `other`,
      `x = 5`,
      `y = 3`,
      `x = 5 y = 3`,
    ],
    correct: 2,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۳ را می‌گیرد و «y = ۳» چاپ می‌شود.",
  },
  {
    id: 284,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (10, 8));
}`,
    options: [
      `10 8`,
      `(10, 8)`,
      `(10,8)`,
      `(8, 10)`,
    ],
    correct: 1,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (10, 8) است نه حالت بدون فاصله.",
  },
  {
    id: 285,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (10, 0);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 10 y = 11`,
      `y = 11`,
      `x = 10`,
      `other`,
    ],
    correct: 2,
    explanation: "بازوی (0, y) چون مختص اول صفر نیست رد و الگوی (x, 0) با x = ۱۰ اجرا می‌شود.",
  },
  {
    id: 286,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "x", "x", "y", "z", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `3`,
      `-3`,
      `1`,
      `4`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 287,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["y", "x", "y", "x", "x", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `3`,
      `1`,
      `0`,
      `-3`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 288,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 9;
    x += 3;
    x -= 5;
    println!("{}", x);
}`,
    options: [
      `7`,
      `5`,
      `-7`,
      `6`,
    ],
    correct: 0,
    explanation: "ترتیب اجرا: ۹ + ۳ = ۱۲ و سپس منها ی ۵ می‌شود ۷.",
  },
  {
    id: 289,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "owner";
    println!("{}", s.chars().nth(3).unwrap());
}`,
    options: [
      `e`,
      `Some(e)`,
      `o`,
      `r`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۳ رشته «owner» کاراکتر «e» است.",
  },
  {
    id: 290,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "fn main".len());
}`,
    options: [
      `7`,
      `6`,
      `0`,
      `9`,
    ],
    correct: 0,
    explanation: "len طول رشته برحسب بایت است؛ جمله با فاصله‌ها ۷ بایت می‌شود.",
  },
  {
    id: 291,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..15 {
        if i % 2 == 0 {
            continue;
        }
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `49`,
      `24`,
      `50`,
      `98`,
    ],
    correct: 0,
    explanation: "continue اعداد زوج را رد می‌کند؛ پس فقط فردهای کمتر از ۱۵ جمع می‌شوند و حاصل ۴۹ است.",
  },
  {
    id: 292,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(28).unwrap());
}`,
    options: [
      `28`,
      `14`,
      `0`,
      `30`,
    ],
    correct: 0,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲۸ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 293,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 7, B = 11, C = 17 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `9`,
      `22`,
      `11`,
      `2`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۱ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 294,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 27 % 4);
}`,
    options: [
      `5`,
      `3`,
      `4`,
      `1`,
    ],
    correct: 1,
    explanation: "باقیمانده تقسیم ۲۷ بر ۴ برابر ۳ است.",
  },
  {
    id: 295,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 11;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `high`,
      `HIGH`,
      `mid`,
      `low`,
    ],
    correct: 0,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۱۱ در بازه «high» قرار می‌گیرد.",
  },
  {
    id: 296,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 9 <= 4);
}`,
    options: [
      `0`,
      `false`,
      `true`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "مقایسه ۹ <= ۴ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 297,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 12;
    let x = N * 2;
    println!("{}", x);
}`,
    options: [
      `0`,
      `25`,
      `14`,
      `24`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۱۲ است و در ضرب ۲ حاصل ۲۴ چاپ می‌شود.",
  },
  {
    id: 298,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 257 as u8);
}`,
    options: [
      `-1`,
      `257`,
      `1`,
      `0`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۲۵۷ در قالب u8 به‌صورت ۲۵۷ % ۲۵۶ = ۱ ذخیره می‌شود.",
  },
  {
    id: 299,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (15, 3));
}`,
    options: [
      `(15, 3)`,
      `(3, 15)`,
      `15 3`,
      `(15,3)`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (15, 3) است نه حالت بدون فاصله.",
  },
  {
    id: 300,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (1..=15).sum();
    println!("{}", s);
}`,
    options: [
      `121`,
      `122`,
      `120`,
      `60`,
    ],
    correct: 2,
    explanation: "جمع بازه ۱ تا ۱۵ (شامل دو سر) برابر ۱۲۰ است.",
  },
];
