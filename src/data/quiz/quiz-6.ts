import type { QuizQuestion } from "@/data/types";

/** بخش ۶ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch6: QuizQuestion[] = [
  {
    id: 501,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=3 {
        for j in 1..=2 {
            s += i * j;
        }
    }
    println!("{}", s);
}`,
    options: [
      `18`,
      `-18`,
      `36`,
      `19`,
    ],
    correct: 0,
    explanation: "حلقه بیرونی ۳ بار و درونی ۲ بار اجرا می‌شود؛ جمع حاصل‌ضرب‌ها برابر ۱۸ است.",
  },
  {
    id: 502,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 3.pow(4));
}`,
    options: [
      `0`,
      `40`,
      `81`,
      `82`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۳ به توان ۴ برابر ۸۱ است.",
  },
  {
    id: 503,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "iron";
    println!("{}", s.chars().nth(0).unwrap());
}`,
    options: [
      `r`,
      `i`,
      `Some(i)`,
      `n`,
    ],
    correct: 1,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۰ رشته «iron» کاراکتر «i» است.",
  },
  {
    id: 504,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![24, 29, 21];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `21`,
      `0`,
      `19`,
      `22`,
    ],
    correct: 0,
    explanation: "pop آخرین عنصر یعنی ۲۱ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 505,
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
    let p = Point::new(2, 10);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `12`,
      `15`,
      `30`,
      `29`,
    ],
    correct: 2,
    explanation: "p.x = ۲ و p.y = ۱۰؛ ترکیب خواسته‌شده ۳۰ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 506,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![1, 30, 19, 12, 14];
    println!("{}", v.contains(&30));
}`,
    options: [
      `false`,
      `خطای کامپایل می‌شود`,
      `1`,
      `true`,
    ],
    correct: 3,
    explanation: "عدد ۳۰ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 507,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let c = (1..=20).filter(|x| x % 3 == 0).count();
    println!("{}", c);
}`,
    options: [
      `8`,
      `12`,
      `5`,
      `6`,
    ],
    correct: 3,
    explanation: "تعداد مضارب ۳ در بازه ۱ تا ۲۰ برابر ۶ است.",
  },
  {
    id: 508,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(70);
    v.push(80);
    v.push(20);
    println!("{:?}", v);
}`,
    options: [
      `(70, 80, 20)`,
      `[20, 80, 70]`,
      `[70, 80]`,
      `[70, 80, 20]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [70, 80, 20].",
  },
  {
    id: 509,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(39));
}`,
    options: [
      `-39`,
      `41`,
      `38`,
      `39`,
    ],
    correct: 3,
    explanation: "روی None مقدار پیش‌فرض ۳۹ برگردانده می‌شود.",
  },
  {
    id: 510,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn triple(x: i32) -> i32 {
    x * 3
}

fn main() {
    println!("{}", triple(14));
}`,
    options: [
      `43`,
      `16`,
      `42`,
      `40`,
    ],
    correct: 2,
    explanation: "تابع «triple» مقدار ۱۴ را می‌گیرد و بر اساس بدنه‌اش ۴۲ برمی‌گرداند.",
  },
  {
    id: 511,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "hello world".len());
}`,
    options: [
      `9`,
      `11`,
      `13`,
      `0`,
    ],
    correct: 1,
    explanation: "len طول رشته برحسب بایت است؛ جمله با فاصله‌ها ۱۱ بایت می‌شود.",
  },
  {
    id: 512,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 25 / 8);
}`,
    options: [
      `3`,
      `-3`,
      `5`,
      `1`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۲۵ تقسیم بر ۸ می‌شود ۳ باقیمانده ۱.",
  },
  {
    id: 513,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rust";
    println!("{}", s.chars().nth(0).unwrap());
}`,
    options: [
      `r`,
      `Some(r)`,
      `u`,
      `t`,
    ],
    correct: 0,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۰ رشته «rust» کاراکتر «r» است.",
  },
  {
    id: 514,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(12).map(|x| x * 2);
    println!("{}", r.unwrap());
}`,
    options: [
      `24`,
      `22`,
      `0`,
      `48`,
    ],
    correct: 0,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۱۲ ضربدر ۲ برابر ۲۴ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 515,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[5..8]);
}`,
    options: [
      `ope`,
      `per`,
      `developer`,
      `oper`,
    ],
    correct: 0,
    explanation: "برش [۵..۸] از ایندکس ۵ شروع و قبل از ۸ تمام می‌شود؛ نتیجه «ope» است.",
  },
  {
    id: 516,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 7 < 3);
}`,
    options: [
      `خطای کامپایل می‌شود`,
      `true`,
      `false`,
      `0`,
    ],
    correct: 2,
    explanation: "مقایسه ۷ < ۳ مقدار false می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 517,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 14 > 10);
}`,
    options: [
      `true`,
      `false`,
      `خطای کامپایل می‌شود`,
      `1`,
    ],
    correct: 0,
    explanation: "مقایسه ۱۴ > ۱۰ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 518,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let s = (1..=5)
        .map(|i| i.to_string())
        .collect::<Vec<String>>()
        .join("-");
    println!("{}", s);
}`,
    options: [
      `0-1-2-3-4`,
      `1-2-3-4-5`,
      `5-4-3-2-1`,
      `12345`,
    ],
    correct: 1,
    explanation: "هر عدد به رشته تبدیل و با خط تیره join می‌شود؛ خروجی «1-2-3-4-5» است.",
  },
  {
    id: 519,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 9;
    x += 6;
    x -= 5;
    println!("{}", x);
}`,
    options: [
      `8`,
      `9`,
      `5`,
      `10`,
    ],
    correct: 3,
    explanation: "ترتیب اجرا: ۹ + ۶ = ۱۵ و سپس منها ی ۵ می‌شود ۱۰.",
  },
  {
    id: 520,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[4..]);
}`,
    options: [
      `a`,
      `uage`,
      `lang`,
      `language`,
    ],
    correct: 1,
    explanation: "بازه باز «..» از ۴ تا انتها یعنی «uage» را می‌دهد.",
  },
  {
    id: 521,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 9;
    x += 3;
    x -= 3;
    println!("{}", x);
}`,
    options: [
      `7`,
      `-9`,
      `9`,
      `18`,
    ],
    correct: 2,
    explanation: "ترتیب اجرا: ۹ + ۳ = ۱۲ و سپس منها ی ۳ می‌شود ۹.",
  },
  {
    id: 522,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![69, 65, 26];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `25`,
      `26`,
      `-26`,
      `27`,
    ],
    correct: 1,
    explanation: "pop آخرین عنصر یعنی ۲۶ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 523,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "owner";
    println!("{}", s.chars().nth(1).unwrap());
}`,
    options: [
      `r`,
      `o`,
      `Some(w)`,
      `w`,
    ],
    correct: 3,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۱ رشته «owner» کاراکتر «w» است.",
  },
  {
    id: 524,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 24 / 5);
}`,
    options: [
      `3`,
      `2`,
      `4`,
      `6`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۲۴ تقسیم بر ۵ می‌شود ۴ باقیمانده ۴.",
  },
  {
    id: 525,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let p: u32 = (1..=7).product();
    println!("{}", p);
}`,
    options: [
      `49`,
      `5040`,
      `-5040`,
      `0`,
    ],
    correct: 1,
    explanation: "product عناصر بازه ۱ تا ۷ را ضرب می‌کند: ۵۰۴۰.",
  },
  {
    id: 526,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (7 + 7) * 6);
}`,
    options: [
      `86`,
      `-84`,
      `84`,
      `20`,
    ],
    correct: 2,
    explanation: "پرانتز اول اجرا می‌شود: ۱۴ ضربدر ۶ برابر ۸۴ است.",
  },
  {
    id: 527,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "rustacean";
    println!("{}", &s[4..]);
}`,
    options: [
      `rust`,
      `c`,
      `rustacean`,
      `acean`,
    ],
    correct: 3,
    explanation: "بازه باز «..» از ۴ تا انتها یعنی «acean» را می‌دهد.",
  },
  {
    id: 528,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (9, 8);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `9 8`,
      `18`,
      `16`,
      `8 9`,
    ],
    correct: 3,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۸ و ۹ است.",
  },
  {
    id: 529,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (8, 9);
    println!("{}", a * b + a);
}`,
    options: [
      `72`,
      `81`,
      `80`,
      `82`,
    ],
    correct: 2,
    explanation: "باز کردن تاپل: a = ۸ و b = ۹؛ پس ۸×۹ + ۸ = ۸۰.",
  },
  {
    id: 530,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(10);
    match opt {
        Some(x) => println!("{}", x * 2),
        None => println!("0"),
    }
}`,
    options: [
      `20`,
      `0`,
      `Some(20)`,
      `10`,
    ],
    correct: 0,
    explanation: "بازوی Some(x) مقدار ۱۰ را می‌گیرد و ضربدر ۲ یعنی ۲۰ چاپ می‌شود.",
  },
  {
    id: 531,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 7;
    {
        let x = x + 7;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 14
outer 7`,
      `inner 14
outer 14`,
      `outer 7
inner 14`,
      `inner 7
outer 7`,
    ],
    correct: 0,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۴ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۷ باقی می‌ماند.",
  },
  {
    id: 532,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{:?}", 250u8.checked_add(19));
}`,
    options: [
      `None`,
      `0`,
      `Some(255)`,
      `Some(269)`,
    ],
    correct: 0,
    explanation: "checked_add در سرریز به‌جای مقدار، None برمی‌گرداند و خروجی Debug آن None است.",
  },
  {
    id: 533,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let c = (1..=25).filter(|x| x % 4 == 0).count();
    println!("{}", c);
}`,
    options: [
      `5`,
      `6`,
      `8`,
      `7`,
    ],
    correct: 1,
    explanation: "تعداد مضارب ۴ در بازه ۱ تا ۲۵ برابر ۶ است.",
  },
  {
    id: 534,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "programming";
    let n = s.chars().filter(|c| "aeiou".contains(*c)).count();
    println!("{}", n);
}`,
    options: [
      `2`,
      `11`,
      `3`,
      `1`,
    ],
    correct: 2,
    explanation: "فقط حروف صدادار از فیلتر می‌گذرند؛ در «programming» تعداد آن‌ها ۳ است.",
  },
  {
    id: 535,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 15;
    let f = |x| x + n;
    println!("{}", f(9));
}`,
    options: [
      `24`,
      `0`,
      `135`,
      `48`,
    ],
    correct: 0,
    explanation: "کلوژر مقدار n = ۱۵ را از محیط می‌گیرد؛ برای ورودی ۹ خروجی ۲۴ می‌شود.",
  },
  {
    id: 536,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{>5}|", 7);
}`,
    options: [
      `     7|`,
      `7    |`,
      `    7|`,
      `7|`,
    ],
    correct: 2,
    explanation: "راست‌چین در پهنای ۵ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 537,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<7}|", 8);
}`,
    options: [
      `8       |`,
      `      8|`,
      `8|`,
      `8      |`,
    ],
    correct: 3,
    explanation: "چپ‌چین در پهنای ۷ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 538,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<6}|", 42);
}`,
    options: [
      `    42|`,
      `42     |`,
      `42    |`,
      `42|`,
    ],
    correct: 2,
    explanation: "چپ‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 539,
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
    let r = Rect { w: 2, h: 14 };
    println!("{}", r.area());
}`,
    options: [
      `28`,
      `14`,
      `0`,
      `27`,
    ],
    correct: 0,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۲×۱۴ = ۲۸.",
  },
  {
    id: 540,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "ownership";
    println!("{}", &s[2..]);
}`,
    options: [
      `nership`,
      `ow`,
      `ownership`,
      `e`,
    ],
    correct: 0,
    explanation: "بازه باز «..» از ۲ تا انتها یعنی «nership» را می‌دهد.",
  },
  {
    id: 541,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<5}|", 777);
}`,
    options: [
      `  777|`,
      `777  |`,
      `777|`,
      `777   |`,
    ],
    correct: 1,
    explanation: "چپ‌چین در پهنای ۵ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 542,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);
    v.push(40);
    v.push(50);
    v.push(60);
    v.push(70);
    v.pop();
    println!("{}", v.len());
}`,
    options: [
      `6`,
      `5`,
      `12`,
      `0`,
    ],
    correct: 0,
    explanation: "pop از انتها حذف می‌کند؛ با ۷ عنصر و ۱ بار pop طول وکتور ۶ می‌شود.",
  },
  {
    id: 543,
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
    let r = Rect { w: 11, h: 4 };
    println!("{}", r.area());
}`,
    options: [
      `88`,
      `42`,
      `44`,
      `46`,
    ],
    correct: 2,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۱۱×۴ = ۴۴.",
  },
  {
    id: 544,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![13, 23, 47];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `Some(13)`,
      `None`,
      `Some(14)`,
      `13`,
    ],
    correct: 0,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۱۳) است.",
  },
  {
    id: 545,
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
    let p = Point::new(6, 6);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `68`,
      `66`,
      `12`,
      `33`,
    ],
    correct: 1,
    explanation: "p.x = ۶ و p.y = ۶؛ ترکیب خواسته‌شده ۶۶ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 546,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 6;
    let f = |x| x + n;
    println!("{}", f(3));
}`,
    options: [
      `4`,
      `9`,
      `10`,
      `7`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۶ را از محیط می‌گیرد؛ برای ورودی ۳ خروجی ۹ می‌شود.",
  },
  {
    id: 547,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 4);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 10 y = 4`,
      `x = 10`,
      `y = 4`,
      `other`,
    ],
    correct: 2,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۴ را می‌گیرد و «y = ۴» چاپ می‌شود.",
  },
  {
    id: 548,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 6;
    {
        let x = x + 6;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `outer 6
inner 12`,
      `inner 12
outer 6`,
      `inner 6
outer 6`,
      `inner 12
outer 12`,
    ],
    correct: 1,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۲ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۶ باقی می‌ماند.",
  },
  {
    id: 549,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let n = 3;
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
    explanation: "بازه ۰ تا ۳ به low و ۴ تا ۷ به mid می‌رسد؛ مقدار ۳ در بازه «low» قرار می‌گیرد.",
  },
  {
    id: 550,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    println!("{}", &s[4..6]);
}`,
    options: [
      `ag`,
      `ua`,
      `uag`,
      `language`,
    ],
    correct: 1,
    explanation: "برش [۴..۶] از ایندکس ۴ شروع و قبل از ۶ تمام می‌شود؛ نتیجه «ua» است.",
  },
  {
    id: 551,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 13 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `0`,
      `14`,
      `7`,
      `15`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۱۳ یعنی ۱۴ با break برگردانده می‌شود.",
  },
  {
    id: 552,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (6, 3);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 6 y = 3`,
      `other`,
      `x = 6`,
      `y = 3`,
    ],
    correct: 1,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 553,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![79, 52, 9];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `]97 ,25 ,9[`,
      `[9, 52]`,
      `[79, 52, 9]`,
      `[9, 52, 79]`,
    ],
    correct: 3,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [9, 52, 79] می‌شود.",
  },
  {
    id: 554,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 14 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `-21`,
      `21`,
      `14`,
      `10`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۱۴ یعنی ۲۱ با break برگردانده می‌شود.",
  },
  {
    id: 555,
    topic: "توابع و بازگشت",
    difficulty: "hard",
    code: `fn fib(n: u32) -> u32 {
    if n < 2 {
        return n;
    }
    fib(n - 1) + fib(n - 2)
}

fn main() {
    println!("{}", fib(9));
}`,
    options: [
      `34`,
      `21`,
      `55`,
      `36`,
    ],
    correct: 0,
    explanation: "دنباله فیبوناچی از fib(0)=۰ شروع می‌شود؛ fib(۹) برابر ۳۴ است.",
  },
  {
    id: 556,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("d", 1);
    m.insert("b", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `0`,
      `4`,
      `1`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 557,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<4}|", 123);
}`,
    options: [
      `123 |`,
      `123|`,
      `123  |`,
      ` 123|`,
    ],
    correct: 0,
    explanation: "چپ‌چین در پهنای ۴ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 558,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 5;
    let x = N * 4;
    println!("{}", x);
}`,
    options: [
      `-20`,
      `0`,
      `20`,
      `21`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۵ است و در ضرب ۴ حاصل ۲۰ چاپ می‌شود.",
  },
  {
    id: 559,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "wheel".replace("e", "o"));
}`,
    options: [
      `ooooo`,
      `whoel`,
      `wheel`,
      `whool`,
    ],
    correct: 3,
    explanation: "replace همه وقوع‌های «e» را عوض می‌کند نه فقط اولی؛ نتیجه «whool» است.",
  },
  {
    id: 560,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 1);
    m.insert("c", 1);
    m.insert("a", 1);
    m.insert("a", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `0`,
      `1`,
      `6`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۴.",
  },
  {
    id: 561,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 4;
    x *= 3;
    x += 4;
    println!("{}", x);
}`,
    options: [
      `16`,
      `18`,
      `14`,
      `17`,
    ],
    correct: 0,
    explanation: "x اول ۱۲ و بعد با جمع ۴ می‌شود ۱۶.",
  },
  {
    id: 562,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![47, 17, 20];
    println!("{}", v[2]);
}`,
    options: [
      `20`,
      `47`,
      `22`,
      `0`,
    ],
    correct: 0,
    explanation: "اینده‌کس وکتور از صفر شروع می‌شود؛ v[۲] عنصر ۳-ام لیست یعنی ۲۰ است.",
  },
  {
    id: 563,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("x", 33);
    m.insert("y", 82);
    println!("{}", *m.get("x").unwrap());
}`,
    options: [
      `33`,
      `35`,
      `-33`,
      `66`,
    ],
    correct: 0,
    explanation: "get برای کلید «x» Some(&۳۳) می‌دهد و با unwrap و * مقدار ۳۳ چاپ می‌شود.",
  },
  {
    id: 564,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 10);
    m.insert("c", 71);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `0`,
      `10`,
      `11`,
      `9`,
    ],
    correct: 1,
    explanation: "get برای کلید «a» Some(&۱۰) می‌دهد و با unwrap و * مقدار ۱۰ چاپ می‌شود.",
  },
  {
    id: 565,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (6, 4));
}`,
    options: [
      `(6, 4)`,
      `(6,4)`,
      `6 4`,
      `(4, 6)`,
    ],
    correct: 0,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (6, 4) است نه حالت بدون فاصله.",
  },
  {
    id: 566,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let s = (1..=8)
        .map(|i| i.to_string())
        .collect::<Vec<String>>()
        .join("-");
    println!("{}", s);
}`,
    options: [
      `8-7-6-5-4-3-2-1`,
      `0-1-2-3-4-5-6-7`,
      `1-2-3-4-5-6-7-8`,
      `12345678`,
    ],
    correct: 2,
    explanation: "هر عدد به رشته تبدیل و با خط تیره join می‌شود؛ خروجی «1-2-3-4-5-6-7-8» است.",
  },
  {
    id: 567,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "yo".repeat(5));
}`,
    options: [
      `yo yo yo yo yo`,
      `yoyoyoyoyo`,
      `yoyoyoyoyoyo`,
      `yo5`,
    ],
    correct: 1,
    explanation: "repeat رشته را ۵ بار پشت‌سرهم تکرار می‌کند و «yoyoyoyoyo» می‌سازد.",
  },
  {
    id: 568,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 22;
    let f = |x| x + n;
    println!("{}", f(7));
}`,
    options: [
      `58`,
      `29`,
      `-29`,
      `7`,
    ],
    correct: 1,
    explanation: "کلوژر مقدار n = ۲۲ را از محیط می‌گیرد؛ برای ورودی ۷ خروجی ۲۹ می‌شود.",
  },
  {
    id: 569,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 6, 29);
    println!("{}", msg);
}`,
    options: [
      `6-29`,
      `35`,
      `29-6`,
      `92-6`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۶ و دوم برای ۲۹ است؛ با خط تیره بین‌شان «6-29» ساخته می‌شود.",
  },
  {
    id: 570,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 4.pow(2));
}`,
    options: [
      `32`,
      `15`,
      `16`,
      `14`,
    ],
    correct: 2,
    explanation: "متد pow توان می‌گیرد: ۴ به توان ۲ برابر ۱۶ است.",
  },
  {
    id: 571,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 13 / 6);
}`,
    options: [
      `2`,
      `4`,
      `1`,
      `-2`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۱۳ تقسیم بر ۶ می‌شود ۲ باقیمانده ۱.",
  },
  {
    id: 572,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "iterator";
    println!("{}", &s[4..]);
}`,
    options: [
      `iter`,
      `ator`,
      `t`,
      `iterator`,
    ],
    correct: 1,
    explanation: "بازه باز «..» از ۴ تا انتها یعنی «ator» را می‌دهد.",
  },
  {
    id: 573,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![28, 4, 22];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(29)`,
      `Some(28)`,
      `None`,
      `28`,
    ],
    correct: 1,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۲۸) است.",
  },
  {
    id: 574,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 9, B = 11, C = 23 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `10`,
      `11`,
      `5`,
      `9`,
    ],
    correct: 1,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۱ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 575,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 14;
    let x = x as f64 / 2.0;
    println!("{}", x);
}`,
    options: [
      `7 `,
      `7.5`,
      `7.0`,
      `7`,
    ],
    correct: 3,
    explanation: "shadowing با نوع جدید مجاز است؛ حاصل تقسیم ۱۴ بر ۲٫۰ عدد اعشاری ۷ است و Display اعداد صحیح اعشاری را بدون ممیز نشان می‌دهد.",
  },
  {
    id: 576,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 4;
    {
        let x = x + 6;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 4
outer 4`,
      `outer 4
inner 10`,
      `inner 10
outer 10`,
      `inner 10
outer 4`,
    ],
    correct: 3,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۰ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۴ باقی می‌ماند.",
  },
  {
    id: 577,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![49, 39, 79];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `79`,
      `49`,
      `0`,
      `158`,
    ],
    correct: 0,
    explanation: "pop آخرین عنصر یعنی ۷۹ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 578,
    topic: "انواع و تبدیل نوع",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", 250u8.wrapping_add(13));
}`,
    options: [
      `7`,
      `263`,
      `13`,
      `255`,
    ],
    correct: 0,
    explanation: "wrapping_add بیتی می‌چرخد؛ از ۲۶۳ فقط ۷ (باقیمانده بر ۲۵۶) در u8 می‌ماند.",
  },
  {
    id: 579,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 4;
    x += 6;
    x -= 5;
    println!("{}", x);
}`,
    options: [
      `4`,
      `6`,
      `2`,
      `5`,
    ],
    correct: 3,
    explanation: "ترتیب اجرا: ۴ + ۶ = ۱۰ و سپس منها ی ۵ می‌شود ۵.",
  },
  {
    id: 580,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 4;
        if c > 13 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `13`,
      `14`,
      `12`,
      `16`,
    ],
    correct: 3,
    explanation: "حلقه با گام ۴ جلو می‌رود و اولین مقدار بیشتر از ۱۳ یعنی ۱۶ با break برگردانده می‌شود.",
  },
  {
    id: 581,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 11, B = 15, C = 24 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `14`,
      `13`,
      `15`,
      `1`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۵ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 582,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![42, 48, 28, 2, 7];
    println!("{:?}", v.iter().min());
}`,
    options: [
      `Some(3)`,
      `Some(2)`,
      `None`,
      `2`,
    ],
    correct: 1,
    explanation: "min روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۲) است.",
  },
  {
    id: 583,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..20).step_by(5).collect();
    println!("{:?}", v);
}`,
    options: [
      `[1, 6, 11, 16]`,
      `[0, 5, 10, 15, 20]`,
      `[5, 10, 15]`,
      `[0, 5, 10, 15]`,
    ],
    correct: 3,
    explanation: "step_by از صفر با گام ۵ جلو می‌رود و از ۲۰ عبور نمی‌کند؛ نتیجه [0, 5, 10, 15] است.",
  },
  {
    id: 584,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "x", "x", "x", "z", "y", "z"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `4`,
      `8`,
      `-4`,
      `7`,
    ],
    correct: 0,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۴ بار در آرایه تکرار شده است.",
  },
  {
    id: 585,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["z", "x", "y", "y", "x"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["y"]);
}`,
    options: [
      `-2`,
      `2`,
      `1`,
      `5`,
    ],
    correct: 1,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «y» ۲ بار در آرایه تکرار شده است.",
  },
  {
    id: 586,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(13);
    println!("{}", opt.unwrap_or(29));
}`,
    options: [
      `29`,
      `12`,
      `13`,
      `-13`,
    ],
    correct: 2,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۱۳) داریم همان ۱۳ چاپ می‌شود.",
  },
  {
    id: 587,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 26, 3);
    println!("{}", msg);
}`,
    options: [
      `3-26`,
      `26-3`,
      `29`,
      `3-62`,
    ],
    correct: 1,
    explanation: "format! جای‌نگهدار اول برای ۲۶ و دوم برای ۳ است؛ با خط تیره بین‌شان «26-3» ساخته می‌شود.",
  },
  {
    id: 588,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<6}|", 55);
}`,
    options: [
      `    55|`,
      `55     |`,
      `55    |`,
      `55|`,
    ],
    correct: 2,
    explanation: "چپ‌چین در پهنای ۶ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 589,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=2 {
        for j in 1..=5 {
            s += i * j;
        }
    }
    println!("{}", s);
}`,
    options: [
      `-45`,
      `90`,
      `45`,
      `47`,
    ],
    correct: 2,
    explanation: "حلقه بیرونی ۲ بار و درونی ۵ بار اجرا می‌شود؛ جمع حاصل‌ضرب‌ها برابر ۴۵ است.",
  },
  {
    id: 590,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -27 % 8);
}`,
    options: [
      `3`,
      `-1`,
      `-3`,
      `-4`,
    ],
    correct: 2,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۷ % ۸ برابر -۳ است نه ۵.",
  },
  {
    id: 591,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "rs".repeat(4));
}`,
    options: [
      `rs4`,
      `rsrsrsrsrs`,
      `rsrsrsrs`,
      `rs rs rs rs`,
    ],
    correct: 2,
    explanation: "repeat رشته را ۴ بار پشت‌سرهم تکرار می‌کند و «rsrsrsrs» می‌سازد.",
  },
  {
    id: 592,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 8;
    let x = N * 2;
    println!("{}", x);
}`,
    options: [
      `32`,
      `17`,
      `16`,
      `10`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۸ است و در ضرب ۲ حاصل ۱۶ چاپ می‌شود.",
  },
  {
    id: 593,
    topic: "match و enum",
    difficulty: "hard",
    code: `enum Code { A = 9, B = 12, C = 20 }

fn main() {
    println!("{}", Code::B as u32);
}`,
    options: [
      `10`,
      `-12`,
      `12`,
      `11`,
    ],
    correct: 2,
    explanation: "با تعیین صریح مقادیر، B برابر ۱۲ است و as u32 همان عدد را می‌دهد.",
  },
  {
    id: 594,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let (mut a, mut b) = (9, 6);
    (a, b) = (b, a);
    println!("{} {}", a, b);
}`,
    options: [
      `12`,
      `6 9`,
      `9 6`,
      `18`,
    ],
    correct: 1,
    explanation: "جای‌گزینی تاپلی دو متغیر را بدون متغیر کمکی جابه‌جا می‌کند؛ خروجی به‌ترتیب ۶ و ۹ است.",
  },
  {
    id: 595,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 16);
}`,
    options: [
      `16`,
      `016`,
      ` 16`,
      `610`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 016 است.",
  },
  {
    id: 596,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("ok");
    s.push_str("ef");
    println!("{}", s);
}`,
    options: [
      `efok`,
      `ok`,
      `ok ef`,
      `okef`,
    ],
    correct: 3,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «okef» است.",
  },
  {
    id: 597,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 14, 7);
    println!("{}", msg);
}`,
    options: [
      `14-7`,
      `7-41`,
      `21`,
      `7-14`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۱۴ و دوم برای ۷ است؛ با خط تیره بین‌شان «14-7» ساخته می‌شود.",
  },
  {
    id: 598,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "app");
}`,
    options: [
      `"app'`,
      `app`,
      `Some(app)`,
      `'app'`,
    ],
    correct: 1,
    explanation: "فرمت Display رشته را بدون هیچ کوتیشنی چاپ می‌کند: app.",
  },
  {
    id: 599,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 21 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `21`,
      `56`,
      `28`,
      `14`,
    ],
    correct: 2,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۲۱ یعنی ۲۸ با break برگردانده می‌شود.",
  },
  {
    id: 600,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let x = 5;
    {
        let x = x + 6;
        println!("inner {}", x);
    }
    println!("outer {}", x);
}`,
    options: [
      `inner 11
outer 11`,
      `outer 5
inner 11`,
      `inner 5
outer 5`,
      `inner 11
outer 5`,
    ],
    correct: 3,
    explanation: "shadowing داخل بلوک فقط در همان بلوک معتبر است؛ پس داخل بلوک ۱۱ چاپ می‌شود و بیرون بلوک مقدار قبلی یعنی ۵ باقی می‌ماند.",
  },
];
