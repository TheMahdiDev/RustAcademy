import type { QuizQuestion } from "@/data/types";

/** بخش ۷ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch7: QuizQuestion[] = [
  {
    id: 601,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 5;
    {
        let x = x + 4;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `outer 5
inner 9`,
      `inner 5
outer 5`,
      `inner 9
outer 9`,
      `inner 9
outer 5`,
    ],
    correct: 3,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۹ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۵ باقی می‌ماند.",
  },
  {
    id: 602,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x *= 6;
    x += 9;
    println!("{}", x);
}`,
    options: [
      `0`,
      `39`,
      `40`,
      `30`,
    ],
    correct: 1,
    explanation: "x اول ۳۰ و بعد با جمع ۹ می‌شود ۳۹.",
  },
  {
    id: 603,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![92, 31, 70];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `70`,
      `71`,
      `68`,
      `35`,
    ],
    correct: 0,
    explanation: "pop آخرین عنصر یعنی ۷۰ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 604,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<6}|", 999);
}`,
    options: [
      `999   |`,
      `999    |`,
      `   999|`,
      `999|`,
    ],
    correct: 0,
    explanation: "چپ‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 605,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 27 % 7);
}`,
    options: [
      `6`,
      `3`,
      `5`,
      `-6`,
    ],
    correct: 0,
    explanation: "باقیمانده تقسیم ۲۷ بر ۷ برابر ۶ است.",
  },
  {
    id: 606,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", [9i32; 3]);
}`,
    options: [
      `[9, 9, 9, 9]`,
      `[9]`,
      `[9, 9, 9]`,
      `9`,
    ],
    correct: 2,
    explanation: "آرایه تکراری n عنصر یکسان می‌سازد و Debug آن با کاما و فاصله چاپ می‌شود: [9, 9, 9].",
  },
  {
    id: 607,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![10, 18, 8, 2];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(18)`,
      `18`,
      `None`,
      `Some(19)`,
    ],
    correct: 0,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۱۸) است.",
  },
  {
    id: 608,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rustacean";
    println!("{}", &s[3..]);
}`,
    options: [
      `a`,
      `tacean`,
      `rustacean`,
      `rus`,
    ],
    correct: 1,
    explanation: "بازه باز «..» از ۳ تا انتها یعنی «tacean» را می‌دهد.",
  },
  {
    id: 609,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 18;
    let f = |x| x + n;
    println!("{}", f(9));
}`,
    options: [
      `9`,
      `29`,
      `27`,
      `28`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۱۸ را از محیط می‌گیرد؛ برای ورودی ۹ خروجی ۲۷ می‌شود.",
  },
  {
    id: 610,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 12, B = 16, C = 20 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `15`,
      `14`,
      `16`,
      `0`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۶ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 611,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 2;
    x += 5;
    x -= 3;
    println!("{}", x);
}`,
    options: [
      `8`,
      `3`,
      `4`,
      `6`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۲ + ۵ = ۷ و سپس منها ی ۳ می‌شود ۴.",
  },
  {
    id: 612,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let c = (1..=15).filter(|x| x % 5 == 0).count();
    println!("{}", c);
}`,
    options: [
      `6`,
      `0`,
      `4`,
      `3`,
    ],
    correct: 3,
    explanation: "تعداد مضارب ۵ در بازه ۱ تا ۱۵ برابر ۳ است.",
  },
  {
    id: 613,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4 + 3 * 6);
}`,
    options: [
      `22`,
      `42`,
      `20`,
      `21`,
    ],
    correct: 0,
    explanation: "اولویت ضرب بالاتر است: ۳×۶ = ۱۸ و بعد جمع با ۴ می‌شود ۲۲.",
  },
  {
    id: 614,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let r: i32 = (1..=4).fold(1, |a, b| a * b);
    println!("{}", r);
}`,
    options: [
      `48`,
      `24`,
      `0`,
      `23`,
    ],
    correct: 1,
    explanation: "fold مقدار اولیه را با هر عنصر ترکیب می‌کند؛ نتیجه نهایی ۲۴ است.",
  },
  {
    id: 615,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 9;
    let x = N * 4;
    println!("{}", x);
}`,
    options: [
      `38`,
      `13`,
      `36`,
      `-36`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۹ است و در ضرب ۴ حاصل ۳۶ چاپ می‌شود.",
  },
  {
    id: 616,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 3;
        if c > 30 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `30`,
      `16`,
      `34`,
      `33`,
    ],
    correct: 3,
    explanation: "حلقه با گام ۳ جلو می‌رود و اولین مقدار بیشتر از ۳۰ یعنی ۳۳ با break برگردانده می‌شود.",
  },
  {
    id: 617,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 5;
    let x = N * 6;
    println!("{}", x);
}`,
    options: [
      `28`,
      `11`,
      `30`,
      `29`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۵ است و در ضرب ۶ حاصل ۳۰ چاپ می‌شود.",
  },
  {
    id: 618,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[0..3]);
}`,
    options: [
      `ang`,
      `language`,
      `lang`,
      `lan`,
    ],
    correct: 3,
    explanation: "برش [۰..۳] از ایندکس ۰ شروع و قبل از ۳ تمام می‌شود؛ نتیجه «lan» است.",
  },
  {
    id: 619,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 10;
    let msg = if x >= 25 { "yes" } else { "no" };
    println!("{}", msg);
}`,
    options: [
      `10`,
      `no`,
      `NO`,
      `yesno`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۱۰ برقرار نیست پس «no» انتخاب می‌شود.",
  },
  {
    id: 620,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 9;
    let x = N * 9;
    println!("{}", x);
}`,
    options: [
      `83`,
      `79`,
      `81`,
      `82`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۹ است و در ضرب ۹ حاصل ۸۱ چاپ می‌شود.",
  },
  {
    id: 621,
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
    let p = Point::new(7, 6);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `76`,
      `74`,
      `75`,
      `38`,
    ],
    correct: 0,
    explanation: "p.x = ۷ و p.y = ۶؛ ترکیب خواسته‌شده ۷۶ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 622,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![72, 18, 10];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[72, 18, 10]`,
      `[10, 18, 72]`,
      `[10, 18]`,
      `]27 ,81 ,01[`,
    ],
    correct: 1,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [10, 18, 72] می‌شود.",
  },
  {
    id: 623,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..19).step_by(5).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 5, 10, 15]`,
      `[5, 10, 15]`,
      `[0, 5, 10, 15, 19]`,
      `[1, 6, 11, 16]`,
    ],
    correct: 0,
    explanation: "step_by از صفر با گام ۵ جلو می‌رود و از ۱۹ عبور نمی‌کند؛ نتیجه [0, 5, 10, 15] است.",
  },
  {
    id: 624,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (11, 8);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 11 y = 8`,
      `other`,
      `y = 8`,
      `x = 11`,
    ],
    correct: 1,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 625,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (5..=9).sum();
    println!("{}", s);
}`,
    options: [
      `35`,
      `17`,
      `33`,
      `70`,
    ],
    correct: 0,
    explanation: "جمع بازه ۵ تا ۹ (شامل دو سر) برابر ۳۵ است.",
  },
  {
    id: 626,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 46);
}`,
    options: [
      `46`,
      `046`,
      `640`,
      ` 46`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 046 است.",
  },
  {
    id: 627,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (13, 4);
    println!("{}", a * b + a);
}`,
    options: [
      `66`,
      `65`,
      `67`,
      `32`,
    ],
    correct: 1,
    explanation: "باز کردن تاپل: a = ۱۳ و b = ۴؛ پس ۱۳×۴ + ۱۳ = ۶۵.",
  },
  {
    id: 628,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 40);
    m.insert("other", 87);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `41`,
      `42`,
      `20`,
      `40`,
    ],
    correct: 3,
    explanation: "get برای کلید «x» Some(&۴۰) می‌دهد و با unwrap و * مقدار ۴۰ چاپ می‌شود.",
  },
  {
    id: 629,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5 / 2);
}`,
    options: [
      `3`,
      `4`,
      `2`,
      `1`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۵ تقسیم بر ۲ می‌شود ۲ باقیمانده ۱.",
  },
  {
    id: 630,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (3 + 7) * 4);
}`,
    options: [
      `39`,
      `40`,
      `19`,
      `-40`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۱۰ ضربدر ۴ برابر ۴۰ است.",
  },
  {
    id: 631,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", 250u8.checked_add(10));
}`,
    options: [
      `None`,
      `0`,
      `Some(260)`,
      `Some(255)`,
    ],
    correct: 0,
    explanation: "checked_add در سرریز به‌جای مقدار، None برمی‌گرداند و خروجی Debug آن None است.",
  },
  {
    id: 632,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (2, 5);
    println!("{}", r);
}`,
    options: [
      `3`,
      `14`,
      `9`,
      `7`,
    ],
    correct: 3,
    explanation: "کلوژر بلافاصله با ورودی‌های ۲ و ۵ فراخوانی شده و ۷ می‌دهد.",
  },
  {
    id: 633,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<(i32, &str)> = (1..=3).zip(["y", "z", "x"]).collect();
    println!("{:?}", v);
}`,
    options: [
      `[(1, "Y"), (2, "Z"), (3, "X")]`,
      `[(0, "y"), (1, "z"), (2, "x")]`,
      `[(1, "x"), (2, "z"), (3, "y")]`,
      `[(1, "y"), (2, "z"), (3, "x")]`,
    ],
    correct: 3,
    explanation: "zip عناصر دو دنباله را جفت می‌کند؛ اعداد از ۱ شروع شده‌اند و Debug رشته‌ها را با کوتیشن دوبل نشان می‌دهد.",
  },
  {
    id: 634,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![18, 14, 56, 86];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[86, 56, 14, 18]`,
      `[18, 14, 56, 86]`,
      `[14, 18, 56, 86]`,
      `[14, 18]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [14, 18, 56, 86] می‌شود.",
  },
  {
    id: 635,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 343 as u8);
}`,
    options: [
      `0`,
      `89`,
      `87`,
      `343`,
    ],
    correct: 2,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۴۳ در قالب u8 به‌صورت ۳۴۳ % ۲۵۶ = ۸۷ ذخیره می‌شود.",
  },
  {
    id: 636,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (7 + 5) * 4);
}`,
    options: [
      `33`,
      `48`,
      `49`,
      `0`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۱۲ ضربدر ۴ برابر ۴۸ است.",
  },
  {
    id: 637,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 32);
    m.insert("c", 65);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `32`,
      `30`,
      `31`,
      `0`,
    ],
    correct: 0,
    explanation: "get برای کلید «a» Some(&۳۲) می‌دهد و با unwrap و * مقدار ۳۲ چاپ می‌شود.",
  },
  {
    id: 638,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..14 {
        if i % 2 == 0 {
            continue;
        }
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `91`,
      `98`,
      `49`,
      `48`,
    ],
    correct: 2,
    explanation: "continue اعداد زوج را رد می‌کند؛ پس فقط فردهای کمتر از ۱۴ جمع می‌شوند و حاصل ۴۹ است.",
  },
  {
    id: 639,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a * b (9, 4);
    println!("{}", r);
}`,
    options: [
      `36`,
      `-36`,
      `34`,
      `72`,
    ],
    correct: 0,
    explanation: "کلوژر بلافاصله با ورودی‌های ۹ و ۴ فراخوانی شده و ۳۶ می‌دهد.",
  },
  {
    id: 640,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 10 >= 20);
}`,
    options: [
      `true`,
      `خطای کامپایل می‌شود`,
      `0`,
      `false`,
    ],
    correct: 3,
    explanation: "مقایسه ۱۰ >= ۲۰ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 641,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(22));
}`,
    options: [
      `23`,
      `22`,
      `11`,
      `0`,
    ],
    correct: 1,
    explanation: "روی None مقدار پیش‌فرض ۲۲ برگردانده می‌شود.",
  },
  {
    id: 642,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 5;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `5`,
      `odd`,
      `evenodd`,
      `ODD`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۵ برقرار نیست پس «odd» انتخاب می‌شود.",
  },
  {
    id: 643,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 123);
}`,
    options: [
      `23`,
      `321`,
      `123`,
      `123 `,
    ],
    correct: 2,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 123 است.",
  },
  {
    id: 644,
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
    let r = Rect { w: 11, h: 11 };
    println!("{}", r.area());
}`,
    options: [
      `119`,
      `121`,
      `0`,
      `122`,
    ],
    correct: 1,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۱×۱۱ = ۱۲۱.",
  },
  {
    id: 645,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 22, 14);
    println!("{}", msg);
}`,
    options: [
      `41-22`,
      `36`,
      `22-14`,
      `14-22`,
    ],
    correct: 2,
    explanation: "format! جای‌نگهدار اول برای ۲۲ و دوم برای ۱۴ است؛ با خط تیره بین‌شان «22-14» ساخته می‌شود.",
  },
  {
    id: 646,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "crab";
    println!("{}", s.chars().nth(0).unwrap());
}`,
    options: [
      `c`,
      `r`,
      `b`,
      `Some(c)`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۰ رشته «crab» کاراکتر «c» است.",
  },
  {
    id: 647,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (9, 14));
}`,
    options: [
      `(14, 9)`,
      `(9,14)`,
      `9 14`,
      `(9, 14)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (9, 14) است نه حالت بدون فاصله.",
  },
  {
    id: 648,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.saturating_add(32));
}`,
    options: [
      `0`,
      `282`,
      `255`,
      `26`,
    ],
    correct: 2,
    explanation: "saturating_add نتیجه را در بیشینه u8 یعنی ۲۵۵ مهار می‌کند و از سرریز چرخشی خبری نیست.",
  },
  {
    id: 649,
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
    let p = Point::new(2, 15);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `17`,
      `70`,
      `30`,
      `35`,
    ],
    correct: 3,
    explanation: "p.x = ۲ و p.y = ۱۵؛ ترکیب خواسته‌شده ۳۵ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 650,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(27));
}`,
    options: [
      `27`,
      `277`,
      `21`,
      `255`,
    ],
    correct: 2,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۷۷ فقط ۲۱ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 651,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(6).map(|x| x * 3);
    println!("{}", r.unwrap());
}`,
    options: [
      `0`,
      `9`,
      `18`,
      `19`,
    ],
    correct: 2,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۶ ضربدر ۳ برابر ۱۸ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 652,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=15).filter(|x| x % 2 == 0).collect();
    println!("{:?}", v);
}`,
    options: [
      `[14, 12, 10, 8, 6, 4, 2]`,
      `(2, 4, 6, 8, 10, 12, 14)`,
      `[2, 4, 6, 8, 10, 12]`,
      `[2, 4, 6, 8, 10, 12, 14]`,
    ],
    correct: 3,
    explanation: "فیلتر مضارب ۲ تا ۱۵ را نگه می‌دارد و collect آن‌ها را وکتور می‌کند: [2, 4, 6, 8, 10, 12, 14].",
  },
  {
    id: 653,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>6}|", 55);
}`,
    options: [
      `    55|`,
      `55    |`,
      `     55|`,
      `55|`,
    ],
    correct: 0,
    explanation: "راست‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 654,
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
    let r = Rect { w: 8, h: 2 };
    println!("{}", r.area());
}`,
    options: [
      `14`,
      `24`,
      `10`,
      `16`,
    ],
    correct: 3,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۸×۲ = ۱۶.",
  },
  {
    id: 655,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (5, 1);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `10`,
      `2`,
      `1 5`,
      `5 1`,
    ],
    correct: 2,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۱ و ۵ است.",
  },
  {
    id: 656,
    topic: "Option و Result",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", Ok::<i32, &str>(10));
}`,
    options: [
      `10`,
      `true`,
      `Err("boom")`,
      `Ok(10)`,
    ],
    correct: 3,
    explanation: "فرمت Debug نتیجه Result را با سازنده‌اش نشان می‌دهد؛ خروجی دقیقاً Ok(10) است.",
  },
  {
    id: 657,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>4}|", 42);
}`,
    options: [
      `42|`,
      `  42|`,
      `   42|`,
      `42  |`,
    ],
    correct: 1,
    explanation: "راست‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 658,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 119);
}`,
    options: [
      `911`,
      `119`,
      `119 `,
      `19`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 119 است.",
  },
  {
    id: 659,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![5, 61, 25, 55];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[55, 25, 61, 5]`,
      `[5, 61, 25, 55]`,
      `[5, 25]`,
      `[5, 25, 55, 61]`,
    ],
    correct: 3,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [5, 25, 55, 61] می‌شود.",
  },
  {
    id: 660,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 9;
    let f = |x| x + n;
    println!("{}", f(8));
}`,
    options: [
      `15`,
      `16`,
      `17`,
      `0`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۹ را از محیط می‌گیرد؛ برای ورودی ۸ خروجی ۱۷ می‌شود.",
  },
  {
    id: 661,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 3;
    {
        let x = x + 8;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 11
outer 11`,
      `inner 11
outer 3`,
      `inner 3
outer 3`,
      `outer 3
inner 11`,
    ],
    correct: 1,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۱ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۳ باقی می‌ماند.",
  },
  {
    id: 662,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "owner";
    println!("{}", s.chars().nth(0).unwrap());
}`,
    options: [
      `o`,
      `w`,
      `Some(o)`,
      `r`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۰ رشته «owner» کاراکتر «o» است.",
  },
  {
    id: 663,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(34));
}`,
    options: [
      `255`,
      `34`,
      `28`,
      `284`,
    ],
    correct: 2,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۸۴ فقط ۲۸ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 664,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (4..=16).sum();
    println!("{}", s);
}`,
    options: [
      `-130`,
      `136`,
      `130`,
      `13`,
    ],
    correct: 2,
    explanation: "جمع بازه ۴ تا ۱۶ (شامل دو سر) برابر ۱۳۰ است.",
  },
  {
    id: 665,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 19;
    let f = |x| x + n;
    println!("{}", f(6));
}`,
    options: [
      `27`,
      `0`,
      `25`,
      `19`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۱۹ را از محیط می‌گیرد؛ برای ورودی ۶ خروجی ۲۵ می‌شود.",
  },
  {
    id: 666,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![60, 14, 32];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[60, 14, 32]`,
      `[32, 14, 60]`,
      `[14, 32, 60]`,
      `[14, 32]`,
    ],
    correct: 2,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [14, 32, 60] می‌شود.",
  },
  {
    id: 667,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 3.pow(5));
}`,
    options: [
      `243`,
      `241`,
      `8`,
      `15`,
    ],
    correct: 0,
    explanation: "متد pow توان می‌گیرد: ۳ به توان ۵ برابر ۲۴۳ است.",
  },
  {
    id: 668,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (9, 3);
    println!("{}", a * b + a);
}`,
    options: [
      `37`,
      `18`,
      `72`,
      `36`,
    ],
    correct: 3,
    explanation: "باز کردن تاپل: a = ۹ و b = ۳؛ پس ۹×۳ + ۹ = ۳۶.",
  },
  {
    id: 669,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 5 < 2);
}`,
    options: [
      `true`,
      `0`,
      `false`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 2,
    explanation: "مقایسه ۵ < ۲ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 670,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('g' as u8 + 3) as char);
}`,
    options: [
      `j`,
      `k`,
      `i`,
      `J`,
    ],
    correct: 0,
    explanation: "کد کاراکتر «g» برابر ۷مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «j» چاپ می‌شود.",
  },
  {
    id: 671,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 19;
    let f = |x| x + n;
    println!("{}", f(3));
}`,
    options: [
      `19`,
      `22`,
      `24`,
      `-22`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۱۹ را از محیط می‌گیرد؛ برای ورودی ۳ خروجی ۲۲ می‌شود.",
  },
  {
    id: 672,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[3..8]);
}`,
    options: [
      `uage`,
      `language`,
      `guage`,
      `GUAGE`,
    ],
    correct: 2,
    explanation: "برش [۳..۸] از ایندکس ۳ شروع و قبل از ۸ تمام می‌شود؛ نتیجه «guage» است.",
  },
  {
    id: 673,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 8;
    {
        let x = x + 7;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `outer 8
inner 15`,
      `inner 15
outer 15`,
      `inner 15
outer 8`,
      `inner 8
outer 8`,
    ],
    correct: 2,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۵ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۸ باقی می‌ماند.",
  },
  {
    id: 674,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (2, 4);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 2 y = 4`,
      `other`,
      `x = 2`,
      `y = 4`,
    ],
    correct: 1,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 675,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 2;
    match n {
        0..=3 => println!("low"),
        4..=7 => println!("mid"),
        _ => println!("high"),
    }
}`,
    options: [
      `low`,
      `mid`,
      `LOW`,
      `high`,
    ],
    correct: 0,
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۲ در بازه «low» قرار می‌گیرد.",
  },
  {
    id: 676,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('d' as u8 + 3) as char);
}`,
    options: [
      `G`,
      `g`,
      `f`,
      `h`,
    ],
    correct: 1,
    explanation: "کد کاراکتر «d» برابر ۴مین حرف است؛ با افزودن ۳ واحد و تبدیل به char کاراکتر «g» چاپ می‌شود.",
  },
  {
    id: 677,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 2;
        b * 3
    };
    println!("{}", a);
}`,
    options: [
      `6`,
      `3`,
      `5`,
      `0`,
    ],
    correct: 0,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۳ یعنی ۶ به a اختصاص می‌یابد.",
  },
  {
    id: 678,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 11;
    let x = N * 4;
    println!("{}", x);
}`,
    options: [
      `15`,
      `0`,
      `22`,
      `44`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۱۱ است و در ضرب ۴ حاصل ۴۴ چاپ می‌شود.",
  },
  {
    id: 679,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 18 >= 17);
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `false`,
      `true`,
      `1`,
    ],
    correct: 2,
    explanation: "مقایسه ۱۸ >= ۱۷ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 680,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 9, B = 13, C = 21 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `12`,
      `0`,
      `13`,
      `15`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۳ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 681,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "x,,y,,".split(',').count());
}`,
    options: [
      `4`,
      `3`,
      `10`,
      `5`,
    ],
    correct: 3,
    explanation: "split حتی بخش خالی بین جداکننده‌های کنار هم را هم یک قطعه می‌شمارد؛ تعداد قطعه‌ها ۵ است.",
  },
  {
    id: 682,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -9 / 4);
}`,
    options: [
      `-13`,
      `-1`,
      `0`,
      `-2`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۹ بر ۴ می‌شود -۲ نه گرد به پایین.",
  },
  {
    id: 683,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `2`,
      `4`,
      `3`,
      `0`,
    ],
    correct: 2,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 684,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(8).map(|x| x * 3);
    println!("{}", r.unwrap());
}`,
    options: [
      `12`,
      `24`,
      `11`,
      `26`,
    ],
    correct: 1,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۸ ضربدر ۳ برابر ۲۴ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 685,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn sum_to(n: u32) -> u32 {
    if n == 0 {
        return 0;
    }
    n + sum_to(n - 1)
}

fn main() {
    println!("{}", sum_to(12));
}`,
    options: [
      `77`,
      `80`,
      `78`,
      `144`,
    ],
    correct: 2,
    explanation: "تابع بازگشتی اعداد ۱۲ تا ۱ را جمع می‌کند و حاصل ۷۸ است.",
  },
  {
    id: 686,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![3, 18, 33, 39];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `Some(4)`,
      `Some(3)`,
      `3`,
      `None`,
    ],
    correct: 1,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۳) است.",
  },
  {
    id: 687,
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
    let r = Rect { w: 13, h: 4 };
    println!("{}", r.area());
}`,
    options: [
      `52`,
      `65`,
      `26`,
      `54`,
    ],
    correct: 0,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۳×۴ = ۵۲.",
  },
  {
    id: 688,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 11);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 2`,
      `y = 11`,
      `x = 2 y = 11`,
      `other`,
    ],
    correct: 1,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۱۱ را می‌گیرد و «y = ۱۱» چاپ می‌شود.",
  },
  {
    id: 689,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -16 / 5);
}`,
    options: [
      `-2`,
      `-3`,
      `-21`,
      `-6`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۱۶ بر ۵ می‌شود -۳ نه گرد به پایین.",
  },
  {
    id: 690,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (3, 6));
}`,
    options: [
      `(3, 6)`,
      `(3,6)`,
      `(6, 3)`,
      `3 6`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (3, 6) است نه حالت بدون فاصله.",
  },
  {
    id: 691,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..14).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[3, 6, 9, 12]`,
      `[0, 3, 6, 9, 12, 14]`,
      `[1, 4, 7, 10, 13]`,
      `[0, 3, 6, 9, 12]`,
    ],
    correct: 3,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۱۴ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9, 12] است.",
  },
  {
    id: 692,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 3;
    {
        let x = x + 5;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 3
outer 3`,
      `inner 8
outer 3`,
      `outer 3
inner 8`,
      `inner 8
outer 8`,
    ],
    correct: 1,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۸ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۳ باقی می‌ماند.",
  },
  {
    id: 693,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 83684;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `5`,
      `58`,
      `29`,
      `30`,
    ],
    correct: 2,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۸۳۶۸۴ برابر ۲۹ است.",
  },
  {
    id: 694,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 2;
    x += 2;
    x -= 1;
    println!("{}", x);
}`,
    options: [
      `0`,
      `1`,
      `3`,
      `-3`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۲ + ۲ = ۴ و سپس منها ی ۱ می‌شود ۳.",
  },
  {
    id: 695,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (2, 8);
    println!("{}", a * b + a);
}`,
    options: [
      `18`,
      `9`,
      `16`,
      `10`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۲ و b = ۸؛ پس ۲×۸ + ۲ = ۱۸.",
  },
  {
    id: 696,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 6;
        b * 8
    };
    println!("{}", a);
}`,
    options: [
      `50`,
      `14`,
      `46`,
      `48`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۸ یعنی ۴۸ به a اختصاص می‌یابد.",
  },
  {
    id: 697,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (5, 2);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `2 5`,
      `5 2`,
      `4`,
      `10`,
    ],
    correct: 0,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۲ و ۵ است.",
  },
  {
    id: 698,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (2, 9);
    println!("{}", r);
}`,
    options: [
      `9`,
      `13`,
      `-7`,
      `11`,
    ],
    correct: 3,
    explanation: "کلوژر بلافاصله با ورودی‌های ۲ و ۹ فراخوانی شده و ۱۱ می‌دهد.",
  },
  {
    id: 699,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 3, B = 5, C = 15 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `5`,
      `1`,
      `7`,
      `0`,
    ],
    correct: 0,
    explanation: "با تعیین صریح مقادیر، B برابر ۵ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 700,
    topic: "توابع و بازگشت",
    difficulty: "medium",
    code: `fn fact(n: u32) -> u32 {
    if n <= 1 {
        return 1;
    }
    n * fact(n - 1)
}

fn main() {
    println!("{}", fact(4));
}`,
    options: [
      `48`,
      `10`,
      `24`,
      `22`,
    ],
    correct: 2,
    explanation: "بازگشت ضرب‌های ۴ تا ۱ را جمع می‌کند: ۴! برابر ۲۴ است.",
  },
];
