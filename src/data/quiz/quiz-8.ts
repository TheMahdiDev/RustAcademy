import type { QuizQuestion } from "@/data/types";

/** بخش ۸ از ۱۰ — تولید خودکار؛ پاسخ هر سؤال با شبیه‌سازی معناشناسی Rust تأیید شده */
export const quizBatch8: QuizQuestion[] = [
  {
    id: 701,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "fast";
    println!("{}", s.chars().nth(3).unwrap());
}`,
    options: [
      `Some(t)`,
      `f`,
      `a`,
      `t`,
    ],
    correct: 3,
    explanation: "nth از صفر می‌شمارد؛ پس حرف شماره ۳ رشته «fast» کاراکتر «t» است.",
  },
  {
    id: 702,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (12, 9);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `x = 12 y = 9`,
      `y = 9`,
      `other`,
      `x = 12`,
    ],
    correct: 2,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 703,
    topic: "فرمت‌دهی خروجی",
    difficulty: "hard",
    code: `fn main() {
    println!("{<5}|", 123);
}`,
    options: [
      `123|`,
      `123   |`,
      `123  |`,
      `  123|`,
    ],
    correct: 2,
    explanation: "چپ‌چین در پهنای ۵ کاراکتر؛ فضای خالی سمت مقابل پر می‌شود و | مرز انتها را نشان می‌دهد.",
  },
  {
    id: 704,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", ('n' as u8 + 2) as char);
}`,
    options: [
      `q`,
      `p`,
      `o`,
      `P`,
    ],
    correct: 1,
    explanation: "کد کاراکتر «n» برابر ۱۴مین حرف است؛ با افزودن ۲ واحد و تبدیل به char کاراکتر «p» چاپ می‌شود.",
  },
  {
    id: 705,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![47, 89, 26];
    let last = v.pop().unwrap();
    println!("{}", last);
}`,
    options: [
      `13`,
      `28`,
      `26`,
      `-26`,
    ],
    correct: 2,
    explanation: "pop آخرین عنصر یعنی ۲۶ را برمی‌گرداند و به‌صورت Some(last) از وکتور حذف می‌کند.",
  },
  {
    id: 706,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 30, 17);
    println!("{}", msg);
}`,
    options: [
      `30-17`,
      `71-03`,
      `17-30`,
      `47`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۳۰ و دوم برای ۱۷ است؛ با خط تیره بین‌شان «30-17» ساخته می‌شود.",
  },
  {
    id: 707,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(4).map(|x| x * 3);
    println!("{}", r.unwrap());
}`,
    options: [
      `14`,
      `11`,
      `24`,
      `12`,
    ],
    correct: 3,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۴ ضربدر ۳ برابر ۱۲ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 708,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 41);
    m.insert("y", 77);
    println!("{}", *m.get("a").unwrap());
}`,
    options: [
      `42`,
      `39`,
      `20`,
      `41`,
    ],
    correct: 3,
    explanation: "get برای کلید «a» Some(&۴۱) می‌دهد و با unwrap و * مقدار ۴۱ چاپ می‌شود.",
  },
  {
    id: 709,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).step_by(4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[1, 5, 9]`,
      `[0, 4, 8]`,
      `[4, 8]`,
      `[0, 4, 8, 12]`,
    ],
    correct: 1,
    explanation: "step_by از صفر با گام ۴ جلو می‌رود و از ۱۲ عبور نمی‌کند؛ نتیجه [0, 4, 8] است.",
  },
  {
    id: 710,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=19 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `190`,
      `171`,
      `380`,
      `192`,
    ],
    correct: 0,
    explanation: "بازه ۱..=۱۹ شامل خود ۱۹ هم هست؛ جمع ۱ تا ۱۹ برابر ۱۹۰ می‌شود.",
  },
  {
    id: 711,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", "letter".replace("t", "g"));
}`,
    options: [
      `gggggg`,
      `legger`,
      `legter`,
      `letter`,
    ],
    correct: 1,
    explanation: "replace همه وقوع‌های «t» را عوض می‌کند نه فقط اولی؛ نتیجه «legger» است.",
  },
  {
    id: 712,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let v = vec![41, 30, 10, 19, 45];
    println!("{:?}", v.iter().max());
}`,
    options: [
      `Some(46)`,
      `Some(45)`,
      `45`,
      `None`,
    ],
    correct: 1,
    explanation: "max روی وکتور Option برمی‌گرداند و چون وکتور خالی نیست خروجی Some(۴۵) است.",
  },
  {
    id: 713,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 8;
    x += 3;
    x *= 2;
    println!("{}", x);
}`,
    options: [
      `0`,
      `14`,
      `44`,
      `22`,
    ],
    correct: 3,
    explanation: "x اول ۱۱ و بعد ضربدر ۲ می‌شود ۲۲.",
  },
  {
    id: 714,
    topic: "توابع و بازگشت",
    difficulty: "easy",
    code: `fn triple(x: i32) -> i32 {
    x * 3
}

fn main() {
    println!("{}", triple(12));
}`,
    options: [
      `0`,
      `37`,
      `36`,
      `24`,
    ],
    correct: 2,
    explanation: "تابع «triple» مقدار ۱۲ را می‌گیرد و بر اساس بدنه‌اش ۳۶ برمی‌گرداند.",
  },
  {
    id: 715,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 11 / 2);
}`,
    options: [
      `6`,
      `0`,
      `5`,
      `10`,
    ],
    correct: 2,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۱۱ تقسیم بر ۲ می‌شود ۵ باقیمانده ۱.",
  },
  {
    id: 716,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (1, 4));
}`,
    options: [
      `1 4`,
      `(4, 1)`,
      `(1, 4)`,
      `(1,4)`,
    ],
    correct: 2,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (1, 4) است نه حالت بدون فاصله.",
  },
  {
    id: 717,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'N' as u32);
}`,
    options: [
      `78`,
      `97`,
      `80`,
      `76`,
    ],
    correct: 0,
    explanation: "کد یونیکد کاراکتر «N» برابر ۷۸ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 718,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 9;
        b * 6
    };
    println!("{}", a);
}`,
    options: [
      `0`,
      `54`,
      `9`,
      `108`,
    ],
    correct: 1,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۶ یعنی ۵۴ به a اختصاص می‌یابد.",
  },
  {
    id: 719,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(2);
    println!("{}", opt.unwrap_or(36));
}`,
    options: [
      `-2`,
      `0`,
      `4`,
      `2`,
    ],
    correct: 3,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۲) داریم همان ۲ چاپ می‌شود.",
  },
  {
    id: 720,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (11, 5);
    println!("{}", a * b + a);
}`,
    options: [
      `66`,
      `0`,
      `65`,
      `132`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۱۱ و b = ۵؛ پس ۱۱×۵ + ۱۱ = ۶۶.",
  },
  {
    id: 721,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "ha".repeat(2));
}`,
    options: [
      `ha2`,
      `hahaha`,
      `haha`,
      `ha ha`,
    ],
    correct: 2,
    explanation: "repeat رشته را ۲ بار پشت‌سرهم تکرار می‌کند و «haha» می‌سازد.",
  },
  {
    id: 722,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 10 % 6);
}`,
    options: [
      `4`,
      `2`,
      `8`,
      `-4`,
    ],
    correct: 0,
    explanation: "باقیمانده تقسیم ۱۰ بر ۶ برابر ۴ است.",
  },
  {
    id: 723,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..19).step_by(4).collect();
    println!("{:?}", v);
}`,
    options: [
      `[4, 8, 12, 16]`,
      `[1, 5, 9, 13, 17]`,
      `[0, 4, 8, 12, 16]`,
      `[0, 4, 8, 12, 16, 19]`,
    ],
    correct: 2,
    explanation: "step_by از صفر با گام ۴ جلو می‌رود و از ۱۹ عبور نمی‌کند؛ نتیجه [0, 4, 8, 12, 16] است.",
  },
  {
    id: 724,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(11);
    println!("{}", opt.unwrap_or(23));
}`,
    options: [
      `10`,
      `12`,
      `11`,
      `22`,
    ],
    correct: 2,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۱۱) داریم همان ۱۱ چاپ می‌شود.",
  },
  {
    id: 725,
    topic: "متغیرها و shadowing",
    difficulty: "medium",
    code: `fn main() {
    let a = {
        let b = 6;
        b * 2
    };
    println!("{}", a);
}`,
    options: [
      `24`,
      `10`,
      `0`,
      `12`,
    ],
    correct: 3,
    explanation: "بلوک مقدار آخرین عبارت خود را برمی‌گرداند؛ b ضربدر ۲ یعنی ۱۲ به a اختصاص می‌یابد.",
  },
  {
    id: 726,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 4;
        if c > 28 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `30`,
      `32`,
      `29`,
      `64`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۴ جلو می‌رود و اولین مقدار بیشتر از ۲۸ یعنی ۳۲ با break برگردانده می‌شود.",
  },
  {
    id: 727,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -14 / 9);
}`,
    options: [
      `-1`,
      `1`,
      `0`,
      `-2`,
    ],
    correct: 0,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۱۴ بر ۹ می‌شود -۱ نه گرد به پایین.",
  },
  {
    id: 728,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 52);
}`,
    options: [
      `052`,
      `250`,
      `52`,
      ` 52`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 052 است.",
  },
  {
    id: 729,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 6 + 5 * 3);
}`,
    options: [
      `42`,
      `22`,
      `21`,
      `10`,
    ],
    correct: 2,
    explanation: "اولویت ضرب بالاتر است: ۵×۳ = ۱۵ و بعد جمع با ۶ می‌شود ۲۱.",
  },
  {
    id: 730,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..12).skip(2).take(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[2, 3, 4, 5]`,
      `[4, 3, 2]`,
      `[2, 3, 4]`,
      `[3, 4, 5]`,
    ],
    correct: 2,
    explanation: "skip ۲ عنصر اول را می‌پرد و take ۳ عنصر بعدی را برمی‌دارد: [2, 3, 4].",
  },
  {
    id: 731,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![5, 12, 16, 16, 4];
    let s: i32 = v.iter().sum();
    println!("{}", s);
}`,
    options: [
      `53`,
      `55`,
      `106`,
      `52`,
    ],
    correct: 0,
    explanation: "iter().sum همه عناصر را جمع می‌کند: ۵ + ۱۲ + ۱۶ + ۱۶ + ۴ = ۵۳.",
  },
  {
    id: 732,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = None;
    println!("{}", opt.unwrap_or(19));
}`,
    options: [
      `20`,
      `9`,
      `38`,
      `19`,
    ],
    correct: 3,
    explanation: "روی None مقدار پیش‌فرض ۱۹ برگردانده می‌شود.",
  },
  {
    id: 733,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 41 / 6);
}`,
    options: [
      `7`,
      `8`,
      `12`,
      `6`,
    ],
    correct: 3,
    explanation: "تقسیم صحیح i32 بخش اعشاری را حذف می‌کند: ۴۱ تقسیم بر ۶ می‌شود ۶ باقیمانده ۵.",
  },
  {
    id: 734,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (2, 8));
}`,
    options: [
      `2 8`,
      `(2,8)`,
      `(8, 2)`,
      `(2, 8)`,
    ],
    correct: 3,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (2, 8) است نه حالت بدون فاصله.",
  },
  {
    id: 735,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 39);
    m.insert("y", 74);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `78`,
      `39`,
      `19`,
      `38`,
    ],
    correct: 1,
    explanation: "get برای کلید «b» Some(&۳۹) می‌دهد و با unwrap و * مقدار ۳۹ چاپ می‌شود.",
  },
  {
    id: 736,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 43;
    let msg = if x >= 25 { "yes" } else { "no" };
    println!("{}", msg);
}`,
    options: [
      `no`,
      `43`,
      `yes`,
      `yesno`,
    ],
    correct: 2,
    explanation: "if در راست عبارت است؛ شرط برای x = ۴۳ برقرار پس «yes» انتخاب می‌شود.",
  },
  {
    id: 737,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 17;
    let f = |x| x + n;
    println!("{}", f(3));
}`,
    options: [
      `17`,
      `18`,
      `22`,
      `20`,
    ],
    correct: 3,
    explanation: "کلوژر مقدار n = ۱۷ را از محیط می‌گیرد؛ برای ورودی ۳ خروجی ۲۰ می‌شود.",
  },
  {
    id: 738,
    topic: "انواع و تبدیل نوع",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 'w' as u32);
}`,
    options: [
      `119`,
      `97`,
      `65`,
      `120`,
    ],
    correct: 0,
    explanation: "کد یونیکد کاراکتر «w» برابر ۱۱۹ است و as u32 همین عدد را چاپ می‌کند.",
  },
  {
    id: 739,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut s = 0;
    for i in 0..17 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `-136`,
      `136`,
      `289`,
      `134`,
    ],
    correct: 1,
    explanation: "بازه ۰..۱۷ عدد ۱۷ را شامل نمی‌شود؛ جمع اعداد ۰ تا ۱۶ برابر ۱۳۶ است.",
  },
  {
    id: 740,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 2, 23);
    println!("{}", msg);
}`,
    options: [
      `2-23`,
      `23-2`,
      `32-2`,
      `25`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۲ و دوم برای ۲۳ است؛ با خط تیره بین‌شان «2-23» ساخته می‌شود.",
  },
  {
    id: 741,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 2;
    let x = N * 2;
    println!("{}", x);
}`,
    options: [
      `6`,
      `0`,
      `-4`,
      `4`,
    ],
    correct: 3,
    explanation: "ثابت N برابر ۲ است و در ضرب ۲ حاصل ۴ چاپ می‌شود.",
  },
  {
    id: 742,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "y", "z", "x", "y", "x", "x"] {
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
    id: 743,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=4 {
        for j in 1..=6 {
            s += i * j;
        }
    }
    println!("{}", s);
}`,
    options: [
      `210`,
      `209`,
      `0`,
      `-210`,
    ],
    correct: 0,
    explanation: "حلقه بیرونی ۴ بار و درونی ۶ بار اجرا می‌شود؛ جمع حاصل‌ضرب‌ها برابر ۲۱۰ است.",
  },
  {
    id: 744,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(7);
    println!("{}", opt.unwrap_or(24));
}`,
    options: [
      `24`,
      `7`,
      `14`,
      `5`,
    ],
    correct: 1,
    explanation: "unwrap_or فقط برای None جایگزین می‌گذارد؛ چون Some(۷) داریم همان ۷ چاپ می‌شود.",
  },
  {
    id: 745,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 46;
    let msg = if x >= 25 { "yes" } else { "no" };
    println!("{}", msg);
}`,
    options: [
      `yesno`,
      `yes`,
      `46`,
      `no`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۴۶ برقرار پس «yes» انتخاب می‌شود.",
  },
  {
    id: 746,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 6;
        if c > 25 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `29`,
      `30`,
      `25`,
      `32`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۶ جلو می‌رود و اولین مقدار بیشتر از ۲۵ یعنی ۳۰ با break برگردانده می‌شود.",
  },
  {
    id: 747,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..11).step_by(5).collect();
    println!("{:?}", v);
}`,
    options: [
      `[5, 10]`,
      `[0, 5, 10]`,
      `[0, 5, 10, 11]`,
      `[1, 6, 11]`,
    ],
    correct: 1,
    explanation: "step_by از صفر با گام ۵ جلو می‌رود و از ۱۱ عبور نمی‌کند؛ نتیجه [0, 5, 10] است.",
  },
  {
    id: 748,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let x = 35;
    let msg = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", msg);
}`,
    options: [
      `ODD`,
      `odd`,
      `evenodd`,
      `35`,
    ],
    correct: 1,
    explanation: "if در راست عبارت است؛ شرط برای x = ۳۵ برقرار نیست پس «odd» انتخاب می‌شود.",
  },
  {
    id: 749,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "abcdef";
    println!("{}", &s[0..5]);
}`,
    options: [
      `bcdef`,
      `abcde`,
      `ABCDE`,
      `abcdef`,
    ],
    correct: 1,
    explanation: "برش [۰..۵] از ایندکس ۰ شروع و قبل از ۵ تمام می‌شود؛ نتیجه «abcde» است.",
  },
  {
    id: 750,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    let mut x = 5;
    x += 5;
    x *= 7;
    println!("{}", x);
}`,
    options: [
      `68`,
      `35`,
      `10`,
      `70`,
    ],
    correct: 3,
    explanation: "x اول ۱۰ و بعد ضربدر ۷ می‌شود ۷۰.",
  },
  {
    id: 751,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[6..8]);
}`,
    options: [
      `pe`,
      `per`,
      `developer`,
      `er`,
    ],
    correct: 0,
    explanation: "برش [۶..۸] از ایندکس ۶ شروع و قبل از ۸ تمام می‌شود؛ نتیجه «pe» است.",
  },
  {
    id: 752,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    for word in ["x", "x", "y", "z", "x", "y"] {
        *m.entry(word).or_insert(0) += 1;
    }
    println!("{}", m["x"]);
}`,
    options: [
      `6`,
      `3`,
      `2`,
      `5`,
    ],
    correct: 1,
    explanation: "الگوی entry().or_insert(0) شمارنده می‌سازد؛ کلمه «x» ۳ بار در آرایه تکرار شده است.",
  },
  {
    id: 753,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("key", 44);
    m.insert("c", 98);
    println!("{}", *m.get("key").unwrap());
}`,
    options: [
      `22`,
      `42`,
      `45`,
      `44`,
    ],
    correct: 3,
    explanation: "get برای کلید «key» Some(&۴۴) می‌دهد و با unwrap و * مقدار ۴۴ چاپ می‌شود.",
  },
  {
    id: 754,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 338 as u8);
}`,
    options: [
      `82`,
      `81`,
      `255`,
      `83`,
    ],
    correct: 0,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۳۳۸ در قالب u8 به‌صورت ۳۳۸ % ۲۵۶ = ۸۲ ذخیره می‌شود.",
  },
  {
    id: 755,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![4, 14, 20, 5, 15];
    println!("{}", v.contains(&92));
}`,
    options: [
      `false`,
      `true`,
      `0`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 0,
    explanation: "عدد ۹۲ در وکتور نیست پس false چاپ می‌شود.",
  },
  {
    id: 756,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![13, 85, 31, 44];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[44, 31, 85, 13]`,
      `[13, 31, 44, 85]`,
      `[13, 85, 31, 44]`,
      `[13, 31]`,
    ],
    correct: 1,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [13, 31, 44, 85] می‌شود.",
  },
  {
    id: 757,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut v = Vec::new();
    v.push(90);
    v.push(20);
    v.push(10);
    println!("{:?}", v);
}`,
    options: [
      `(90, 20, 10)`,
      `[10, 20, 90]`,
      `[90, 20]`,
      `[90, 20, 10]`,
    ],
    correct: 3,
    explanation: "سه push به‌ترتیب انجام شده و Debug وکتور با کاما و فاصله چاپ می‌شود: [90, 20, 10].",
  },
  {
    id: 758,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 44);
}`,
    options: [
      `440`,
      `044`,
      `44`,
      ` 44`,
    ],
    correct: 1,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 044 است.",
  },
  {
    id: 759,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[5..]);
}`,
    options: [
      `oper`,
      `p`,
      `developer`,
      `devel`,
    ],
    correct: 0,
    explanation: "بازه باز «..» از ۵ تا انتها یعنی «oper» را می‌دهد.",
  },
  {
    id: 760,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -22 % 6);
}`,
    options: [
      `2`,
      `-5`,
      `4`,
      `-4`,
    ],
    correct: 3,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۲ % ۶ برابر -۴ است نه ۲.",
  },
  {
    id: 761,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    let (a, b) = (9, 14);
    println!("{}", a * b + a);
}`,
    options: [
      `135`,
      `23`,
      `136`,
      `133`,
    ],
    correct: 0,
    explanation: "باز کردن تاپل: a = ۹ و b = ۱۴؛ پس ۹×۱۴ + ۹ = ۱۳۵.",
  },
  {
    id: 762,
    topic: "عملگرها و اولویت",
    difficulty: "hard",
    code: `fn main() {
    println!("{}", -14 / 3);
}`,
    options: [
      `-8`,
      `-4`,
      `-5`,
      `4`,
    ],
    correct: 1,
    explanation: "تقسیم صحیح در راست به‌سوی صفر قطع می‌کند؛ -۱۴ بر ۳ می‌شود -۴ نه گرد به پایین.",
  },
  {
    id: 763,
    topic: "match و enum",
    difficulty: "medium",
    code: `fn main() {
    let opt = Some(12);
    match opt {
        Some(x) => println!("{}", x * 2),
        None => println!("0"),
    }
}`,
    options: [
      `Some(24)`,
      `24`,
      `12`,
      `0`,
    ],
    correct: 1,
    explanation: "بازوی Some(x) مقدار ۱۲ را می‌گیرد و ضربدر ۲ یعنی ۲۴ چاپ می‌شود.",
  },
  {
    id: 764,
    topic: "برش‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "developer";
    println!("{}", &s[6..]);
}`,
    options: [
      `e`,
      `developer`,
      `develo`,
      `per`,
    ],
    correct: 3,
    explanation: "بازه باز «..» از ۶ تا انتها یعنی «per» را می‌دهد.",
  },
  {
    id: 765,
    topic: "کلوژرها",
    difficulty: "easy",
    code: `fn main() {
    let n = 18;
    let f = |x| x + n;
    println!("{}", f(3));
}`,
    options: [
      `18`,
      `3`,
      `21`,
      `20`,
    ],
    correct: 2,
    explanation: "کلوژر مقدار n = ۱۸ را از محیط می‌گیرد؛ برای ورودی ۳ خروجی ۲۱ می‌شود.",
  },
  {
    id: 766,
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
    let r = Rect { w: 9, h: 9 };
    println!("{}", r.area());
}`,
    options: [
      `80`,
      `-81`,
      `81`,
      `162`,
    ],
    correct: 2,
    explanation: "متد area ضرب w و h را انجام می‌دهد: ۹×۹ = ۸۱.",
  },
  {
    id: 767,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 594 as u8);
}`,
    options: [
      `84`,
      `82`,
      `81`,
      `164`,
    ],
    correct: 1,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۵۹۴ در قالب u8 به‌صورت ۵۹۴ % ۲۵۶ = ۸۲ ذخیره می‌شود.",
  },
  {
    id: 768,
    topic: "کالکشن‌ها",
    difficulty: "hard",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("a", 1);
    m.insert("b", 1);
    m.insert("d", 1);
    m.insert("a", 1);
    m.insert("d", 1);
    println!("{}", m.len());
}`,
    options: [
      `3`,
      `1`,
      `4`,
      `2`,
    ],
    correct: 0,
    explanation: "insert با کلید تکراری مقدار قبلی را فقط به‌روز می‌کند و کلید جدیدی نمی‌سازد؛ پس طول نقشه ۳ است نه ۵.",
  },
  {
    id: 769,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 6 + 3 * 3);
}`,
    options: [
      `27`,
      `15`,
      `12`,
      `17`,
    ],
    correct: 1,
    explanation: "اولویت ضرب بالاتر است: ۳×۳ = ۹ و بعد جمع با ۶ می‌شود ۱۵.",
  },
  {
    id: 770,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![28, 5, 80, 55];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[5, 28, 55, 80]`,
      `[55, 80, 5, 28]`,
      `[5, 28]`,
      `[28, 5, 80, 55]`,
    ],
    correct: 0,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [5, 28, 55, 80] می‌شود.",
  },
  {
    id: 771,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", 6 >= 2);
}`,
    options: [
      `true`,
      `1`,
      `خطای کامپایل می‌شود`,
      `false`,
    ],
    correct: 0,
    explanation: "مقایسه ۶ >= ۲ مقدار true می‌دهد و Display بولی‌ها true/false را چاپ می‌کند.",
  },
  {
    id: 772,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{:03}", 114);
}`,
    options: [
      `114`,
      `114 `,
      `411`,
      `14`,
    ],
    correct: 0,
    explanation: "فرمت {:03} عدد را تا سه رقم با صفر ابتدایی پر می‌کند؛ خروجی 114 است.",
  },
  {
    id: 773,
    topic: "انواع و تبدیل نوع",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", 258 as u8);
}`,
    options: [
      `255`,
      `2`,
      `-2`,
      `0`,
    ],
    correct: 1,
    explanation: "تبدیل as بین صحیح‌ها بیتی است؛ ۲۵۸ در قالب u8 به‌صورت ۲۵۸ % ۲۵۶ = ۲ ذخیره می‌شود.",
  },
  {
    id: 774,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("ef");
    s.push_str("go");
    println!("{}", s);
}`,
    options: [
      `ef`,
      `efgo`,
      `goef`,
      `ef go`,
    ],
    correct: 1,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «efgo» است.",
  },
  {
    id: 775,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 5;
        if c > 27 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `29`,
      `30`,
      `32`,
      `-30`,
    ],
    correct: 1,
    explanation: "حلقه با گام ۵ جلو می‌رود و اولین مقدار بیشتر از ۲۷ یعنی ۳۰ با break برگردانده می‌شود.",
  },
  {
    id: 776,
    topic: "جریان کنترل",
    difficulty: "hard",
    code: `fn main() {
    let mut n = 72215;
    let mut s = 0;
    while n > 0 {
        s += n % 10;
        n /= 10;
    }
    println!("{}", s);
}`,
    options: [
      `17`,
      `34`,
      `72215`,
      `15`,
    ],
    correct: 0,
    explanation: "هر تکرار رقم آخر با % 10 جدا و با / 10 حذف می‌شود؛ مجموع ارقام عدد ۷۲۲۱۵ برابر ۱۷ است.",
  },
  {
    id: 777,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("go");
    s.push_str("hi");
    println!("{}", s);
}`,
    options: [
      `go`,
      `higo`,
      `gohi`,
      `go hi`,
    ],
    correct: 2,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «gohi» است.",
  },
  {
    id: 778,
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
    let p = Point::new(7, 9);
    println!("{}", p.x * 10 + p.y);
}`,
    options: [
      `-79`,
      `39`,
      `79`,
      `80`,
    ],
    correct: 2,
    explanation: "p.x = ۷ و p.y = ۹؛ ترکیب خواسته‌شده ۷۹ می‌شود. به اختصار Point { x, y } هم برای همین نام‌ها کار می‌کند.",
  },
  {
    id: 779,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    use std::collections::HashMap;

    let mut m = HashMap::new();
    m.insert("b", 35);
    m.insert("c", 70);
    println!("{}", *m.get("b").unwrap());
}`,
    options: [
      `35`,
      `34`,
      `37`,
      `-35`,
    ],
    correct: 0,
    explanation: "get برای کلید «b» Some(&۳۵) می‌دهد و با unwrap و * مقدار ۳۵ چاپ می‌شود.",
  },
  {
    id: 780,
    topic: "Option و Result",
    difficulty: "medium",
    code: `fn main() {
    let r = Some(2).map(|x| x * 5);
    println!("{}", r.unwrap());
}`,
    options: [
      `10`,
      `11`,
      `5`,
      `2`,
    ],
    correct: 0,
    explanation: "map تابع را روی مقدار داخل Option اعمال می‌کند: ۲ ضربدر ۵ برابر ۱۰ و سپس unwrap آن را می‌دهد.",
  },
  {
    id: 781,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let mut s = String::from("rs");
    s.push_str("cd");
    println!("{}", s);
}`,
    options: [
      `rs`,
      `rs cd`,
      `cdrs`,
      `rscd`,
    ],
    correct: 3,
    explanation: "push_str رشته دوم را به انتها می‌چسباند؛ نتیجه «rscd» است.",
  },
  {
    id: 782,
    topic: "فرمت‌دهی خروجی",
    difficulty: "medium",
    code: `fn main() {
    println!("{1} {0}", "bold", "iron");
}`,
    options: [
      `ironbold`,
      `bold iron`,
      `{1} {0}`,
      `iron bold`,
    ],
    correct: 3,
    explanation: "شماره‌گذاری {1} {0} ترتیب آرگومان‌ها را عوض می‌کند؛ اول آرگومان دوم و بعد اولی چاپ می‌شود: «iron bold».",
  },
  {
    id: 783,
    topic: "جریان کنترل",
    difficulty: "medium",
    code: `fn main() {
    let mut c = 0;
    let r = loop {
        c += 7;
        if c > 15 {
            break c;
        }
    };
    println!("{}", r);
}`,
    options: [
      `21`,
      `20`,
      `10`,
      `16`,
    ],
    correct: 0,
    explanation: "حلقه با گام ۷ جلو می‌رود و اولین مقدار بیشتر از ۱۵ یعنی ۲۱ با break برگردانده می‌شود.",
  },
  {
    id: 784,
    topic: "ایتراتورها",
    difficulty: "easy",
    code: `fn main() {
    let s: i32 = (3..=14).sum();
    println!("{}", s);
}`,
    options: [
      `102`,
      `105`,
      `91`,
      `12`,
    ],
    correct: 0,
    explanation: "جمع بازه ۳ تا ۱۴ (شامل دو سر) برابر ۱۰۲ است.",
  },
  {
    id: 785,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![8, 29, 44, 72];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[8, 29, 44, 72]`,
      `[8, 29]`,
      `]27 ,44 ,92 ,8[`,
      `[72, 44, 29, 8]`,
    ],
    correct: 0,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [8, 29, 44, 72] می‌شود.",
  },
  {
    id: 786,
    topic: "متغیرها و shadowing",
    difficulty: "easy",
    code: `fn main() {
    const N: i32 = 7;
    let x = N * 5;
    println!("{}", x);
}`,
    options: [
      `37`,
      `-35`,
      `35`,
      `33`,
    ],
    correct: 2,
    explanation: "ثابت N برابر ۷ است و در ضرب ۵ حاصل ۳۵ چاپ می‌شود.",
  },
  {
    id: 787,
    topic: "کلوژرها",
    difficulty: "medium",
    code: `fn main() {
    let r = |a: i32, b: i32| a + b (6, 9);
    println!("{}", r);
}`,
    options: [
      `15`,
      `7`,
      `-3`,
      `16`,
    ],
    correct: 0,
    explanation: "کلوژر بلافاصله با ورودی‌های ۶ و ۹ فراخوانی شده و ۱۵ می‌دهد.",
  },
  {
    id: 788,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", "learn fast".len());
}`,
    options: [
      `11`,
      `8`,
      `10`,
      `9`,
    ],
    correct: 2,
    explanation: "len طول رشته برحسب بایت است؛ جمله با فاصله‌ها ۱۰ بایت می‌شود.",
  },
  {
    id: 789,
    topic: "کالکشن‌ها",
    difficulty: "medium",
    code: `fn main() {
    let mut v = vec![74, 59, 36];
    v.sort();
    println!("{:?}", v);
}`,
    options: [
      `[36, 59, 74]`,
      `[74, 59, 36]`,
      `[36, 59]`,
      `]47 ,95 ,63[`,
    ],
    correct: 0,
    explanation: "sort صعودی مرتب می‌کند؛ ترتیب نهایی [36, 59, 74] می‌شود.",
  },
  {
    id: 790,
    topic: "فرمت‌دهی خروجی",
    difficulty: "easy",
    code: `fn main() {
    println!("{:?}", (1, 3));
}`,
    options: [
      `(1,3)`,
      `(3, 1)`,
      `(1, 3)`,
      `1 3`,
    ],
    correct: 2,
    explanation: "Debug تاپل بین عناصر کاما و فاصله می‌گذارد؛ پس خروجی (1, 3) است نه حالت بدون فاصله.",
  },
  {
    id: 791,
    topic: "رشته‌ها",
    difficulty: "easy",
    code: `fn main() {
    let msg = format!("{}-{}", 13, 26);
    println!("{}", msg);
}`,
    options: [
      `13-26`,
      `62-31`,
      `26-13`,
      `39`,
    ],
    correct: 0,
    explanation: "format! جای‌نگهدار اول برای ۱۳ و دوم برای ۲۶ است؛ با خط تیره بین‌شان «13-26» ساخته می‌شود.",
  },
  {
    id: 792,
    topic: "کالکشن‌ها",
    difficulty: "easy",
    code: `fn main() {
    let v = vec![4, 25, 26, 12, 23, 6];
    println!("{}", v.contains(&26));
}`,
    options: [
      `1`,
      `true`,
      `false`,
      `خطای کامپایل می‌شود`,
    ],
    correct: 1,
    explanation: "عدد ۲۶ در وکتور هست پس true چاپ می‌شود.",
  },
  {
    id: 793,
    topic: "ایتراتورها",
    difficulty: "medium",
    code: `fn main() {
    let v: Vec<i32> = (1..=6).rev().collect();
    println!("{:?}", v);
}`,
    options: [
      `[6, 5, 4, 3, 2]`,
      `654321`,
      `[1, 2, 3, 4, 5, 6]`,
      `[6, 5, 4, 3, 2, 1]`,
    ],
    correct: 3,
    explanation: "rev بازه ۱ تا ۶ را برعکس پیمایش می‌کند؛ collect ترتیب نزولی [6, 5, 4, 3, 2, 1] می‌سازد.",
  },
  {
    id: 794,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (11, 4);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `other`,
      `y = 4`,
      `x = 11 y = 4`,
      `x = 11`,
    ],
    correct: 0,
    explanation: "هیچ‌کدام از مختص‌ها صفر نیستند پس بازوی catch-all یعنی other اجرا می‌شود.",
  },
  {
    id: 795,
    topic: "عملگرها و اولویت",
    difficulty: "medium",
    code: `fn main() {
    println!("{}", -20 % 7);
}`,
    options: [
      `-5`,
      `-6`,
      `-3`,
      `1`,
    ],
    correct: 1,
    explanation: "علامت باقیمانده در راست از سهم (کسی که تقسیم می‌شود) تبعیت می‌کند؛ پس -۲۰ % ۷ برابر -۶ است نه ۱.",
  },
  {
    id: 796,
    topic: "جریان کنترل",
    difficulty: "easy",
    code: `fn main() {
    let mut s = 0;
    for i in 1..=12 {
        s += i;
    }
    println!("{}", s);
}`,
    options: [
      `76`,
      `78`,
      `156`,
      `79`,
    ],
    correct: 1,
    explanation: "بازه ۱..=۱۲ شامل خود ۱۲ هم هست؛ جمع ۱ تا ۱۲ برابر ۷۸ می‌شود.",
  },
  {
    id: 797,
    topic: "عملگرها و اولویت",
    difficulty: "easy",
    code: `fn main() {
    println!("{}", (6 + 4) * 6);
}`,
    options: [
      `59`,
      `60`,
      `58`,
      `120`,
    ],
    correct: 1,
    explanation: "پرانتز اول اجرا می‌شود: ۱۰ ضربدر ۶ برابر ۶۰ است.",
  },
  {
    id: 798,
    topic: "رشته‌ها",
    difficulty: "medium",
    code: `fn main() {
    let s = "language";
    let n = s.chars().filter(|c| "aeiou".contains(*c)).count();
    println!("{}", n);
}`,
    options: [
      `2`,
      `0`,
      `7`,
      `5`,
    ],
    correct: 3,
    explanation: "فقط حروف صدادار از فیلتر می‌گذرند؛ در «language» تعداد آن‌ها ۵ است.",
  },
  {
    id: 799,
    topic: "ایتراتورها",
    difficulty: "hard",
    code: `fn main() {
    let v: Vec<i32> = (0..17).step_by(3).collect();
    println!("{:?}", v);
}`,
    options: [
      `[0, 3, 6, 9, 12, 15]`,
      `[0, 3, 6, 9, 12, 15, 17]`,
      `[1, 4, 7, 10, 13, 16]`,
      `[3, 6, 9, 12, 15]`,
    ],
    correct: 0,
    explanation: "step_by از صفر با گام ۳ جلو می‌رود و از ۱۷ عبور نمی‌کند؛ نتیجه [0, 3, 6, 9, 12, 15] است.",
  },
  {
    id: 800,
    topic: "match و enum",
    difficulty: "hard",
    code: `fn main() {
    let p = (0, 5);
    match p {
        (0, y) => println!("y = {}", y),
        (x, 0) => println!("x = {}", x),
        _ => println!("other"),
    }
}`,
    options: [
      `y = 5`,
      `x = 11 y = 5`,
      `x = 11`,
      `other`,
    ],
    correct: 0,
    explanation: "الگوی (0, y) برای مبدأ مختصات دوم y = ۵ را می‌گیرد و «y = ۵» چاپ می‌شود.",
  },
];
