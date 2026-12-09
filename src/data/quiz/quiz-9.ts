import type { QuizQuestion } from "@/data/types";

/** بخش ۹ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch9: QuizQuestion[] = [
  {
    id: 801,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![34, 25, 13, 41, 45];
    println!("{}", v[1]);
}`,
    options: [
      `-25`,
      `23`,
      `25`,
      `45`,
    ],
    correct: 2,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۲۵ است.",
  },
  {
    id: 802,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (6 + 6) * 2);
}`,
    options: [
      `24`,
      `22`,
      `0`,
      `-24`,
    ],
    correct: 0,
    explanation: "پرانتز اول اجرا می‌شود: ۱۲ ضربدر ۲ برابر ۲۴ است.",
  },
  {
    id: 803,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let v: Vec<i32> = (1..=5).map(|x| x * 10).collect();
    println!("{:?}", v);
}`,
    options: [
      `[10, 20, 30, 40, 50]`,
      `[10, 20, 30, 40]`,
      `[0, 10, 20, 30, 40]`,
      `150`,
    ],
    correct: 0,
    explanation: "map هر عنصر را در ۱۰ ضرب می‌کند؛ خروجی collect [10, 20, 30, 40, 50] است.",
  },
  {
    id: 804,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(60);
    v.push(80);
    v.push(60);
    println!("{:?}", v);
}`,
    options: [
      `]06 ,08 ,06[`,
      `[60, 80]`,
      `[60, 80, 60]`,
      `(60, 80, 60)`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [60, 80, 60].",
  },
  {
    id: 805,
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
    let r = Rect { w: 10, h: 11 };
    println!("{}", r.area());
}`,
    options: [
      `109`,
      `111`,
      `42`,
      `110`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۰×۱۱ = ۱۱۰.",
  },
  {
    id: 806,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (2, 3);
    println!("{}", r);
}`,
    options: [
      `2`,
      `5`,
      `6`,
      `7`,
    ],
    correct: 1,
    explanation: "کلوژر بلافاصله با ورودی‌های ۲ و ۳ فراخوانی شده و ۵ می‌دهد.",
  },
  {
    id: 807,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let s: i32 = (1..=4).map(|x| x * x).sum();
    println!("{}", s);
}`,
    options: [
      `60`,
      `15`,
      `30`,
      `64`,
    ],
    correct: 2,
    explanation: "جمع مربع‌های ۱ تا ۴ برابر ۳۰ است (نه مربعِ جمع که ۱۰۰ می‌شود).",
  },
  {
    id: 808,
    topic: "برش‌ها",
    difficulty: "hard",
    code: `fn main() {
    let v = vec![10, 20, 30, 40, 50];
    println!("{:?}", &v[2..5]);
}`,
    options: [
      `(30, 40, 50)`,
      `[40, 50]`,
      `[30, 40, 50]`,
      `]05 ,04 ,03[`,
    ],
    correct: 2,
    explanation: "برش وکتور از ایندکس ۲ تا قبل از ۵ عنصرهای ۳۰ و ۴۰ و ۵۰ را می‌گیرد و Debug آن [30, 40, 50] چاپ می‌شود.",
  },
  {
    id: 809,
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
    let p = Point::new(6, 1);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `61`,
      `30`,
      `6`,
      `7`,
    ],
    correct: 0,
    explanation: "p.x = ۶ و p.y = ۱؛ ترکیب خواسته‌شده ۶۱ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 810,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..13 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `79`,
      `76`,
      `78`,
      `39`,
    ],
    correct: 2,
    explanation: "بازه ۰..۱۳ عدد ۱۳ را شامل نمی‌شود؛ جمع اعداد ۰ تا ۱۲ برابر ۷۸ است.",
  },
  {
    id: 811,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![30, 3, 49, 4, 16];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `Some(3)`,
      `Some(4)`,
      `3`,
      `None`,
    ],
    correct: 0,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۳) است.",
  },
  {
    id: 812,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(22));
}`,
    options: [
      `16`,
      `255`,
      `272`,
      `0`,
    ],
    correct: 1,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 813,
    topic: "رشته‌ها",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", "abcdef".get(2..5));
}`,
    options: [
      `"cde"`,
      `Some("cdef")`,
      `Some("def")`,
      `Some("cde")`,
    ],
    correct: 3,
    explanation: "get برش بایتی را به‌صورت Option برمی‌گرداند و {:?} آن را همراه کوتیشن دوبل داخل Some نشان می‌دهد؛ کوتیشن‌ها بخشی از خروجی‌اند.",
  },
  {
    id: 814,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![52, 92, 35, 13];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[13, 35, 92, 52]`,
      `[13, 35, 52, 92]`,
      `[13, 35]`,
      `[52, 92, 35, 13]`,
    ],
    correct: 1,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [13, 35, 52, 92] می‌شود.",
  },
  {
    id: 815,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 7);
    m.insert("other", 57);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `9`,
      `7`,
      `-7`,
      `0`,
    ],
    correct: 1,
    explanation: "get برای کلید «x» Some(&۷) می‌دهد و با unwrap و * مقدار ۷ چاپ می‌شود.",
  },
  {
    id: 816,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(32));
}`,
    options: [
      `32`,
      `282`,
      `255`,
      `26`,
    ],
    correct: 3,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۸۲ فقط ۲۶ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 817,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(18).unwrap());
}`,
    options: [
      `36`,
      `17`,
      `20`,
      `18`,
    ],
    correct: 3,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۱۸ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 818,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", Ok::<i32, &str>(11));
}`,
    options: [
      `true`,
      `Ok(11)`,
      `Err("boom")`,
      `11`,
    ],
    correct: 1,
    explanation: "فرمت Debug نتیجه Result را با سازنده‌اش نشان می‌دهد؛ خروجی دقیقاً Ok(11) است.",
  },
  {
    id: 819,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `2`,
      `3`,
      `1`,
      `6`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 820,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 10, B = 11, C = 24 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `22`,
      `10`,
      `0`,
      `11`,
    ],
    correct: 3,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۱ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 821,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(60);
    v.push(10);
    v.push(90);
    println!("{:?}", v);
}`,
    options: [
      `[60, 10]`,
      `(60, 10, 90)`,
      `[90, 10, 60]`,
      `[60, 10, 90]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [60, 10, 90].",
  },
  {
    id: 822,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 21;
    let f = |x| x + n;
    println!("{}", f(2));
}`,
    options: [
      `21`,
      `42`,
      `23`,
      `46`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۲۱ را از محیط می‌گیرد؛ برای ورودی ۲ خروجی ۲۳ می‌شود.",
  },
  {
    id: 823,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 7.99 as i32);
}`,
    options: [
      `14`,
      `5`,
      `-7`,
      `7`,
    ],
    correct: 3,
    explanation: "عملگر as در تبدیل اعشار به صحیح به‌سوی صفر قطع می‌کند نه گرد کردن؛ پس حاصل ۷ است.",
  },
  {
    id: 824,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 50166;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `9`,
      `18`,
      `0`,
      `17`,
    ],
    correct: 1,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۵۰۱۶۶ برابر ۱۸ است.",
  },
  {
    id: 825,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('v' as u8 + 3) as char);
}`,
    options: [
      `z`,
      `y`,
      `Y`,
      `x`,
    ],
    correct: 1,
    explanation: "کد کاراکتر «v» برابر ۲۲مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «y» چاپ می‌شود.",
  },
  {
    id: 826,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "a b c d".split_whitespace().count());
}`,
    options: [
      `3`,
      `-4`,
      `2`,
      `4`,
    ],
    correct: 3,
    explanation: "split_whitespace چند فاصله پشت‌سرهم را یک جداکننده می‌بیند؛ تعداد کلمه‌ها ۴ است.",
  },
  {
    id: 827,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 32 / 6);
}`,
    options: [
      `4`,
      `5`,
      `-5`,
      `3`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۳۲ تقسیم بر ۶ می‌شود ۵ باقیمانده ۲.",
  },
  {
    id: 828,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![33, 1, 21, 18, 29];
    println!("{}", v[4]);
}`,
    options: [
      `-29`,
      `29`,
      `14`,
      `30`,
    ],
    correct: 1,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۴] عنصر ۵-ام لیست یعنی ۲۹ است.",
  },
  {
    id: 829,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 8;
    let x = N * 5;
    println!("{}", x);
}`,
    options: [
      `41`,
      `40`,
      `39`,
      `42`,
    ],
    correct: 1,
    explanation: "ثابت N برابر ۸ است و در ضرب ۵ حاصل ۴۰ چاپ می‌شود.",
  },
  {
    id: 830,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(40);
    v.push(80);
    v.push(80);
    println!("{:?}", v);
}`,
    options: [
      `[40, 80]`,
      `[80, 80, 40]`,
      `[40, 80, 80]`,
      `(40, 80, 80)`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [40, 80, 80].",
  },
  {
    id: 831,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -4 / 3);
}`,
    options: [
      `1`,
      `-1`,
      `-3`,
      `-7`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۴ بر ۳ می‌شود -۱ نه گرد به پایین.",
  },
  {
    id: 832,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);
    println!("{:?}", v);
}`,
    options: [
      `[30, 20, 10]`,
      `(10, 20, 30)`,
      `[10, 20]`,
      `[10, 20, 30]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [10, 20, 30].",
  },
  {
    id: 833,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(2).unwrap());
}`,
    options: [
      `0`,
      `2`,
      `-2`,
      `4`,
    ],
    correct: 1,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۲ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 834,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 21 / 5);
}`,
    options: [
      `2`,
      `4`,
      `6`,
      `0`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۲۱ تقسیم بر ۵ می‌شود ۴ باقیمانده ۱.",
  },
  {
    id: 835,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![29, 49, 7];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[7, 49, 29]`,
      `[7, 29, 49]`,
      `[7, 29]`,
      `[29, 49, 7]`,
    ],
    correct: 1,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [7, 29, 49] می‌شود.",
  },
  {
    id: 836,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x += 6;
    x -= 3;
    println!("{}", x);
}`,
    options: [
      `8`,
      `9`,
      `-8`,
      `6`,
    ],
    correct: 0,
    explanation: "ترتیب اجرا: ۵ + ۶ = ۱۱ و سپس منها ی ۳ می‌شود ۸.",
  },
  {
    id: 837,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn sum_to(n: u32) -> u32 {
    if n == 0 {
        return 0;
    }
    n + sum_to(n - 1)
}

fn main() {
    println!("{}", sum_to(11));
}`,
    options: [
      `66`,
      `121`,
      `68`,
      `-66`,
    ],
    correct: 0,
    explanation: "تابع بازگشتی اعداد ۱۱ تا ۱ را جمع می‌کند و حاصل ۶۶ است.",
  },
  {
    id: 838,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `1`,
      `-3`,
      `3`,
      `5`,
    ],
    correct: 2,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 839,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -25 / 2);
}`,
    options: [
      `-6`,
      `-10`,
      `-24`,
      `-12`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۲۵ بر ۲ می‌شود -۱۲ نه گرد به پایین.",
  },
  {
    id: 840,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'Y' as u32);
}`,
    options: [
      `87`,
      `48`,
      `89`,
      `178`,
    ],
    correct: 2,
    explanation: "کد یونیکد کاراکتر «Y» برابر ۸۹ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 841,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 7;
        b * 4
    };
    println!("{}", a);
}`,
    options: [
      `29`,
      `-28`,
      `28`,
      `0`,
    ],
    correct: 2,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۴ یعنی ۲۸ به a اختصاص می‌یابد.",
  },
  {
    id: 842,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 1898;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `26`,
      `-26`,
      `4`,
      `27`,
    ],
    correct: 0,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۱۸۹۸ برابر ۲۶ است.",
  },
  {
    id: 843,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(10);
    v.push(60);
    v.push(40);
    println!("{:?}", v);
}`,
    options: [
      `(10, 60, 40)`,
      `[10, 60]`,
      `[10, 60, 40]`,
      `[40, 60, 10]`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [10, 60, 40].",
  },
  {
    id: 844,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..24 {
        if i % 2 == 0 {
            continue;
        }
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `142`,
      `288`,
      `146`,
      `144`,
    ],
    correct: 3,
    explanation: "continue اعداد زوج را رد می‌کند؛ پس فقط فردهای کمتر از ۲۴ جمع می‌شوند و حاصل ۱۴۴ است.",
  },
  {
    id: 845,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('l' as u8 + 2) as char);
}`,
    options: [
      `n`,
      `N`,
      `m`,
      `o`,
    ],
    correct: 0,
    explanation: "کد کاراکتر «l» برابر ۱۲مین حرف است؛ با افزودن ۲ واحد و تبدیل به char کاراکتر «n» چاپ می‌شود.",
  },
  {
    id: 846,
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
    let p = Point::new(1, 11);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `21`,
      `0`,
      `42`,
      `-21`,
    ],
    correct: 0,
    explanation: "p.x = ۱ و p.y = ۱۱؛ ترکیب خواسته‌شده ۲۱ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 847,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![5, 2, 17, 11, 17];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `52`,
      `53`,
      `-52`,
      `104`,
    ],
    correct: 0,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۵ + ۲ + ۱۷ + ۱۱ + ۱۷ = ۵۲.",
  },
  {
    id: 848,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![46, 42, 20];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `19`,
      `20`,
      `21`,
      `18`,
    ],
    correct: 1,
    explanation: "pop آخرین عنصر یعنی ۲۰ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 849,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 22;
    let f = |x| x + n;
    println!("{}", f(5));
}`,
    options: [
      `27`,
      `25`,
      `26`,
      `13`,
    ],
    correct: 0,
    explanation: "کلوژر مقدار n = ۲۲ را از محیط می‌گیرد؛ برای ورودی ۵ خروجی ۲۷ می‌شود.",
  },
  {
    id: 850,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("xy");
    s.push_str("zw");
    println!("{}", s);
}`,
    options: [
      `xyzw`,
      `xy zw`,
      `xy`,
      `zwxy`,
    ],
    correct: 0,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «xyzw» است.",
  },
  {
    id: 851,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(40);
    v.push(20);
    v.push(40);
    println!("{:?}", v);
}`,
    options: [
      `]04 ,02 ,04[`,
      `[40, 20]`,
      `[40, 20, 40]`,
      `(40, 20, 40)`,
    ],
    correct: 2,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [40, 20, 40].",
  },
  {
    id: 852,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 8, 16);
    println!("{}", msg);
}`,
    options: [
      `24`,
      `16-8`,
      `8-16`,
      `61-8`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۸ و دوم برای ۱۶ است؛ با خط تیره بین‌شان «8-16» ساخته می‌شود.",
  },
  {
    id: 853,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 14, B = 19, C = 29 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `21`,
      `1`,
      `19`,
      `0`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۹ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 854,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[1, 4, 7, 10]`,
      `[3, 6, 9]`,
      `[0, 3, 6, 9, 12]`,
      `[0, 3, 6, 9]`,
    ],
    correct: 3,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۱۲ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9] است.",
  },
  {
    id: 855,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![2, 4, 7, 15];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `14`,
      `26`,
      `28`,
      `-28`,
    ],
    correct: 2,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۲ + ۴ + ۷ + ۱۵ = ۲۸.",
  },
  {
    id: 856,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(90);
    v.push(20);
    v.push(50);
    println!("{:?}", v);
}`,
    options: [
      `(90, 20, 50)`,
      `[90, 20]`,
      `[50, 20, 90]`,
      `[90, 20, 50]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [90, 20, 50].",
  },
  {
    id: 857,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 33);
    m.insert("other", 69);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `32`,
      `-33`,
      `0`,
      `33`,
    ],
    correct: 3,
    explanation: "get برای کلید «b» Some(&۳۳) می‌دهد و با unwrap و * مقدار ۳۳ چاپ می‌شود.",
  },
  {
    id: 858,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "apple" < "banana");
}`,
    options: [
      `true`,
      `1`,
      `خطای کامپایل می‌شود`,
      `false`,
    ],
    correct: 0,
    explanation: "مقایسه رشته‌ها بایتی و لغت‌نامه‌ای است؛ حروف بزرگ کد کوچک‌تری دارند و نتیجه true می‌شود.",
  },
  {
    id: 859,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>6}|", 123);
}`,
    options: [
      `   123|`,
      `    123|`,
      `123   |`,
      `123|`,
    ],
    correct: 0,
    explanation: "راست‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 860,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "rust", "iron");
}`,
    options: [
      `rust iron`,
      `{1} {0}`,
      `RUST IRON`,
      `ironrust`,
    ],
    correct: 0,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «rust iron».",
  },
  {
    id: 861,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 6;
    {
        let x = x + 8;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 6
outer 6`,
      `inner 14
outer 14`,
      `outer 6
inner 14`,
      `inner 14
outer 6`,
    ],
    correct: 3,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۴ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۶ باقی می‌ماند.",
  },
  {
    id: 862,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 2 + 2 * 3);
}`,
    options: [
      `-8`,
      `8`,
      `16`,
      `12`,
    ],
    correct: 1,
    explanation: "اولویت ضرب بالاتر است: ۲×۳ = ۶ و بعد جمع با ۲ می‌شود ۸.",
  },
  {
    id: 863,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(4).map(|x| x * 5);
    println!("{}", r.unwrap());
}`,
    options: [
      `20`,
      `0`,
      `22`,
      `-20`,
    ],
    correct: 0,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۴ ضربدر ۵ برابر ۲۰ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 864,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["z", "x", "y", "y", "x", "x"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `1`,
      `-3`,
      `3`,
      `5`,
    ],
    correct: 2,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 865,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(10).map(|x| x * 4);
    println!("{}", r.unwrap());
}`,
    options: [
      `39`,
      `-40`,
      `40`,
      `10`,
    ],
    correct: 2,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۱۰ ضربدر ۴ برابر ۴۰ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 866,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 23;
    let f = |x| x + n;
    println!("{}", f(9));
}`,
    options: [
      `9`,
      `32`,
      `-32`,
      `207`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۲۳ را از محیط می‌گیرد؛ برای ورودی ۹ خروجی ۳۲ می‌شود.",
  },
  {
    id: 867,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 20 / 9);
}`,
    options: [
      `0`,
      `4`,
      `2`,
      `3`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۲۰ تقسیم بر ۹ می‌شود ۲ باقیمانده ۲.",
  },
  {
    id: 868,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 29 % 2);
}`,
    options: [
      `-1`,
      `2`,
      `3`,
      `1`,
    ],
    correct: 3,
    explanation: "باقیمانده تقسیم ۲۹ بر ۲ برابر ۱ است.",
  },
  {
    id: 869,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "test.txt".ends_with(".rs"));
}`,
    options: [
      `0`,
      `true`,
      `خطای کامپایل می‌شود`,
      `false`,
    ],
    correct: 3,
    explanation: "متدهای starts_with و ends_with بررسی پیشوند/پسوند هستند و false برمی‌گردانند.",
  },
  {
    id: 870,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 19 <= 14);
}`,
    options: [
      `false`,
      `true`,
      `خطای کامپایل می‌شود`,
      `0`,
    ],
    correct: 0,
    explanation: "مقایسه ۱۹ <= ۱۴ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 871,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (6 + 6) * 6);
}`,
    options: [
      `42`,
      `71`,
      `73`,
      `72`,
    ],
    correct: 3,
    explanation: "پرانتز اول اجرا می‌شود: ۱۲ ضربدر ۶ برابر ۷۲ است.",
  },
  {
    id: 872,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 1114 as u8);
}`,
    options: [
      `90`,
      `255`,
      `91`,
      `859`,
    ],
    correct: 0,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۱۱۱۴ در قالب u8 به‌صورت ۱۱۱۴ % ۲۵۶ = ۹۰ ذخیره می‌شود.",
  },
  {
    id: 873,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'p' as u32);
}`,
    options: [
      `65`,
      `56`,
      `112`,
      `114`,
    ],
    correct: 2,
    explanation: "کد یونیکد کاراکتر «p» برابر ۱۱۲ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 874,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (3, 4);
    println!("{}", a * b + a);
}`,
    options: [
      `13`,
      `16`,
      `15`,
      `7`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۳ و b = ۴؛ پس ۳×۴ + ۳ = ۱۵.",
  },
  {
    id: 875,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(17));
}`,
    options: [
      `255`,
      `11`,
      `267`,
      `17`,
    ],
    correct: 1,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۶۷ فقط ۱۱ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 876,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![19, 12, 9, 29];
    println!("{}", v.contains(&29));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `true`,
      `1`,
    ],
    correct: 2,
    explanation: "عدد ۲۹ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 877,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![38, 28, 49];
    println!("{}", v[1]);
}`,
    options: [
      `30`,
      `29`,
      `14`,
      `28`,
    ],
    correct: 3,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۱] عنصر ۲-ام لیست یعنی ۲۸ است.",
  },
  {
    id: 878,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![54, 94, 96];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `192`,
      `48`,
      `94`,
      `96`,
    ],
    correct: 3,
    explanation: "pop آخرین عنصر یعنی ۹۶ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 879,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("c", 1);
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("b", 1);
    println!("{}", m.len());
}`,
    options: [
      `1`,
      `3`,
      `4`,
      `6`,
    ],
    correct: 1,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 880,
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
    let p = Point::new(2, 11);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `31`,
      `29`,
      `0`,
      `32`,
    ],
    correct: 0,
    explanation: "p.x = ۲ و p.y = ۱۱؛ ترکیب خواسته‌شده ۳۱ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 881,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(6).unwrap());
}`,
    options: [
      `3`,
      `8`,
      `6`,
      `12`,
    ],
    correct: 2,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۶ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 882,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=4 {
        for j in 1..=2 {
            s += i * j;
        }
    }
    println!("{}", s);
}`,
    options: [
      `-30`,
      `28`,
      `29`,
      `30`,
    ],
    correct: 3,
    explanation: "حلقه بیرونی ۴ بار و درونی ۲ بار اجرا می‌شود؛ جمع حاصل‌ضرب‌ها برابر ۳۰ است.",
  },
  {
    id: 883,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 12, B = 18, C = 27 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `36`,
      `17`,
      `20`,
      `18`,
    ],
    correct: 3,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۸ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 884,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'X' as u32);
}`,
    options: [
      `65`,
      `88`,
      `-88`,
      `44`,
    ],
    correct: 1,
    explanation: "کد یونیکد کاراکتر «X» برابر ۸۸ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 885,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rustacean";
    println!("{}", &s[1..3]);
}`,
    options: [
      `us`,
      `ust`,
      `st`,
      `rustacean`,
    ],
    correct: 0,
    explanation: "برش [۱..۳] از ایندکس ۱ شروع و قبل از ۳ تمام می‌شود؛ نتیجه «us» است.",
  },
  {
    id: 886,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (5 + 3) * 5);
}`,
    options: [
      `42`,
      `40`,
      `39`,
      `41`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۸ ضربدر ۵ برابر ۴۰ است.",
  },
  {
    id: 887,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 7;
    {
        let x = x + 9;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `outer 7
inner 16`,
      `inner 16
outer 7`,
      `inner 16
outer 16`,
      `inner 7
outer 7`,
    ],
    correct: 1,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۶ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۷ باقی می‌ماند.",
  },
  {
    id: 888,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 12, B = 14, C = 24 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `28`,
      `14`,
      `-14`,
      `0`,
    ],
    correct: 1,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۴ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 889,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (6, 2);
    println!("{}", r);
}`,
    options: [
      `0`,
      `4`,
      `10`,
      `8`,
    ],
    correct: 3,
    explanation: "کلوژر بلافاصله با ورودی‌های ۶ و ۲ فراخوانی شده و ۸ می‌دهد.",
  },
  {
    id: 890,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "yo".repeat(2));
}`,
    options: [
      `yoyoyo`,
      `yoyo`,
      `yo yo`,
      `yo2`,
    ],
    correct: 1,
    explanation: "repeat رشته را ۲ بار پشت‌سرهم تکرار می‌کند و «yoyo» می‌سازد.",
  },
  {
    id: 891,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (2, 12));
}`,
    options: [
      `(12, 2)`,
      `2 12`,
      `(2, 12)`,
      `(2,12)`,
    ],
    correct: 2,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (2, 12) است نه حالت بدون فاصله.",
  },
  {
    id: 892,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["z", "z", "x", "x", "y", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["z"]);
}`,
    options: [
      `3`,
      `6`,
      `4`,
      `5`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «z» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 893,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![4, 41, 97, 16];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[4, 16]`,
      `[16, 97, 41, 4]`,
      `[4, 16, 41, 97]`,
      `[4, 41, 97, 16]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [4, 16, 41, 97] می‌شود.",
  },
  {
    id: 894,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 33 / 4);
}`,
    options: [
      `9`,
      `8`,
      `16`,
      `10`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۳۳ تقسیم بر ۴ می‌شود ۸ باقیمانده ۱.",
  },
  {
    id: 895,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 4;
    x += 6;
    x -= 3;
    println!("{}", x);
}`,
    options: [
      `8`,
      `7`,
      `6`,
      `9`,
    ],
    correct: 1,
    explanation: "ترتیب اجرا: ۴ + ۶ = ۱۰ و سپس منها ی ۳ می‌شود ۷.",
  },
  {
    id: 896,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (4, 1);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `8`,
      `2`,
      `4 1`,
      `1 4`,
    ],
    correct: 3,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۱ و ۴ است.",
  },
  {
    id: 897,
    topic: "Option و Result",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", Some(30).unwrap());
}`,
    options: [
      `0`,
      `32`,
      `60`,
      `30`,
    ],
    correct: 3,
    explanation: "unwrap مقدار داخل Some را بیرون می‌کشد؛ پس ۳۰ چاپ می‌شود (روی None پانیک می‌کند).",
  },
  {
    id: 898,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(8);
    println!("{}", opt.unwrap_or(36));
}`,
    options: [
      `0`,
      `10`,
      `8`,
      `-8`,
    ],
    correct: 2,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۸) داریم همان ۸ چاپ می‌شود.",
  },
  {
    id: 899,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 698 as u8);
}`,
    options: [
      `187`,
      `255`,
      `186`,
      `184`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۶۹۸ در قالب u8 به‌صورت ۶۹۸ % ۲۵۶ = ۱۸۶ ذخیره می‌شود.",
  },
  {
    id: 900,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (9, 3);
    println!("{}", r);
}`,
    options: [
      `6`,
      `10`,
      `12`,
      `0`,
    ],
    correct: 2,
    explanation: "کلوژر بلافاصله با ورودی‌های ۹ و ۳ فراخوانی شده و ۱۲ می‌دهد.",
  },
];
