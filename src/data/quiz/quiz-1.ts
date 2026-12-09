import type { QuizQuestion } from "@/data/types";

/** بخش ۱ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch1: QuizQuestion[] = [
  {
    id: 1,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 8;
    let f = |x| x + n;
    println!("{}", f(5));
}`,
    options: [
      `8`,
      `13`,
      `40`,
      `-13`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۸ را از محیط می‌گیرد؛ برای ورودی ۵ خروجی ۱۳ می‌شود.",
  },
  {
    id: 2,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..18).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[1, 4, 7, 10, 13, 16]`,
      `[3, 6, 9, 12, 15]`,
      `[0, 3, 6, 9, 12, 15]`,
      `[0, 3, 6, 9, 12, 15, 18]`,
    ],
    correct: 2,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۱۸ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9, 12, 15] است.",
  },
  {
    id: 3,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -23 % 3);
}`,
    options: [
      `-3`,
      `-2`,
      `0`,
      `1`,
    ],
    correct: 1,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۳ % ۳ برابر -۲ است نه ۱.",
  },
  {
    id: 4,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 6;
        if c > 29 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `32`,
      `24`,
      `0`,
      `30`,
    ],
    correct: 3,
    explanation: "حلقه با گام ۶ جلو می‌رود و اولین مقدار بیشتر از ۲۹ یعنی ۳۰ با break برگردانده می‌شود.",
  },
  {
    id: 5,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('a' as u8 + 1) as char);
}`,
    options: [
      `c`,
      `B`,
      `a`,
      `b`,
    ],
    correct: 3,
    explanation: "کد کاراکتر «a» برابر ۱مین حرف است؛ با افزودن ۱ واحد و تبدیل به char کاراکتر «b» چاپ می‌شود.",
  },
  {
    id: 6,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("c", 1);
    m.insert("b", 1);
    m.insert("b", 1);
    println!("{}", m.len());
}`,
    options: [
      `6`,
      `3`,
      `0`,
      `4`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 7,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 16 == 20);
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `0`,
      `true`,
    ],
    correct: 0,
    explanation: "مقایسه ۱۶ == ۲۰ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 8,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 19 < 16);
}`,
    options: [
      `false`,
      `0`,
      `خطای کامپایل می‌شود`,
      `true`,
    ],
    correct: 0,
    explanation: "مقایسه ۱۹ < ۱۶ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 9,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "  rust  ";
    println!("[{}]", s.trim());
}`,
    options: [
      `[rust ]`,
      `[  rust  ]`,
      `[rust]`,
      `[ rust]`,
    ],
    correct: 2,
    explanation: "trim فاصله‌های ابتدا و انتها را کامل حذف می‌کند؛ برای دیدن دقیق نتیجه داخل کروشه چاپ شده: [rust].",
  },
  {
    id: 10,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..10).skip(3).take(5).collect();
    println!("{:?}", v);
}`,
    options: [
      `[3, 4, 5, 6, 7]`,
      `[3, 4, 5, 6, 7, 8]`,
      `[4, 5, 6, 7, 8]`,
      `[7, 6, 5, 4, 3]`,
    ],
    correct: 0,
    explanation: "skip ۳ عنصر اول را می‌پرد و take ۵ عنصر بعدی را برمی‌دارد: [3, 4, 5, 6, 7].",
  },
  {
    id: 11,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 606 as u8);
}`,
    options: [
      `47`,
      `96`,
      `94`,
      `255`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۶۰۶ در قالب u8 به‌صورت ۶۰۶ % ۲۵۶ = ۹۴ ذخیره می‌شود.",
  },
  {
    id: 12,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "keyboard";
    let r: String = s.chars().rev().collect();
    println!("{}", r);
}`,
    options: [
      `draobyek`,
      `KEYBOARD`,
      `keyboard`,
      `raobyek`,
    ],
    correct: 0,
    explanation: "chars حروف را یکی‌یکی می‌دهد و rev ترتیب را برعکس می‌کند؛ نتیجه collect «draobyek» است.",
  },
  {
    id: 13,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![10, 3, 12, 18];
    println!("{}", v.contains(&12));
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `1`,
      `false`,
      `true`,
    ],
    correct: 3,
    explanation: "عدد ۱۲ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 14,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (12, 4);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 12 y = 4`,
      `x = 12`,
      `other`,
      `y = 4`,
    ],
    correct: 2,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 15,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 6.pow(3));
}`,
    options: [
      `218`,
      `0`,
      `216`,
      `215`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۶ به توان ۳ برابر ۲۱۶ است.",
  },
  {
    id: 16,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 59);
}`,
    options: [
      ` 59`,
      `950`,
      `59`,
      `059`,
    ],
    correct: 3,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 059 است.",
  },
  {
    id: 17,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 30;
    let msg = if x > 10 { "big" } else { "small" };
    println!("{}", msg);
}`,
    options: [
      `bigsmall`,
      `big`,
      `30`,
      `small`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۳۰ برقرار پس «big» انتخاب می‌شود.",
  },
  {
    id: 18,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `2`,
      `1`,
      `0`,
      `3`,
    ],
    correct: 3,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 19,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    let opt = Some(2);
    if let Some(x) = opt {
        println!("{}", x * 3);
    } else {
        println!("none");
    }
}`,
    options: [
      `6`,
      `none`,
      `Some(6)`,
      `6 `,
    ],
    correct: 0,
    explanation: "الگوی if let مقدار ۲ را باز می‌کند و حاصل ضرب در ۳ یعنی ۶ چاپ می‌شود.",
  },
  {
    id: 20,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>7}|", 7);
}`,
    options: [
      `      7|`,
      `       7|`,
      `7      |`,
      `7|`,
    ],
    correct: 0,
    explanation: "راست‌چین در پهنای ۷ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 21,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);
    v.push(40);
    v.pop();
    v.pop();
    println!("{}", v.len());
}`,
    options: [
      `1`,
      `2`,
      `0`,
      `3`,
    ],
    correct: 1,
    explanation: "pop از انتها حذف می‌کند؛ با ۴ عنصر و ۲ بار pop طول وکتور ۲ می‌شود.",
  },
  {
    id: 22,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 49);
    m.insert("c", 91);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `49`,
      `48`,
      `24`,
      `-49`,
    ],
    correct: 0,
    explanation: "get برای کلید «b» Some(&۴۹) می‌دهد و با unwrap و * مقدار ۴۹ چاپ می‌شود.",
  },
  {
    id: 23,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);
    v.push(40);
    v.pop();
    println!("{}", v.len());
}`,
    options: [
      `4`,
      `3`,
      `-3`,
      `5`,
    ],
    correct: 1,
    explanation: "pop از انتها حذف می‌کند؛ با ۴ عنصر و ۱ بار pop طول وکتور ۳ می‌شود.",
  },
  {
    id: 24,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 12);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 9`,
      `y = 12`,
      `other`,
      `x = 9 y = 12`,
    ],
    correct: 1,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۱۲ را می‌گیرد و «y = ۱۲» چاپ می‌شود.",
  },
  {
    id: 25,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", [0u8; 10].len());
}`,
    options: [
      `0`,
      `12`,
      `10`,
      `20`,
    ],
    correct: 2,
    explanation: "آرایه [0u8; n] دقیقاً ۱۰ عنصر دارد و len همین را می‌دهد.",
  },
  {
    id: 26,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 128);
}`,
    options: [
      `128 `,
      `28`,
      `128`,
      `821`,
    ],
    correct: 2,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 128 است.",
  },
  {
    id: 27,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5.pow(3));
}`,
    options: [
      `62`,
      `0`,
      `125`,
      `127`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۵ به توان ۳ برابر ۱۲۵ است.",
  },
  {
    id: 28,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (3 + 3) * 6);
}`,
    options: [
      `18`,
      `12`,
      `37`,
      `36`,
    ],
    correct: 3,
    explanation: "پرانتز اول اجرا می‌شود: ۶ ضربدر ۶ برابر ۳۶ است.",
  },
  {
    id: 29,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (2, 5);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `10`,
      `2 5`,
      `4`,
      `5 2`,
    ],
    correct: 3,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۵ و ۲ است.",
  },
  {
    id: 30,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 84049;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `12`,
      `27`,
      `25`,
      `26`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۸۴۰۴۹ برابر ۲۵ است.",
  },
  {
    id: 31,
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
    let p = Point::new(15, 3);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `151`,
      `153`,
      `0`,
      `306`,
    ],
    correct: 1,
    explanation: "p.x = ۱۵ و p.y = ۳؛ ترکیب خواسته‌شده ۱۵۳ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 32,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 9622;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `18`,
      `17`,
      `19`,
      `0`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۹۶۲۲ برابر ۱۹ است.",
  },
  {
    id: 33,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![10, 36, 4, 4, 9];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `None`,
      `36`,
      `Some(37)`,
      `Some(36)`,
    ],
    correct: 3,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۳۶) است.",
  },
  {
    id: 34,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "one,two,three,four".split(',').count());
}`,
    options: [
      `6`,
      `5`,
      `2`,
      `4`,
    ],
    correct: 3,
    explanation: "split حتی بخش خالی بین جداکننده‌های کنار هم را هم یک قطعه می‌شمارد؛ تعداد قطعه‌ها ۴ است.",
  },
  {
    id: 35,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 23 / 4);
}`,
    options: [
      `4`,
      `5`,
      `0`,
      `-5`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۲۳ تقسیم بر ۴ می‌شود ۵ باقیمانده ۳.",
  },
  {
    id: 36,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![31, 40, 33, 39, 18];
    println!("{}", v[1]);
}`,
    options: [
      `40`,
      `31`,
      `80`,
      `-40`,
    ],
    correct: 0,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۴۰ است.",
  },
  {
    id: 37,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(23).unwrap());
}`,
    options: [
      `24`,
      `23`,
      `0`,
      `11`,
    ],
    correct: 1,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲۳ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 38,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "hello world";
    println!("{}", &s[1..3]);
}`,
    options: [
      `ell`,
      `el`,
      `hello world`,
      `ll`,
    ],
    correct: 1,
    explanation: "برش [۱..۳] از ایندکس ۱ شروع و قبل از ۳ تمام می‌شود؛ نتیجه «el» است.",
  },
  {
    id: 39,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 12;
    let f = |x| x + n;
    println!("{}", f(4));
}`,
    options: [
      `16`,
      `8`,
      `-16`,
      `15`,
    ],
    correct: 0,
    explanation: "کلوژر مقدار n = ۱۲ را از محیط می‌گیرد؛ برای ورودی ۴ خروجی ۱۶ می‌شود.",
  },
  {
    id: 40,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 92);
}`,
    options: [
      ` 92`,
      `092`,
      `92`,
      `290`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 092 است.",
  },
  {
    id: 41,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", [2i32; 2]);
}`,
    options: [
      `[2, 2, 2]`,
      `[2, 2]`,
      `2`,
      `[2]`,
    ],
    correct: 1,
    explanation: "آرایه تکراری n عنصر یکسان می‌سازد و Debug آن با کاما و فاصله چاپ می‌شود: [2, 2].",
  },
  {
    id: 42,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (6, 7);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `7 6`,
      `12`,
      `6 7`,
      `14`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۷ و ۶ است.",
  },
  {
    id: 43,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 10405;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `8`,
      `-10`,
      `5`,
      `10`,
    ],
    correct: 3,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۱۰۴۰۵ برابر ۱۰ است.",
  },
  {
    id: 44,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "x", "y", "x", "y", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `5`,
      `0`,
      `3`,
      `1`,
    ],
    correct: 2,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 45,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 28, 23);
    println!("{}", msg);
}`,
    options: [
      `32-82`,
      `51`,
      `28-23`,
      `23-28`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۲۸ و دوم برای ۲۳ است؛ با خط تیره بین‌شان «28-23» ساخته می‌شود.",
  },
  {
    id: 46,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("d", 1);
    m.insert("c", 1);
    m.insert("b", 1);
    println!("{}", m.len());
}`,
    options: [
      `5`,
      `4`,
      `-3`,
      `3`,
    ],
    correct: 3,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 47,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", '3' as u32);
}`,
    options: [
      `-51`,
      `51`,
      `25`,
      `53`,
    ],
    correct: 1,
    explanation: "کد یونیکد کاراکتر «3» برابر ۵۱ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 48,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 2 == 5);
}`,
    options: [
      `true`,
      `false`,
      `0`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "مقایسه ۲ == ۵ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 49,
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
    let p = Point::new(4, 14);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `54`,
      `27`,
      `0`,
      `53`,
    ],
    correct: 0,
    explanation: "p.x = ۴ و p.y = ۱۴؛ ترکیب خواسته‌شده ۵۴ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 50,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>5}|", 8);
}`,
    options: [
      `8|`,
      `     8|`,
      `8    |`,
      `    8|`,
    ],
    correct: 3,
    explanation: "راست‌چین در پهنای ۵ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 51,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 7;
        b * 8
    };
    println!("{}", a);
}`,
    options: [
      `56`,
      `55`,
      `15`,
      `28`,
    ],
    correct: 0,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۸ یعنی ۵۶ به a اختصاص می‌یابد.",
  },
  {
    id: 52,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 1 != 11);
}`,
    options: [
      `false`,
      `true`,
      `1`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "مقایسه ۱ != ۱۱ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 53,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 3;
        if c > 37 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `41`,
      `-39`,
      `39`,
      `37`,
    ],
    correct: 2,
    explanation: "حلقه با گام ۳ جلو می‌رود و اولین مقدار بیشتر از ۳۷ یعنی ۳۹ با break برگردانده می‌شود.",
  },
  {
    id: 54,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5.pow(5));
}`,
    options: [
      `3125`,
      `25`,
      `3124`,
      `3126`,
    ],
    correct: 0,
    explanation: "متد pow توان می‌گیرد: ۵ به توان ۵ برابر ۳۱۲۵ است.",
  },
  {
    id: 55,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(50);
    v.push(20);
    v.push(40);
    println!("{:?}", v);
}`,
    options: [
      `(50, 20, 40)`,
      `[50, 20]`,
      `[50, 20, 40]`,
      `[40, 20, 50]`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [50, 20, 40].",
  },
  {
    id: 56,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x += 2;
    x *= 4;
    println!("{}", x);
}`,
    options: [
      `14`,
      `28`,
      `13`,
      `7`,
    ],
    correct: 1,
    explanation: "x اول ۷ و بعد ضربدر ۴ می‌شود ۲۸.",
  },
  {
    id: 57,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 2;
        if c > 21 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `22`,
      `20`,
      `24`,
      `23`,
    ],
    correct: 0,
    explanation: "حلقه با گام ۲ جلو می‌رود و اولین مقدار بیشتر از ۲۱ یعنی ۲۲ با break برگردانده می‌شود.",
  },
  {
    id: 58,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![26, 26, 11, 12, 23, 28];
    println!("{}", v.contains(&55));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `true`,
      `0`,
    ],
    correct: 0,
    explanation: "عدد ۵۵ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 59,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (3, 7));
}`,
    options: [
      `3 7`,
      `(7, 3)`,
      `(3, 7)`,
      `(3,7)`,
    ],
    correct: 2,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (3, 7) است نه حالت بدون فاصله.",
  },
  {
    id: 60,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 8, B = 12, C = 18 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `12`,
      `11`,
      `13`,
      `24`,
    ],
    correct: 0,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۲ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 61,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 5, B = 6, C = 18 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `1`,
      `5`,
      `6`,
      `-6`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۶ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 62,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..13).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 3, 6, 9, 12]`,
      `[0, 3, 6, 9, 12, 13]`,
      `[1, 4, 7, 10, 13]`,
      `[3, 6, 9, 12]`,
    ],
    correct: 0,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۱۳ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9, 12] است.",
  },
  {
    id: 63,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 400 as u8);
}`,
    options: [
      `0`,
      `400`,
      `144`,
      `255`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۴۰۰ در قالب u8 به‌صورت ۴۰۰ % ۲۵۶ = ۱۴۴ ذخیره می‌شود.",
  },
  {
    id: 64,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 36;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `odd`,
      `36`,
      `evenodd`,
      `even`,
    ],
    correct: 3,
    explanation: "if در راست عبارت است؛ شرط برای x = ۳۶ برقرار پس «even» انتخاب می‌شود.",
  },
  {
    id: 65,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![77, 58, 64];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `64`,
      `128`,
      `66`,
      `77`,
    ],
    correct: 0,
    explanation: "pop آخرین عنصر یعنی ۶۴ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 66,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..9 {
        if i % 2 == 0 {
            continue;
        }
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `18`,
      `36`,
      `17`,
      `16`,
    ],
    correct: 3,
    explanation: "continue اعداد زوج را رد می‌کند؛ پس فقط فردهای کمتر از ۹ جمع می‌شوند و حاصل ۱۶ است.",
  },
  {
    id: 67,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('w' as u8 + 3) as char);
}`,
    options: [
      `z`,
      `Z`,
      `{`,
      `y`,
    ],
    correct: 0,
    explanation: "کد کاراکتر «w» برابر ۲۳مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «z» چاپ می‌شود.",
  },
  {
    id: 68,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (13, 1));
}`,
    options: [
      `(13,1)`,
      `(13, 1)`,
      `13 1`,
      `(1, 13)`,
    ],
    correct: 1,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (13, 1) است نه حالت بدون فاصله.",
  },
  {
    id: 69,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", 250u8.checked_add(38));
}`,
    options: [
      `0`,
      `Some(288)`,
      `Some(255)`,
      `None`,
    ],
    correct: 3,
    explanation: "checked_add در سرریز به‌جای مقدار، None برمی‌گرداند و خروجی Debug آن None است.",
  },
  {
    id: 70,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 3;
    {
        let x = x + 6;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `outer 3
inner 9`,
      `inner 3
outer 3`,
      `inner 9
outer 3`,
      `inner 9
outer 9`,
    ],
    correct: 2,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۹ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۳ باقی می‌ماند.",
  },
  {
    id: 71,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (4..=15).sum();
    println!("{}", s);
}`,
    options: [
      `112`,
      `57`,
      `114`,
      `115`,
    ],
    correct: 2,
    explanation: "جمع بازه ۴ تا ۱۵ (شامل دو سر) برابر ۱۱۴ است.",
  },
  {
    id: 72,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![47, 7, 28];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `47`,
      `Some(48)`,
      `Some(47)`,
      `None`,
    ],
    correct: 2,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۷) است.",
  },
  {
    id: 73,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 9;
    let x = N * 5;
    println!("{}", x);
}`,
    options: [
      `45`,
      `14`,
      `47`,
      `44`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۹ است و در ضرب ۵ حاصل ۴۵ چاپ می‌شود.",
  },
  {
    id: 74,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![20, 11, 14];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `45`,
      `44`,
      `0`,
      `43`,
    ],
    correct: 0,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۲۰ + ۱۱ + ۱۴ = ۴۵.",
  },
  {
    id: 75,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 1119 as u8);
}`,
    options: [
      `97`,
      `47`,
      `95`,
      `94`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۱۱۱۹ در قالب u8 به‌صورت ۱۱۱۹ % ۲۵۶ = ۹۵ ذخیره می‌شود.",
  },
  {
    id: 76,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (11, 6);
    println!("{}", a * b + a);
}`,
    options: [
      `79`,
      `66`,
      `77`,
      `154`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۱۱ و b = ۶؛ پس ۱۱×۶ + ۱۱ = ۷۷.",
  },
  {
    id: 77,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(5).map(|x| x * 2);
    println!("{}", r.unwrap());
}`,
    options: [
      `10`,
      `7`,
      `0`,
      `12`,
    ],
    correct: 0,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۵ ضربدر ۲ برابر ۱۰ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 78,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![95, 30, 53];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `-53`,
      `0`,
      `53`,
      `30`,
    ],
    correct: 2,
    explanation: "pop آخرین عنصر یعنی ۵۳ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 79,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(12).unwrap());
}`,
    options: [
      `24`,
      `10`,
      `11`,
      `12`,
    ],
    correct: 3,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۱۲ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 80,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 49);
}`,
    options: [
      `049`,
      `940`,
      ` 49`,
      `49`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 049 است.",
  },
  {
    id: 81,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4 >= 11);
}`,
    options: [
      `true`,
      `خطای کامپایل می‌شود`,
      `0`,
      `false`,
    ],
    correct: 3,
    explanation: "مقایسه ۴ >= ۱۱ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 82,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 31);
    m.insert("other", 57);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `33`,
      `31`,
      `15`,
      `32`,
    ],
    correct: 1,
    explanation: "get برای کلید «a» Some(&۳۱) می‌دهد و با unwrap و * مقدار ۳۱ چاپ می‌شود.",
  },
  {
    id: 83,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![30, 28, 9, 2, 25, 18];
    println!("{}", v.contains(&25));
}`,
    options: [
      `true`,
      `1`,
      `false`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 0,
    explanation: "عدد ۲۵ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 84,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 4;
    {
        let x = x + 8;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 4
outer 4`,
      `inner 12
outer 4`,
      `inner 12
outer 12`,
      `outer 4
inner 12`,
    ],
    correct: 1,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۲ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۴ باقی می‌ماند.",
  },
  {
    id: 85,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 2;
    x += 4;
    x -= 1;
    println!("{}", x);
}`,
    options: [
      `-5`,
      `0`,
      `5`,
      `6`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۲ + ۴ = ۶ و سپس منها ی ۱ می‌شود ۵.",
  },
  {
    id: 86,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![12, 18, 18, 17, 8];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `71`,
      `75`,
      `73`,
      `0`,
    ],
    correct: 2,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۲ + ۱۸ + ۱۸ + ۱۷ + ۸ = ۷۳.",
  },
  {
    id: 87,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "iterator";
    println!("{}", &s[1..]);
}`,
    options: [
      `iterator`,
      `i`,
      `e`,
      `terator`,
    ],
    correct: 3,
    explanation: "بازه باز «..» از ۱ تا انتها یعنی «terator» را می‌دهد.",
  },
  {
    id: 88,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (3, 8);
    println!("{}", r);
}`,
    options: [
      `22`,
      `11`,
      `24`,
      `5`,
    ],
    correct: 1,
    explanation: "کلوژر بلافاصله با ورودی‌های ۳ و ۸ فراخوانی شده و ۱۱ می‌دهد.",
  },
  {
    id: 89,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(80);
    v.push(70);
    v.push(20);
    println!("{:?}", v);
}`,
    options: [
      `[20, 70, 80]`,
      `(80, 70, 20)`,
      `[80, 70]`,
      `[80, 70, 20]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [80, 70, 20].",
  },
  {
    id: 90,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![10, 44, 40, 35, 50];
    println!("{}", v[1]);
}`,
    options: [
      `22`,
      `43`,
      `44`,
      `0`,
    ],
    correct: 2,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۴۴ است.",
  },
  {
    id: 91,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 3;
        b * 4
    };
    println!("{}", a);
}`,
    options: [
      `12`,
      `3`,
      `10`,
      `13`,
    ],
    correct: 0,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۴ یعنی ۱۲ به a اختصاص می‌یابد.",
  },
  {
    id: 92,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'r' as u32);
}`,
    options: [
      `97`,
      `48`,
      `114`,
      `112`,
    ],
    correct: 2,
    explanation: "کد یونیکد کاراکتر «r» برابر ۱۱۴ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 93,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(7).map(|x| x * 4);
    println!("{}", r.unwrap());
}`,
    options: [
      `7`,
      `30`,
      `28`,
      `27`,
    ],
    correct: 2,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۷ ضربدر ۴ برابر ۲۸ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 94,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(5);
    println!("{}", opt.unwrap_or(25));
}`,
    options: [
      `4`,
      `2`,
      `-5`,
      `5`,
    ],
    correct: 3,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۵) داریم همان ۵ چاپ می‌شود.",
  },
  {
    id: 95,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (5, 11);
    println!("{}", a * b + a);
}`,
    options: [
      `55`,
      `60`,
      `59`,
      `16`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۵ و b = ۱۱؛ پس ۵×۱۱ + ۵ = ۶۰.",
  },
  {
    id: 96,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![14, 26, 42];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[42, 26, 14]`,
      `]24 ,62 ,41[`,
      `[14, 26, 42]`,
      `[14, 26]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [14, 26, 42] می‌شود.",
  },
  {
    id: 97,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<4}|", 42);
}`,
    options: [
      `42|`,
      `42   |`,
      `42  |`,
      `  42|`,
    ],
    correct: 2,
    explanation: "چپ‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 98,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..20).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 3, 6, 9, 12, 15, 18]`,
      `[0, 3, 6, 9, 12, 15, 18, 20]`,
      `[3, 6, 9, 12, 15, 18]`,
      `[1, 4, 7, 10, 13, 16, 19]`,
    ],
    correct: 0,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۲۰ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9, 12, 15, 18] است.",
  },
  {
    id: 99,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 6;
    let f = |x| x + n;
    println!("{}", f(8));
}`,
    options: [
      `-14`,
      `28`,
      `8`,
      `14`,
    ],
    correct: 3,
    explanation: "کلوژر مقدار n = ۶ را از محیط می‌گیرد؛ برای ورودی ۸ خروجی ۱۴ می‌شود.",
  },
  {
    id: 100,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -13 % 7);
}`,
    options: [
      `-8`,
      `-6`,
      `6`,
      `-4`,
    ],
    correct: 1,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۱۳ % ۷ برابر -۶ است نه ۱.",
  },
];
