import type { QuizQuestion } from "@/data/types";

/** بخش ۴ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch4: QuizQuestion[] = [
  {
    id: 301,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 145);
}`,
    options: [
      `145 `,
      `145`,
      `45`,
      `541`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 145 است.",
  },
  {
    id: 302,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('c' as u8 + 1) as char);
}`,
    options: [
      `c`,
      `e`,
      `d`,
      `D`,
    ],
    correct: 2,
    explanation: "کد کاراکتر «c» برابر ۳مین حرف است؛ با افزودن ۱ واحد و تبدیل به char کاراکتر «d» چاپ می‌شود.",
  },
  {
    id: 303,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["z", "x", "z", "x", "z", "y", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["z"]);
}`,
    options: [
      `7`,
      `6`,
      `-4`,
      `4`,
    ],
    correct: 3,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «z» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 304,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (7, 8);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `7 8`,
      `16`,
      `8 7`,
      `14`,
    ],
    correct: 2,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۸ و ۷ است.",
  },
  {
    id: 305,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    let opt = Some(8);
    if let Some(x) = opt {
        println!("{}", x * 3);
    } else {
        println!("none");
    }
}`,
    options: [
      `42`,
      `Some(24)`,
      `none`,
      `24`,
    ],
    correct: 3,
    explanation: "الگوی if let مقدار ۸ را باز می‌کند و حاصل ضرب در ۳ یعنی ۲۴ چاپ می‌شود.",
  },
  {
    id: 306,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 18;
    let f = |x| x + n;
    println!("{}", f(5));
}`,
    options: [
      `25`,
      `24`,
      `23`,
      `18`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۱۸ را از محیط می‌گیرد؛ برای ورودی ۵ خروجی ۲۳ می‌شود.",
  },
  {
    id: 307,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![25, 2, 21, 21];
    println!("{}", v.contains(&21));
}`,
    options: [
      `1`,
      `خطای کامپایل می‌شود`,
      `false`,
      `true`,
    ],
    correct: 3,
    explanation: "عدد ۲۱ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 308,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 6;
    let x = N * 4;
    println!("{}", x);
}`,
    options: [
      `25`,
      `22`,
      `12`,
      `24`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۶ است و در ضرب ۴ حاصل ۲۴ چاپ می‌شود.",
  },
  {
    id: 309,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (5, 3);
    println!("{}", a * b + a);
}`,
    options: [
      `19`,
      `20`,
      `15`,
      `18`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۵ و b = ۳؛ پس ۵×۳ + ۵ = ۲۰.",
  },
  {
    id: 310,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (4..=14).sum();
    println!("{}", s);
}`,
    options: [
      `198`,
      `97`,
      `99`,
      `98`,
    ],
    correct: 2,
    explanation: "جمع بازه ۴ تا ۱۴ (شامل دو سر) برابر ۹۹ است.",
  },
  {
    id: 311,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(10).unwrap());
}`,
    options: [
      `10`,
      `0`,
      `8`,
      `5`,
    ],
    correct: 0,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۱۰ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 312,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..10).skip(4).take(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[6, 5, 4]`,
      `[4, 5, 6, 7]`,
      `[4, 5, 6]`,
      `[5, 6, 7]`,
    ],
    correct: 2,
    explanation: "skip ۴ عنصر اول را می‌پرد و take ۳ عنصر بعدی را برمی‌دارد: [4, 5, 6].",
  },
  {
    id: 313,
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
    let r = Rect { w: 14, h: 2 };
    println!("{}", r.area());
}`,
    options: [
      `42`,
      `56`,
      `26`,
      `28`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۴×۲ = ۲۸.",
  },
  {
    id: 314,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 6;
    x += 4;
    x -= 5;
    println!("{}", x);
}`,
    options: [
      `4`,
      `7`,
      `5`,
      `-5`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۶ + ۴ = ۱۰ و سپس منها ی ۵ می‌شود ۵.",
  },
  {
    id: 315,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![26, 78, 24];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `25`,
      `48`,
      `0`,
      `24`,
    ],
    correct: 3,
    explanation: "pop آخرین عنصر یعنی ۲۴ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 316,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -29 / 9);
}`,
    options: [
      `3`,
      `-1`,
      `-2`,
      `-3`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۲۹ بر ۹ می‌شود -۳ نه گرد به پایین.",
  },
  {
    id: 317,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 6;
        b * 5
    };
    println!("{}", a);
}`,
    options: [
      `60`,
      `28`,
      `0`,
      `30`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۵ یعنی ۳۰ به a اختصاص می‌یابد.",
  },
  {
    id: 318,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 2;
    x += 2;
    x -= 2;
    println!("{}", x);
}`,
    options: [
      `2`,
      `-2`,
      `3`,
      `0`,
    ],
    correct: 0,
    explanation: "ترتیب اجرا: ۲ + ۲ = ۴ و سپس منها ی ۲ می‌شود ۲.",
  },
  {
    id: 319,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[1..7]);
}`,
    options: [
      `nguage`,
      `anguag`,
      `anguage`,
      `language`,
    ],
    correct: 1,
    explanation: "برش [۱..۷] از ایندکس ۱ شروع و قبل از ۷ تمام می‌شود؛ نتیجه «anguag» است.",
  },
  {
    id: 320,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (8, 8);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 8 y = 8`,
      `x = 8`,
      `y = 8`,
      `other`,
    ],
    correct: 3,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 321,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (15, 14);
    println!("{}", a * b + a);
}`,
    options: [
      `225`,
      `227`,
      `29`,
      `210`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۱۵ و b = ۱۴؛ پس ۱۵×۱۴ + ۱۵ = ۲۲۵.",
  },
  {
    id: 322,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "hello world";
    println!("{}", &s[2..7]);
}`,
    options: [
      `llo w`,
      `llo wo`,
      `lo wo`,
      `hello world`,
    ],
    correct: 0,
    explanation: "برش [۲..۷] از ایندکس ۲ شروع و قبل از ۷ تمام می‌شود؛ نتیجه «llo w» است.",
  },
  {
    id: 323,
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
    let p = Point::new(15, 12);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `162`,
      `161`,
      `180`,
      `-162`,
    ],
    correct: 0,
    explanation: "p.x = ۱۵ و p.y = ۱۲؛ ترکیب خواسته‌شده ۱۶۲ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 324,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 8.pow(4));
}`,
    options: [
      `4096`,
      `65536`,
      `0`,
      `4097`,
    ],
    correct: 0,
    explanation: "متد pow توان می‌گیرد: ۸ به توان ۴ برابر ۴۰۹۶ است.",
  },
  {
    id: 325,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4.pow(3));
}`,
    options: [
      `32`,
      `66`,
      `65`,
      `64`,
    ],
    correct: 3,
    explanation: "متد pow توان می‌گیرد: ۴ به توان ۳ برابر ۶۴ است.",
  },
  {
    id: 326,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["y", "x", "x", "z", "z", "z", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["z"]);
}`,
    options: [
      `4`,
      `-4`,
      `0`,
      `8`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «z» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 327,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 15;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `HIGH`,
      `mid`,
      `low`,
      `high`,
    ],
    correct: 3,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۱۵ در بازه «high» قرار می‌گیرد.",
  },
  {
    id: 328,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<4}|", 999);
}`,
    options: [
      ` 999|`,
      `999|`,
      `999  |`,
      `999 |`,
    ],
    correct: 3,
    explanation: "چپ‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 329,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", [3i32; 4]);
}`,
    options: [
      `3`,
      `[3, 3, 3, 3, 3]`,
      `[3]`,
      `[3, 3, 3, 3]`,
    ],
    correct: 3,
    explanation: "آرایه تکراری n عنصر یکسان می‌سازد و Debug آن با کاما و فاصله چاپ می‌شود: [3, 3, 3, 3].",
  },
  {
    id: 330,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let p: u32 = (1..=4).product();
    println!("{}", p);
}`,
    options: [
      `24`,
      `48`,
      `23`,
      `16`,
    ],
    correct: 0,
    explanation: "product عناصر بازه ۱ تا ۴ را ضرب می‌کند: ۲۴.",
  },
  {
    id: 331,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..10 {
        if i % 2 == 0 {
            continue;
        }
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `50`,
      `45`,
      `23`,
      `25`,
    ],
    correct: 3,
    explanation: "continue اعداد زوج را رد می‌کند؛ پس فقط فردهای کمتر از ۱۰ جمع می‌شوند و حاصل ۲۵ است.",
  },
  {
    id: 332,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('e' as u8 + 3) as char);
}`,
    options: [
      `h`,
      `H`,
      `g`,
      `i`,
    ],
    correct: 0,
    explanation: "کد کاراکتر «e» برابر ۵مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «h» چاپ می‌شود.",
  },
  {
    id: 333,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>6}|", 42);
}`,
    options: [
      `    42|`,
      `42|`,
      `     42|`,
      `42    |`,
    ],
    correct: 0,
    explanation: "راست‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 334,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (15, 13));
}`,
    options: [
      `(13, 15)`,
      `15 13`,
      `(15, 13)`,
      `(15,13)`,
    ],
    correct: 2,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (15, 13) است نه حالت بدون فاصله.",
  },
  {
    id: 335,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 10 % 8);
}`,
    options: [
      `2`,
      `1`,
      `-2`,
      `0`,
    ],
    correct: 0,
    explanation: "باقیمانده تقسیم ۱۰ بر ۸ برابر ۲ است.",
  },
  {
    id: 336,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'y' as u32);
}`,
    options: [
      `48`,
      `-121`,
      `121`,
      `122`,
    ],
    correct: 2,
    explanation: "کد یونیکد کاراکتر «y» برابر ۱۲۱ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 337,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 7, B = 9, C = 16 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `1`,
      `9`,
      `0`,
      `-9`,
    ],
    correct: 1,
    explanation: "با تعیین صریح مقادیر، B برابر ۹ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 338,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (1, 9));
}`,
    options: [
      `(1, 9)`,
      `1 9`,
      `(1,9)`,
      `(9, 1)`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (1, 9) است نه حالت بدون فاصله.",
  },
  {
    id: 339,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 10;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `even`,
      `10`,
      `evenodd`,
      `odd`,
    ],
    correct: 0,
    explanation: "if در راست عبارت است؛ شرط برای x = ۱۰ برقرار پس «even» انتخاب می‌شود.",
  },
  {
    id: 340,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "y", "z", "z", "z", "z", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["z"]);
}`,
    options: [
      `4`,
      `3`,
      `-4`,
      `7`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «z» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 341,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![15, 13, 19];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `94`,
      `46`,
      `45`,
      `47`,
    ],
    correct: 3,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۵ + ۱۳ + ۱۹ = ۴۷.",
  },
  {
    id: 342,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![25, 17, 6, 4, 28, 7];
    println!("{}", v.contains(&87));
}`,
    options: [
      `true`,
      `خطای کامپایل می‌شود`,
      `0`,
      `false`,
    ],
    correct: 3,
    explanation: "عدد ۸۷ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 343,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (1, 2);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `2 1`,
      `4`,
      `1 2`,
      `2`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۲ و ۱ است.",
  },
  {
    id: 344,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4 + 2 * 2);
}`,
    options: [
      `8`,
      `9`,
      `12`,
      `10`,
    ],
    correct: 0,
    explanation: "اولویت ضرب بالاتر است: ۲×۲ = ۴ و بعد جمع با ۴ می‌شود ۸.",
  },
  {
    id: 345,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>4}|", 999);
}`,
    options: [
      `999|`,
      ` 999|`,
      `999 |`,
      `  999|`,
    ],
    correct: 1,
    explanation: "راست‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 346,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (7 + 4) * 3);
}`,
    options: [
      `31`,
      `66`,
      `-33`,
      `33`,
    ],
    correct: 3,
    explanation: "پرانتز اول اجرا می‌شود: ۱۱ ضربدر ۳ برابر ۳۳ است.",
  },
  {
    id: 347,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(20);
    v.push(50);
    v.push(10);
    println!("{:?}", v);
}`,
    options: [
      `[20, 50, 10]`,
      `[20, 50]`,
      `(20, 50, 10)`,
      `[10, 50, 20]`,
    ],
    correct: 0,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [20, 50, 10].",
  },
  {
    id: 348,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(16));
}`,
    options: [
      `17`,
      `16`,
      `14`,
      `8`,
    ],
    correct: 1,
    explanation: "روی None مقدار پیش‌فرض ۱۶ برگردانده می‌شود.",
  },
  {
    id: 349,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (5..=8).sum();
    println!("{}", s);
}`,
    options: [
      `0`,
      `27`,
      `-26`,
      `26`,
    ],
    correct: 3,
    explanation: "جمع بازه ۵ تا ۸ (شامل دو سر) برابر ۲۶ است.",
  },
  {
    id: 350,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 5;
    {
        let x = x + 8;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 5
outer 5`,
      `inner 13
outer 13`,
      `outer 5
inner 13`,
      `inner 13
outer 5`,
    ],
    correct: 3,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۳ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۵ باقی می‌ماند.",
  },
  {
    id: 351,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(40));
}`,
    options: [
      `34`,
      `290`,
      `255`,
      `0`,
    ],
    correct: 2,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 352,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 301 as u8);
}`,
    options: [
      `45`,
      `255`,
      `22`,
      `301`,
    ],
    correct: 0,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۰۱ در قالب u8 به‌صورت ۳۰۱ % ۲۵۶ = ۴۵ ذخیره می‌شود.",
  },
  {
    id: 353,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 3;
        if c > 38 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `38`,
      `39`,
      `40`,
      `-39`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۳ جلو می‌رود و اولین مقدار بیشتر از ۳۸ یعنی ۳۹ با break برگردانده می‌شود.",
  },
  {
    id: 354,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "y", "x", "x", "z", "y", "x"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `3`,
      `6`,
      `2`,
      `4`,
    ],
    correct: 3,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 355,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![29, 38, 19, 26];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(39)`,
      `None`,
      `38`,
      `Some(38)`,
    ],
    correct: 3,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۳۸) است.",
  },
  {
    id: 356,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "moon".replace("o", "a"));
}`,
    options: [
      `maan`,
      `aaaa`,
      `maon`,
      `moon`,
    ],
    correct: 0,
    explanation: "replace همه وقوع‌های «o» را عوض می‌کند نه فقط اولی؛ نتیجه «maan» است.",
  },
  {
    id: 357,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "ownership";
    println!("{}", &s[3..]);
}`,
    options: [
      `ership`,
      `r`,
      `own`,
      `ownership`,
    ],
    correct: 0,
    explanation: "بازه باز «..» از ۳ تا انتها یعنی «ership» را می‌دهد.",
  },
  {
    id: 358,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -8.abs());
}`,
    options: [
      `-9`,
      `-6`,
      `-4`,
      `-8`,
    ],
    correct: 3,
    explanation: "نقطه قبل از abs یعنی اول قدرمطلق ۸ محاسبه و بعد منها اعمال می‌شود؛ نتیجه -۸ است. برای مثبت‌شدن باید (-۸).abs() بنویسید.",
  },
  {
    id: 359,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn square(x: i32) -> i32 {
    x * x
}

fn main() {
    println!("{}", square(9));
}`,
    options: [
      `81`,
      `82`,
      `11`,
      `40`,
    ],
    correct: 0,
    explanation: "تابع «square» مقدار ۹ را می‌گیرد و بر اساس بدنه‌اش ۸۱ برمی‌گرداند.",
  },
  {
    id: 360,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 9, 13);
    println!("{}", msg);
}`,
    options: [
      `13-9`,
      `22`,
      `9-13`,
      `31-9`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۹ و دوم برای ۱۳ است؛ با خط تیره بین‌شان «9-13» ساخته می‌شود.",
  },
  {
    id: 361,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 28 % 8);
}`,
    options: [
      `4`,
      `-4`,
      `8`,
      `3`,
    ],
    correct: 0,
    explanation: "باقیمانده تقسیم ۲۸ بر ۸ برابر ۴ است.",
  },
  {
    id: 362,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 41);
    m.insert("y", 93);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `20`,
      `41`,
      `40`,
      `39`,
    ],
    correct: 1,
    explanation: "get برای کلید «x» Some(&۴۱) می‌دهد و با unwrap و * مقدار ۴۱ چاپ می‌شود.",
  },
  {
    id: 363,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('h' as u8 + 1) as char);
}`,
    options: [
      `j`,
      `h`,
      `I`,
      `i`,
    ],
    correct: 3,
    explanation: "کد کاراکتر «h» برابر ۸مین حرف است؛ با افزودن ۱ واحد و تبدیل به char کاراکتر «i» چاپ می‌شود.",
  },
  {
    id: 364,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (15, 1));
}`,
    options: [
      `15 1`,
      `(1, 15)`,
      `(15,1)`,
      `(15, 1)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (15, 1) است نه حالت بدون فاصله.",
  },
  {
    id: 365,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (2, 12);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `y = 12`,
      `x = 2`,
      `other`,
      `x = 2 y = 12`,
    ],
    correct: 2,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 366,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![13, 94, 10];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `20`,
      `10`,
      `5`,
      `12`,
    ],
    correct: 1,
    explanation: "pop آخرین عنصر یعنی ۱۰ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 367,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (3, 0);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `other`,
      `x = 3 y = 3`,
      `y = 3`,
      `x = 3`,
    ],
    correct: 3,
    explanation: "بازوی (0, y) چون مختص اول صفر نیست رد و الگوی (x, 0) با x = ۳ اجرا می‌شود.",
  },
  {
    id: 368,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 68 / 7);
}`,
    options: [
      `0`,
      `9`,
      `11`,
      `18`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۶۸ تقسیم بر ۷ می‌شود ۹ باقیمانده ۵.",
  },
  {
    id: 369,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 76803;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `0`,
      `24`,
      `26`,
      `-24`,
    ],
    correct: 1,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۷۶۸۰۳ برابر ۲۴ است.",
  },
  {
    id: 370,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (3, 7);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `3 7`,
      `7 3`,
      `14`,
      `6`,
    ],
    correct: 1,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۷ و ۳ است.",
  },
  {
    id: 371,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 7;
    x *= 5;
    x += 5;
    println!("{}", x);
}`,
    options: [
      `40`,
      `20`,
      `-40`,
      `35`,
    ],
    correct: 0,
    explanation: "x اول ۳۵ و بعد با جمع ۵ می‌شود ۴۰.",
  },
  {
    id: 372,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 13);
    m.insert("y", 64);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `13`,
      `0`,
      `12`,
      `14`,
    ],
    correct: 0,
    explanation: "get برای کلید «b» Some(&۱۳) می‌دهد و با unwrap و * مقدار ۱۳ چاپ می‌شود.",
  },
  {
    id: 373,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![96, 1, 28, 58];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[96, 1, 28, 58]`,
      `[1, 28]`,
      `[58, 28, 1, 96]`,
      `[1, 28, 58, 96]`,
    ],
    correct: 3,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [1, 28, 58, 96] می‌شود.",
  },
  {
    id: 374,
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
    let r = Rect { w: 4, h: 8 };
    println!("{}", r.area());
}`,
    options: [
      `31`,
      `32`,
      `12`,
      `30`,
    ],
    correct: 1,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۴×۸ = ۳۲.",
  },
  {
    id: 375,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![3, 7, 43];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(44)`,
      `None`,
      `Some(43)`,
      `43`,
    ],
    correct: 2,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۳) است.",
  },
  {
    id: 376,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 4;
        if c > 22 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `0`,
      `25`,
      `24`,
      `48`,
    ],
    correct: 2,
    explanation: "حلقه با گام ۴ جلو می‌رود و اولین مقدار بیشتر از ۲۲ یعنی ۲۴ با break برگردانده می‌شود.",
  },
  {
    id: 377,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 43);
    m.insert("other", 89);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `42`,
      `86`,
      `43`,
      `41`,
    ],
    correct: 2,
    explanation: "get برای کلید «a» Some(&۴۳) می‌دهد و با unwrap و * مقدار ۴۳ چاپ می‌شود.",
  },
  {
    id: 378,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(23));
}`,
    options: [
      `273`,
      `23`,
      `255`,
      `17`,
    ],
    correct: 3,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۷۳ فقط ۱۷ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 379,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("ok");
    s.push_str("zw");
    println!("{}", s);
}`,
    options: [
      `zwok`,
      `okzw`,
      `ok`,
      `ok zw`,
    ],
    correct: 1,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «okzw» است.",
  },
  {
    id: 380,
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
    let r = Rect { w: 13, h: 10 };
    println!("{}", r.area());
}`,
    options: [
      `-130`,
      `65`,
      `130`,
      `46`,
    ],
    correct: 2,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۳×۱۰ = ۱۳۰.",
  },
  {
    id: 381,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x += 4;
    x -= 2;
    println!("{}", x);
}`,
    options: [
      `7`,
      `14`,
      `8`,
      `5`,
    ],
    correct: 0,
    explanation: "ترتیب اجرا: ۵ + ۴ = ۹ و سپس منها ی ۲ می‌شود ۷.",
  },
  {
    id: 382,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (3 + 5) * 3);
}`,
    options: [
      `14`,
      `26`,
      `24`,
      `25`,
    ],
    correct: 2,
    explanation: "پرانتز اول اجرا می‌شود: ۸ ضربدر ۳ برابر ۲۴ است.",
  },
  {
    id: 383,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(60);
    v.push(60);
    v.push(70);
    println!("{:?}", v);
}`,
    options: [
      `(60, 60, 70)`,
      `[60, 60]`,
      `[70, 60, 60]`,
      `[60, 60, 70]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [60, 60, 70].",
  },
  {
    id: 384,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("c", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `4`,
      `-3`,
      `6`,
      `3`,
    ],
    correct: 3,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 385,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 8 > 10);
}`,
    options: [
      `true`,
      `خطای کامپایل می‌شود`,
      `0`,
      `false`,
    ],
    correct: 3,
    explanation: "مقایسه ۸ > ۱۰ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 386,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 83);
}`,
    options: [
      `380`,
      `83`,
      ` 83`,
      `083`,
    ],
    correct: 3,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 083 است.",
  },
  {
    id: 387,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 8;
        b * 8
    };
    println!("{}", a);
}`,
    options: [
      `63`,
      `65`,
      `64`,
      `32`,
    ],
    correct: 2,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۸ یعنی ۶۴ به a اختصاص می‌یابد.",
  },
  {
    id: 388,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 69);
}`,
    options: [
      `960`,
      `69`,
      ` 69`,
      `069`,
    ],
    correct: 3,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 069 است.",
  },
  {
    id: 389,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 6;
        b * 7
    };
    println!("{}", a);
}`,
    options: [
      `43`,
      `-42`,
      `21`,
      `42`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۷ یعنی ۴۲ به a اختصاص می‌یابد.",
  },
  {
    id: 390,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a * b (5, 7);
    println!("{}", r);
}`,
    options: [
      `35`,
      `12`,
      `33`,
      `0`,
    ],
    correct: 0,
    explanation: "کلوژر بلافاصله با ورودی‌های ۵ و ۷ فراخوانی شده و ۳۵ می‌دهد.",
  },
  {
    id: 391,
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
    let p = Point::new(10, 15);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `57`,
      `114`,
      `0`,
      `115`,
    ],
    correct: 3,
    explanation: "p.x = ۱۰ و p.y = ۱۵؛ ترکیب خواسته‌شده ۱۱۵ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 392,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 5;
    {
        let x = x + 1;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 6
outer 5`,
      `inner 6
outer 6`,
      `outer 5
inner 6`,
      `inner 5
outer 5`,
    ],
    correct: 0,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۶ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۵ باقی می‌ماند.",
  },
  {
    id: 393,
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
    let r = Rect { w: 5, h: 4 };
    println!("{}", r.area());
}`,
    options: [
      `0`,
      `-20`,
      `20`,
      `19`,
    ],
    correct: 2,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۵×۴ = ۲۰.",
  },
  {
    id: 394,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 9;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `HIGH`,
      `high`,
      `mid`,
      `low`,
    ],
    correct: 1,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۹ در بازه «high» قرار می‌گیرد.",
  },
  {
    id: 395,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'U' as u32);
}`,
    options: [
      `85`,
      `97`,
      `84`,
      `-85`,
    ],
    correct: 0,
    explanation: "کد یونیکد کاراکتر «U» برابر ۸۵ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 396,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (3, 2);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `2 3`,
      `3 2`,
      `6`,
      `4`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۲ و ۳ است.",
  },
  {
    id: 397,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 12.5 as i32);
}`,
    options: [
      `0`,
      `10`,
      `13`,
      `12`,
    ],
    correct: 3,
    explanation: "عملگر as در تبدیل اعشار به صحیح به‌سوی صفر قطع می‌کند نه گرد کردن؛ پس حاصل ۱۲ است.",
  },
  {
    id: 398,
    topic: "توابع و بازگشت",
    difficulty: "hard",
    code: `fn fib(n: u32) -> u32 {
    if n < 2 {
        return n;
    }
    fib(n - 1) + fib(n - 2)
}

fn main() {
    println!("{}", fib(5));
}`,
    options: [
      `8`,
      `0`,
      `-5`,
      `5`,
    ],
    correct: 3,
    explanation: "دنباله فیبوناچی از fib(0)=۰ شروع می‌شود؛ fib(۵) برابر ۵ است.",
  },
  {
    id: 399,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<(i32, &str)> = (1..=3).zip(["x", "z", "y"]).collect();
    println!("{:?}", v);
}`,
    options: [
      `[(1, "X"), (2, "Z"), (3, "Y")]`,
      `[(1, "y"), (2, "z"), (3, "x")]`,
      `[(0, "x"), (1, "z"), (2, "y")]`,
      `[(1, "x"), (2, "z"), (3, "y")]`,
    ],
    correct: 3,
    explanation: "zip عناصر دو دنباله را جفت می‌کند؛ اعداد از ۱ شروع شده‌اند و Debug رشته‌ها را با کوتیشن دوبل نشان می‌دهد.",
  },
  {
    id: 400,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 4, 6);
    println!("{}", msg);
}`,
    options: [
      `4-6`,
      `6-4`,
      `10`,
      `4-6 `,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۴ و دوم برای ۶ است؛ با خط تیره بین‌شان «4-6» ساخته می‌شود.",
  },
];
