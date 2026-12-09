import type { QuizQuestion } from "@/data/types";

/** بخش ۲ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch2: QuizQuestion[] = [
  {
    id: 101,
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
    let p = Point::new(8, 6);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `14`,
      `86`,
      `-86`,
      `172`,
    ],
    correct: 1,
    explanation: "p.x = ۸ و p.y = ۶؛ ترکیب خواسته‌شده ۸۶ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 102,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "hello world";
    println!("{}", &s[5..10]);
}`,
    options: [
      ` worl`,
      ` world`,
      `world`,
      `hello world`,
    ],
    correct: 0,
    explanation: "برش [۵..۱۰] از ایندکس ۵ شروع و قبل از ۱۰ تمام می‌شود؛ نتیجه « worl» است.",
  },
  {
    id: 103,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("b", 1);
    m.insert("c", 1);
    m.insert("c", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `1`,
      `2`,
      `0`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 104,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![7, 2, 2, 12, 6];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `28`,
      `29`,
      `27`,
      `31`,
    ],
    correct: 1,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۷ + ۲ + ۲ + ۱۲ + ۶ = ۲۹.",
  },
  {
    id: 105,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![85, 83, 64];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `32`,
      `85`,
      `128`,
      `64`,
    ],
    correct: 3,
    explanation: "pop آخرین عنصر یعنی ۶۴ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 106,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 260 as u8);
}`,
    options: [
      `6`,
      `8`,
      `4`,
      `260`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۲۶۰ در قالب u8 به‌صورت ۲۶۰ % ۲۵۶ = ۴ ذخیره می‌شود.",
  },
  {
    id: 107,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 17;
    let f = |x| x + n;
    println!("{}", f(9));
}`,
    options: [
      `26`,
      `28`,
      `9`,
      `24`,
    ],
    correct: 0,
    explanation: "کلوژر مقدار n = ۱۷ را از محیط می‌گیرد؛ برای ورودی ۹ خروجی ۲۶ می‌شود.",
  },
  {
    id: 108,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (9, 1);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `1 9`,
      `9 1`,
      `18`,
      `2`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۱ و ۹ است.",
  },
  {
    id: 109,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 46 / 8);
}`,
    options: [
      `5`,
      `-5`,
      `4`,
      `6`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۴۶ تقسیم بر ۸ می‌شود ۵ باقیمانده ۶.",
  },
  {
    id: 110,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 2 + 4 * 4);
}`,
    options: [
      `24`,
      `17`,
      `-18`,
      `18`,
    ],
    correct: 3,
    explanation: "اولویت ضرب بالاتر است: ۴×۴ = ۱۶ و بعد جمع با ۲ می‌شود ۱۸.",
  },
  {
    id: 111,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 5;
        b * 9
    };
    println!("{}", a);
}`,
    options: [
      `45`,
      `43`,
      `47`,
      `46`,
    ],
    correct: 0,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۹ یعنی ۴۵ به a اختصاص می‌یابد.",
  },
  {
    id: 112,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[0..5]);
}`,
    options: [
      `langu`,
      `angua`,
      `langua`,
      `language`,
    ],
    correct: 0,
    explanation: "برش [۰..۵] از ایندکس ۰ شروع و قبل از ۵ تمام می‌شود؛ نتیجه «langu» است.",
  },
  {
    id: 113,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 6;
        if c > 14 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `16`,
      `0`,
      `36`,
      `18`,
    ],
    correct: 3,
    explanation: "حلقه با گام ۶ جلو می‌رود و اولین مقدار بیشتر از ۱۴ یعنی ۱۸ با break برگردانده می‌شود.",
  },
  {
    id: 114,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![15, 29, 42, 14, 18];
    println!("{}", v[2]);
}`,
    options: [
      `41`,
      `84`,
      `42`,
      `43`,
    ],
    correct: 2,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۲] عنصر ۳-ام لیست یعنی ۴۲ است.",
  },
  {
    id: 115,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=8).rev().collect();
    println!("{:?}", v);
}`,
    options: [
      `[8, 7, 6, 5, 4, 3, 2, 1]`,
      `[1, 2, 3, 4, 5, 6, 7, 8]`,
      `87654321`,
      `[8, 7, 6, 5, 4, 3, 2]`,
    ],
    correct: 0,
    explanation: "rev بازه ۱ تا ۸ را برعکس پیمایش می‌کند؛ collect ترتیب نزولی [8, 7, 6, 5, 4, 3, 2, 1] می‌سازد.",
  },
  {
    id: 116,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('q' as u8 + 1) as char);
}`,
    options: [
      `q`,
      `R`,
      `r`,
      `s`,
    ],
    correct: 2,
    explanation: "کد کاراکتر «q» برابر ۱۷مین حرف است؛ با افزودن ۱ واحد و تبدیل به char کاراکتر «r» چاپ می‌شود.",
  },
  {
    id: 117,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![28, 4, 15, 24];
    println!("{}", v.contains(&15));
}`,
    options: [
      `true`,
      `false`,
      `1`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 0,
    explanation: "عدد ۱۵ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 118,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "hello world";
    println!("{}", &s[2..5]);
}`,
    options: [
      `lo `,
      `hello world`,
      `llo`,
      `llo `,
    ],
    correct: 2,
    explanation: "برش [۲..۵] از ایندکس ۲ شروع و قبل از ۵ تمام می‌شود؛ نتیجه «llo» است.",
  },
  {
    id: 119,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![14, 6, 8, 19, 19];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `0`,
      `132`,
      `66`,
      `68`,
    ],
    correct: 2,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۴ + ۶ + ۸ + ۱۹ + ۱۹ = ۶۶.",
  },
  {
    id: 120,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (7, 2);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `7 2`,
      `4`,
      `2 7`,
      `14`,
    ],
    correct: 2,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۲ و ۷ است.",
  },
  {
    id: 121,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 53701;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `17`,
      `14`,
      `16`,
      `8`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۵۳۷۰۱ برابر ۱۶ است.",
  },
  {
    id: 122,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![5, 29, 97, 53];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[5, 29, 97, 53]`,
      `[53, 97, 29, 5]`,
      `[5, 29, 53, 97]`,
      `[5, 29]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [5, 29, 53, 97] می‌شود.",
  },
  {
    id: 123,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(11);
    println!("{}", opt.unwrap_or(40));
}`,
    options: [
      `11`,
      `40`,
      `9`,
      `0`,
    ],
    correct: 0,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۱۱) داریم همان ۱۱ چاپ می‌شود.",
  },
  {
    id: 124,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "abcdef";
    println!("{}", &s[1..5]);
}`,
    options: [
      `bcdef`,
      `abcdef`,
      `cdef`,
      `bcde`,
    ],
    correct: 3,
    explanation: "برش [۱..۵] از ایندکس ۱ شروع و قبل از ۵ تمام می‌شود؛ نتیجه «bcde» است.",
  },
  {
    id: 125,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 5;
        b * 3
    };
    println!("{}", a);
}`,
    options: [
      `16`,
      `0`,
      `7`,
      `15`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۳ یعنی ۱۵ به a اختصاص می‌یابد.",
  },
  {
    id: 126,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (10, 8);
    println!("{}", a * b + a);
}`,
    options: [
      `18`,
      `90`,
      `88`,
      `180`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۱۰ و b = ۸؛ پس ۱۰×۸ + ۱۰ = ۹۰.",
  },
  {
    id: 127,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn triple(x: i32) -> i32 {
    x * 3
}

fn main() {
    println!("{}", triple(9));
}`,
    options: [
      `28`,
      `11`,
      `27`,
      `54`,
    ],
    correct: 2,
    explanation: "تابع «triple» مقدار ۹ را می‌گیرد و بر اساس بدنه‌اش ۲۷ برمی‌گرداند.",
  },
  {
    id: 128,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let c = (1..=15).filter(|x| x % 3 == 0).count();
    println!("{}", c);
}`,
    options: [
      `4`,
      `2`,
      `5`,
      `6`,
    ],
    correct: 2,
    explanation: "تعداد مضارب ۳ در بازه ۱ تا ۱۵ برابر ۵ است.",
  },
  {
    id: 129,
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
    let p = Point::new(1, 4);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `14`,
      `4`,
      `15`,
      `5`,
    ],
    correct: 0,
    explanation: "p.x = ۱ و p.y = ۴؛ ترکیب خواسته‌شده ۱۴ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 130,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -13 % 9);
}`,
    options: [
      `-2`,
      `-6`,
      `-4`,
      `-5`,
    ],
    correct: 2,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۱۳ % ۹ برابر -۴ است نه ۵.",
  },
  {
    id: 131,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", Ok::<i32, &str>(5));
}`,
    options: [
      `Err("boom")`,
      `true`,
      `5`,
      `Ok(5)`,
    ],
    correct: 3,
    explanation: "فرمت Debug نتیجه Result را با سازنده‌اش نشان می‌دهد؛ خروجی دقیقاً Ok(5) است.",
  },
  {
    id: 132,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 12;
    let f = |x| x + n;
    println!("{}", f(8));
}`,
    options: [
      `20`,
      `0`,
      `12`,
      `10`,
    ],
    correct: 0,
    explanation: "کلوژر مقدار n = ۱۲ را از محیط می‌گیرد؛ برای ورودی ۸ خروجی ۲۰ می‌شود.",
  },
  {
    id: 133,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "ho".repeat(3));
}`,
    options: [
      `ho3`,
      `ho ho ho`,
      `hohoho`,
      `hohohoho`,
    ],
    correct: 2,
    explanation: "repeat رشته را ۳ بار پشت‌سرهم تکرار می‌کند و «hohoho» می‌سازد.",
  },
  {
    id: 134,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["y", "y", "z", "x", "x", "y", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `3`,
      `4`,
      `7`,
      `2`,
    ],
    correct: 1,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 135,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("xy");
    s.push_str("cd");
    println!("{}", s);
}`,
    options: [
      `xycd`,
      `cdxy`,
      `xy`,
      `xy cd`,
    ],
    correct: 0,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «xycd» است.",
  },
  {
    id: 136,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'V' as u32);
}`,
    options: [
      `88`,
      `86`,
      `-86`,
      `84`,
    ],
    correct: 1,
    explanation: "کد یونیکد کاراکتر «V» برابر ۸۶ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 137,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=20).filter(|x| x % 3 == 0).collect();
    println!("{:?}", v);
}`,
    options: [
      `(3, 6, 9, 12, 15, 18)`,
      `[3, 6, 9, 12, 15, 18]`,
      `[18, 15, 12, 9, 6, 3]`,
      `[3, 6, 9, 12, 15]`,
    ],
    correct: 1,
    explanation: "فیلتر مضارب ۳ تا ۲۰ را نگه می‌دارد و collect آن‌ها را وکتور می‌کند: [3, 6, 9, 12, 15, 18].",
  },
  {
    id: 138,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "rust", "safe");
}`,
    options: [
      `safe rust`,
      `rust safe`,
      `saferust`,
      `{1} {0}`,
    ],
    correct: 0,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «safe rust».",
  },
  {
    id: 139,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 18398;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `30`,
      `18398`,
      `5`,
      `29`,
    ],
    correct: 3,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۱۸۳۹۸ برابر ۲۹ است.",
  },
  {
    id: 140,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    let opt = Some(15);
    if let Some(x) = opt {
        println!("{}", x * 3);
    } else {
        println!("none");
    }
}`,
    options: [
      `Some(45)`,
      `none`,
      `45`,
      `54`,
    ],
    correct: 2,
    explanation: "الگوی if let مقدار ۱۵ را باز می‌کند و حاصل ضرب در ۳ یعنی ۴۵ چاپ می‌شود.",
  },
  {
    id: 141,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 651 as u8);
}`,
    options: [
      `139`,
      `396`,
      `278`,
      `0`,
    ],
    correct: 0,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۶۵۱ در قالب u8 به‌صورت ۶۵۱ % ۲۵۶ = ۱۳۹ ذخیره می‌شود.",
  },
  {
    id: 142,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 19;
    let f = |x| x + n;
    println!("{}", f(2));
}`,
    options: [
      `20`,
      `21`,
      `42`,
      `0`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۱۹ را از محیط می‌گیرد؛ برای ورودی ۲ خروجی ۲۱ می‌شود.",
  },
  {
    id: 143,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn sum_to(n: u32) -> u32 {
    if n == 0 {
        return 0;
    }
    n + sum_to(n - 1)
}

fn main() {
    println!("{}", sum_to(17));
}`,
    options: [
      `153`,
      `155`,
      `-153`,
      `151`,
    ],
    correct: 0,
    explanation: "تابع بازگشتی اعداد ۱۷ تا ۱ را جمع می‌کند و حاصل ۱۵۳ است.",
  },
  {
    id: 144,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "ok".repeat(5));
}`,
    options: [
      `ok5`,
      `okokokokokok`,
      `okokokokok`,
      `ok ok ok ok ok`,
    ],
    correct: 2,
    explanation: "repeat رشته را ۵ بار پشت‌سرهم تکرار می‌کند و «okokokokok» می‌سازد.",
  },
  {
    id: 145,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 6;
    let x = N * 9;
    println!("{}", x);
}`,
    options: [
      `56`,
      `15`,
      `54`,
      `-54`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۶ است و در ضرب ۹ حاصل ۵۴ چاپ می‌شود.",
  },
  {
    id: 146,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 10);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 8 y = 10`,
      `y = 10`,
      `x = 8`,
      `other`,
    ],
    correct: 1,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۱۰ را می‌گیرد و «y = ۱۰» چاپ می‌شود.",
  },
  {
    id: 147,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 19 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `19`,
      `22`,
      `21`,
      `10`,
    ],
    correct: 2,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۱۹ یعنی ۲۱ با break برگردانده می‌شود.",
  },
  {
    id: 148,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 3 + 4 * 2);
}`,
    options: [
      `9`,
      `11`,
      `10`,
      `14`,
    ],
    correct: 1,
    explanation: "اولویت ضرب بالاتر است: ۴×۲ = ۸ و بعد جمع با ۳ می‌شود ۱۱.",
  },
  {
    id: 149,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![2, 15, 11, 3];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `30`,
      `31`,
      `-31`,
      `62`,
    ],
    correct: 1,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۲ + ۱۵ + ۱۱ + ۳ = ۳۱.",
  },
  {
    id: 150,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 16 <= 12);
}`,
    options: [
      `0`,
      `false`,
      `خطای کامپایل می‌شود`,
      `true`,
    ],
    correct: 1,
    explanation: "مقایسه ۱۶ <= ۱۲ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 151,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 3;
    x += 5;
    x -= 4;
    println!("{}", x);
}`,
    options: [
      `8`,
      `-4`,
      `0`,
      `4`,
    ],
    correct: 3,
    explanation: "ترتیب اجرا: ۳ + ۵ = ۸ و سپس منها ی ۴ می‌شود ۴.",
  },
  {
    id: 152,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (4, 3);
    println!("{}", r);
}`,
    options: [
      `3`,
      `7`,
      `14`,
      `8`,
    ],
    correct: 1,
    explanation: "کلوژر بلافاصله با ورودی‌های ۴ و ۳ فراخوانی شده و ۷ می‌دهد.",
  },
  {
    id: 153,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![49, 32, 44, 31];
    println!("{}", v[2]);
}`,
    options: [
      `44`,
      `-44`,
      `22`,
      `0`,
    ],
    correct: 0,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۲] عنصر ۳-ام لیست یعنی ۴۴ است.",
  },
  {
    id: 154,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![11, 26, 43];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `None`,
      `Some(12)`,
      `Some(11)`,
      `11`,
    ],
    correct: 2,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۱۱) است.",
  },
  {
    id: 155,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let p: u32 = (1..=3).product();
    println!("{}", p);
}`,
    options: [
      `9`,
      `12`,
      `6`,
      `0`,
    ],
    correct: 2,
    explanation: "product عناصر بازه ۱ تا ۳ را ضرب می‌کند: ۶.",
  },
  {
    id: 156,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(90);
    v.push(50);
    v.push(90);
    println!("{:?}", v);
}`,
    options: [
      `(90, 50, 90)`,
      `[90, 50, 90]`,
      `]09 ,05 ,09[`,
      `[90, 50]`,
    ],
    correct: 1,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [90, 50, 90].",
  },
  {
    id: 157,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 3, B = 9, C = 18 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `9`,
      `8`,
      `1`,
      `0`,
    ],
    correct: 0,
    explanation: "با تعیین صریح مقادیر، B برابر ۹ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 158,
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
    let p = Point::new(13, 8);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `138`,
      `136`,
      `140`,
      `104`,
    ],
    correct: 0,
    explanation: "p.x = ۱۳ و p.y = ۸؛ ترکیب خواسته‌شده ۱۳۸ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 159,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x *= 8;
    x += 2;
    println!("{}", x);
}`,
    options: [
      `0`,
      `-42`,
      `41`,
      `42`,
    ],
    correct: 3,
    explanation: "x اول ۴۰ و بعد با جمع ۲ می‌شود ۴۲.",
  },
  {
    id: 160,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('u' as u8 + 1) as char);
}`,
    options: [
      `w`,
      `u`,
      `V`,
      `v`,
    ],
    correct: 3,
    explanation: "کد کاراکتر «u» برابر ۲۱مین حرف است؛ با افزودن ۱ واحد و تبدیل به char کاراکتر «v» چاپ می‌شود.",
  },
  {
    id: 161,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![24, 19, 12, 21, 19, 26];
    println!("{}", v.contains(&63));
}`,
    options: [
      `false`,
      `0`,
      `true`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 0,
    explanation: "عدد ۶۳ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 162,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (12, 5));
}`,
    options: [
      `(12, 5)`,
      `(5, 12)`,
      `12 5`,
      `(12,5)`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (12, 5) است نه حالت بدون فاصله.",
  },
  {
    id: 163,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 4;
    let x = N * 3;
    println!("{}", x);
}`,
    options: [
      `12`,
      `24`,
      `-12`,
      `14`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۴ است و در ضرب ۳ حاصل ۱۲ چاپ می‌شود.",
  },
  {
    id: 164,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (9, 5);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `y = 5`,
      `other`,
      `x = 9`,
      `x = 9 y = 5`,
    ],
    correct: 1,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 165,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<7}|", 777);
}`,
    options: [
      `777|`,
      `    777|`,
      `777     |`,
      `777    |`,
    ],
    correct: 3,
    explanation: "چپ‌چین در پهنای ۷ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 166,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![15, 14, 9, 13];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `0`,
      `-51`,
      `25`,
      `51`,
    ],
    correct: 3,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۱۵ + ۱۴ + ۹ + ۱۳ = ۵۱.",
  },
  {
    id: 167,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('j' as u8 + 3) as char);
}`,
    options: [
      `M`,
      `l`,
      `n`,
      `m`,
    ],
    correct: 3,
    explanation: "کد کاراکتر «j» برابر ۱۰مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «m» چاپ می‌شود.",
  },
  {
    id: 168,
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
    let r = Rect { w: 6, h: 4 };
    println!("{}", r.area());
}`,
    options: [
      `20`,
      `23`,
      `22`,
      `24`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۶×۴ = ۲۴.",
  },
  {
    id: 169,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..20 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `-190`,
      `191`,
      `190`,
      `188`,
    ],
    correct: 2,
    explanation: "بازه ۰..۲۰ عدد ۲۰ را شامل نمی‌شود؛ جمع اعداد ۰ تا ۱۹ برابر ۱۹۰ است.",
  },
  {
    id: 170,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(26));
}`,
    options: [
      `8`,
      `26`,
      `52`,
      `0`,
    ],
    correct: 1,
    explanation: "روی None مقدار پیش‌فرض ۲۶ برگردانده می‌شود.",
  },
  {
    id: 171,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('k' as u8 + 3) as char);
}`,
    options: [
      `m`,
      `n`,
      `o`,
      `N`,
    ],
    correct: 1,
    explanation: "کد کاراکتر «k» برابر ۱۱مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «n» چاپ می‌شود.",
  },
  {
    id: 172,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (6, 4);
    println!("{}", a * b + a);
}`,
    options: [
      `0`,
      `30`,
      `10`,
      `32`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۶ و b = ۴؛ پس ۶×۴ + ۶ = ۳۰.",
  },
  {
    id: 173,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 9;
    let x = N * 3;
    println!("{}", x);
}`,
    options: [
      `27`,
      `12`,
      `25`,
      `0`,
    ],
    correct: 0,
    explanation: "ثابت N برابر ۹ است و در ضرب ۳ حاصل ۲۷ چاپ می‌شود.",
  },
  {
    id: 174,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(40);
    v.push(80);
    v.push(30);
    println!("{:?}", v);
}`,
    options: [
      `[40, 80, 30]`,
      `(40, 80, 30)`,
      `[30, 80, 40]`,
      `[40, 80]`,
    ],
    correct: 0,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [40, 80, 30].",
  },
  {
    id: 175,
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
    let r = Rect { w: 15, h: 3 };
    println!("{}", r.area());
}`,
    options: [
      `45`,
      `60`,
      `46`,
      `0`,
    ],
    correct: 0,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۵×۳ = ۴۵.",
  },
  {
    id: 176,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 10;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `high`,
      `mid`,
      `HIGH`,
      `low`,
    ],
    correct: 0,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۱۰ در بازه «high» قرار می‌گیرد.",
  },
  {
    id: 177,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![14, 10, 10, 1];
    println!("{}", v.contains(&63));
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `0`,
      `false`,
      `true`,
    ],
    correct: 2,
    explanation: "عدد ۶۳ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 178,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('i' as u8 + 2) as char);
}`,
    options: [
      `K`,
      `j`,
      `k`,
      `l`,
    ],
    correct: 2,
    explanation: "کد کاراکتر «i» برابر ۹مین حرف است؛ با افزودن ۲ واحد و تبدیل به char کاراکتر «k» چاپ می‌شود.",
  },
  {
    id: 179,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", [0u8; 14].len());
}`,
    options: [
      `14`,
      `7`,
      `13`,
      `16`,
    ],
    correct: 0,
    explanation: "آرایه [0u8; n] دقیقاً ۱۴ عنصر دارد و len همین را می‌دهد.",
  },
  {
    id: 180,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 6;
    let f = |x| x + n;
    println!("{}", f(6));
}`,
    options: [
      `10`,
      `13`,
      `-12`,
      `12`,
    ],
    correct: 3,
    explanation: "کلوژر مقدار n = ۶ را از محیط می‌گیرد؛ برای ورودی ۶ خروجی ۱۲ می‌شود.",
  },
  {
    id: 181,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rust";
    println!("{}", s.chars().nth(2).unwrap());
}`,
    options: [
      `r`,
      `Some(s)`,
      `s`,
      `t`,
    ],
    correct: 2,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۲ رشته «rust» کاراکتر «s» است.",
  },
  {
    id: 182,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("go");
    s.push_str("rs");
    println!("{}", s);
}`,
    options: [
      `go`,
      `rsgo`,
      `go rs`,
      `gors`,
    ],
    correct: 3,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «gors» است.",
  },
  {
    id: 183,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "y", "x", "y", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `-2`,
      `4`,
      `2`,
      `5`,
    ],
    correct: 2,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۲ بار در آرایه تکرار شده است.",
  },
  {
    id: 184,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 6);
}`,
    options: [
      `006`,
      `06`,
      `6`,
      `  6`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 006 است.",
  },
  {
    id: 185,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(38));
}`,
    options: [
      `32`,
      `255`,
      `38`,
      `288`,
    ],
    correct: 0,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۸۸ فقط ۳۲ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 186,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 142);
}`,
    options: [
      `142`,
      `42`,
      `241`,
      `142 `,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 142 است.",
  },
  {
    id: 187,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (6, 7));
}`,
    options: [
      `6 7`,
      `(6,7)`,
      `(7, 6)`,
      `(6, 7)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (6, 7) است نه حالت بدون فاصله.",
  },
  {
    id: 188,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 11;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `evenodd`,
      `ODD`,
      `11`,
      `odd`,
    ],
    correct: 3,
    explanation: "if در راست عبارت است؛ شرط برای x = ۱۱ برقرار نیست پس «odd» انتخاب می‌شود.",
  },
  {
    id: 189,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[4..]);
}`,
    options: [
      `o`,
      `loper`,
      `developer`,
      `deve`,
    ],
    correct: 1,
    explanation: "بازه باز «..» از ۴ تا انتها یعنی «loper» را می‌دهد.",
  },
  {
    id: 190,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (6, 3);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `3 6`,
      `12`,
      `6`,
      `6 3`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۳ و ۶ است.",
  },
  {
    id: 191,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 18;
    let f = |x| x + n;
    println!("{}", f(7));
}`,
    options: [
      `50`,
      `25`,
      `27`,
      `26`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۱۸ را از محیط می‌گیرد؛ برای ورودی ۷ خروجی ۲۵ می‌شود.",
  },
  {
    id: 192,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![17, 28, 16, 2];
    println!("{}", v.contains(&17));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `1`,
      `true`,
    ],
    correct: 3,
    explanation: "عدد ۱۷ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 193,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -5 / 2);
}`,
    options: [
      `-2`,
      `2`,
      `-7`,
      `-1`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۵ بر ۲ می‌شود -۲ نه گرد به پایین.",
  },
  {
    id: 194,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Level { Low, Mid, High }

fn main() {
    println!("{}", Level::Mid as u32);
}`,
    options: [
      `2`,
      `0`,
      `-1`,
      `1`,
    ],
    correct: 3,
    explanation: "enumهای بدون مقدار از صفر شماره می‌خورند؛ پس این واریانت عدد ۱ دارد.",
  },
  {
    id: 195,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 6;
    x += 6;
    x -= 3;
    println!("{}", x);
}`,
    options: [
      `9`,
      `-9`,
      `11`,
      `8`,
    ],
    correct: 0,
    explanation: "ترتیب اجرا: ۶ + ۶ = ۱۲ و سپس منها ی ۳ می‌شود ۹.",
  },
  {
    id: 196,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let s: i32 = (1..=9).map(|x| x * x).sum();
    println!("{}", s);
}`,
    options: [
      `287`,
      `729`,
      `0`,
      `285`,
    ],
    correct: 3,
    explanation: "جمع مربع‌های ۱ تا ۹ برابر ۲۸۵ است (نه مربعِ جمع که ۲۰۲۵ می‌شود).",
  },
  {
    id: 197,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("c", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `-3`,
      `1`,
      `3`,
      `0`,
    ],
    correct: 2,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 198,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 6;
    let msg = if x > 10 { "big" } else { "small" };
    println!("{}", msg);
}`,
    options: [
      `bigsmall`,
      `small`,
      `SMALL`,
      `6`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۶ برقرار نیست پس «small» انتخاب می‌شود.",
  },
  {
    id: 199,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![20, 5, 15];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `39`,
      `20`,
      `40`,
      `42`,
    ],
    correct: 2,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۲۰ + ۵ + ۱۵ = ۴۰.",
  },
  {
    id: 200,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("c", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `1`,
      `-3`,
      `5`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
];
