import type { Lesson } from "@/data/types";

/** مرحله ۳ — هسته راست: مالکیت، ارجاع، اسلایس، ساختارها، متدها و enum ها */
export const lessonsStage3: Lesson[] = [
  {
    slug: "ownership",
    title: "مالکیت",
    en: "Ownership",
    stage: 3,
    minutes: 25,
    summary:
      "مالکیت ستون فقرات راست است: هر مقدار یک مالک دارد و وقتی مالک از scope خارج شود حافظه آزاد می‌شود. در این درس move semantics، clone، Copy و رابطه توابع با مالکیت را می‌آموزیم.",
    blocks: [
      {
        type: "p",
        text: "مفهوم مالکیت ممکن است اولین چیز واقعاً جدیدی باشد که در راست یاد می‌گیرید؛ زبان‌های دیگر یا مدیریت حافظه را به برنامه‌نویس واگذار کرده‌اند (++C) یا با Garbage Collector پنهانش کرده‌اند (Java، Go، Python). راست راه سومی را انتخاب می‌کند: مجموعه‌ای از قوانین ساده که کامپایلر هنگام کامپایل بررسی می‌کند و هیچ هزینه‌ای در زمان اجرا ندارند. برای فهم مالکیت اول باید stack و heap را درست بشناسیم.",
      },
      { type: "h3", text: "Stack و Heap" },
      {
        type: "list",
        items: [
          "Stack: مقادیری که اندازه‌شان در زمان کامپایل مشخص است (اعداد، bool، char، آرایه‌های ثابت)؛ تخصیص و آزادسازی فوق‌سریع و خودکار با ورود/خروج از توابع به‌صورت LIFO.",
          "Heap: داده‌هایی با اندازه نامشخص یا متغیر (مثل String و Vec)؛ درخواست حافظه کندتر است و یک pointer در stack آدرس داده در heap را نگه می‌دارد.",
          "مشکل کلاسیک زبان‌های دستی: فراموش کردن آزادسازی (Memory Leak)، آزادسازی دوباره (Double Free) و استفاده از داده آزادشده (Use-After-Free).",
          "مالکیت دقیقاً همین سه مشکل را در زمان کامپایل حذف می‌کند — نه با زمان اجرا، نه با زباله‌جمع‌کن.",
        ],
      },
      { type: "h3", text: "سه قانون مالکیت" },
      {
        type: "list",
        items: [
          "هر مقدار در راست دقیقاً یک مالک دارد.",
          "در هر لحظه فقط یک مالک مجاز است — انتساب یعنی انتقال مالکیت نه کپی.",
          "وقتی مالک از scope خارج شود، مقدار drop می‌شود و حافظه‌اش آزاد می‌شود.",
        ],
      },
      { type: "h3", text: "Move Semantics" },
      {
        type: "p",
        text: "برای مقادیر ساده مثل اعداد، انتساب یک کپی واقعی است. اما String داده‌اش روی heap است و سه بخش pointer، طول و ظرفیت را در stack نگه می‌دارد. انتساب این سه بخش را کپی می‌کند ولی مالکیت داده heap را منتقل می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let s1 = String::from("rust");
    let s2 = s1; // مالکیت منتقل شد؛ s1 دیگر معتبر نیست

    println!("{s1}"); // خطا — s1 استفاده نمی‌شود
    println!("{s2}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0382]: borrow of moved value: s1
 --> src/main.rs:4:15
  |
2 |     let s1 = String::from("rust");
  |         -- move occurs because s1 has type String, which does not implement the Copy trait
3 |     let s2 = s1;
  |              -- value moved here
4 |     println!("{s1}");
  |               ^^^^ value borrowed here after move`,
      },
      {
        type: "p",
        text: "چرا راست سخت می‌گیرد؟ اگر مثل کپی سطحیِ زبان‌های دیگر اجازه استفاده از هر دو متغیر را می‌دادیم، در پایان scope هر دو سعی می‌کردند همان حافظه heap را آزاد کنند — یک double free کلاسیک. راست با بی‌اعتبار کردن متغیر اول، این باگ را قبل از اجرا می‌بندد و در عوض عملاً کپی‌های پنهان و پرهزینه هم حذف می‌شوند.",
      },
      { type: "h3", text: "کپی صریح با clone" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let s1 = String::from("rust");
    let s2 = s1.clone(); // کپی عمیق داده heap — هر دو متغیر معتبر می‌مانند
    println!("s1 = {s1} و s2 = {s2}");
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "clone همیشه یک کپی واقعیِ حافظه است و هزینه دارد. هدف طراحان راست این بود که کپی‌های پرهزینه در کد دیده شوند: هر clone در کد یک نقطه علامت‌گذاری‌شده است که می‌توانید بعداً برای بهینه‌سازی به آن برگردید.",
      },
      { type: "h3", text: "انواع Copy — کپی بدون move" },
      {
        type: "p",
        text: "انواعی که کاملاً روی stack زندگی می‌کنند و اندازه شناخته‌شده دارند، از ویژگی Copy پیروی می‌کنند؛ برای آن‌ها انتساب یعنی کپی بی‌دردسر و متغیر قبلی معتبر می‌ماند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let x = 5;
    let y = x; // چون i32 از Copy پیروی می‌کند، کپی است نه move
    println!("هر دو کار می‌کنند: {x} و {y}");

    let pair = (1, 2.5, true); // tuple ای که همه فیلدهایش Copy هستند
    let pair2 = pair;
    println!("{:?} و {:?}", pair, pair2);
}`,
      },
      {
        type: "list",
        items: [
          "همه انواع صحیح و اعشاری و bool و char از Copy هستند.",
          "tuple هایی که همه فیلدهایشان Copy باشند هم Copy اند.",
          "ارجاع‌های اشتراکی &T همیشه Copy هستند.",
          "انواعی که destructor دارند (مثل String و Vec) هرگز Copy نیستند — چون آزادسازی دوباره حافظه می‌تواند رخ دهد.",
        ],
      },
      { type: "h3", text: "توابع و مالکیت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn take_ownership(s: String) {
    println!("دریافت شد: {s}");
} // s اینجا از scope خارج و حافظه‌اش آزاد می‌شود

fn make_greeting() -> String {
    String::from("سلام از تابع") // مالکیت مقدار به فراخوان منتقل می‌شود
}

fn main() {
    let s = String::from("سلام");

    take_ownership(s); // مقدار به تابع منتقل شد
    println!("{s}"); // خطا — s دیگر معتبر نیست

    let s2 = make_greeting(); // تابع مالکیت را بیرون می‌دهد
    println!("{s2}");
}`,
      },
      {
        type: "p",
        text: "الگوی «پس دادن مالکیت» کار می‌کند اما برای هر تابعی که فقط می‌خواهد مقدار را بخواند فوق‌العاده دست‌وپاگیر است. راه‌حل رسمی راست «قرض‌گرفتن» با ارجاع‌ها است — موضوع کامل درس بعدی.",
      },
      {
        type: "note",
        tone: "tip",
        text: "قانون طلایی را برای خودتان ساده نگه دارید: هر وقت مقداری به جایی فرستاده می‌شود (انتساب، آرگومان تابع، return) بپرسید نوعش Copy است یا نه؛ اگر نه، مالکیت منتقل شده و متغیر قبلی دیگر قابل استفاده نیست.",
      },
    ],
    keyPoints: [
      "سه قانون: هر مقدار یک مالک، فقط یک مالک در هر لحظه، drop هنگام خروج از scope",
      "انتساب انواع غیر Copy مثل String یعنی move؛ متغیر قبلی نامعتبر می‌شود",
      "clone کپی عمیق صریح است و هزینه حافظه و زمان دارد",
      "انواع ساده (اعداد، bool، char، tuple از Copy، &T) کپی می‌شوند و معتبر می‌مانند",
      "پاس دادن مقدار به تابع مالکیت را منتقل می‌کند؛ return آن را بیرون می‌آورد",
      "مالکیت همان Use-After-Free و Double Free را در زمان کامپایل حذف می‌کند",
    ],
    tags: ["ownership", "مالکیت", "move"],
  },
  {
    slug: "borrowing-references",
    title: "ارجاع و قرض‌گرفتن",
    en: "References and Borrowing",
    stage: 3,
    minutes: 22,
    summary:
      "با ارجاع‌ها می‌توانیم بدون گرفتن مالکیت از داده استفاده کنیم؛ کامپایلر با قوانین borrowing مطمئن می‌شود هیچ قرضی به داده مرده اشاره نکند و هیچ Data Race رخ ندهد.",
    blocks: [
      {
        type: "p",
        text: "در درس قبل دیدیم که پاس دادن String به هر تابعی مالکیت را می‌برد و بعد از فراخوانی متغیر بی‌اعتبار می‌شد. برای اینکه هر بار مجبور به پس دادن مالکیت نشویم، راست ارجاع (reference) دارد: با & می‌توانید به مقدار «قرض‌گیرانه» اشاره کنید بدون اینکه مالکش شوید.",
      },
      { type: "h3", text: "ارجاع تغییرناپذیر با &" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn calculate_length(s: &String) -> usize {
    s.len()
} // s فقط یک ارجاع است؛ چیزی را که به آن اشاره می‌کند drop نمی‌کند

fn main() {
    let s1 = String::from("rust");
    let len = calculate_length(&s1); // با & می‌قرضیم؛ مالکیت نمی‌دهیم
    println!("طول «{s1}» برابر {len} است"); // s1 همچنان کاملاً معتبر است
}`,
      },
      {
        type: "p",
        text: "علامت & همان عملگر ارجاع‌گیری است: &s1 یعنی «یک ارجاع به s1 بساز». تابع calculate_length مالک نیست، فقط قرض دارد؛ بنابراین وقتی ارجاع از scope خارج شود هیچ حافظه‌ای آزاد نمی‌شود و s1 سر جایش می‌ماند.",
      },
      { type: "h3", text: "ارجاع تغییرپذیر با &mut" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn push_world(s: &mut String) {
    s.push_str(" دنیا");
}

fn main() {
    let mut s = String::from("سلام");
    push_world(&mut s); // قرض تغییرپذیر — هم تعریف متغیر mut لازم است هم &mut
    println!("{s}"); // سلام دنیا
}`,
      },
      { type: "h3", text: "قانون طلایی borrowing" },
      {
        type: "list",
        items: [
          "در هر لحظه یا دقیقاً یک ارجاع تغییرپذیر دارید یا هر تعداد دلخواه ارجاع تغییرناپذیر — هرگز هر دو هم‌زمان.",
          "ارجاع‌ها همیشه باید به داده معتبر اشاره کنند؛ ارجاع dangling ناممکن است.",
          "همین دو قانون در زمان کامپایل، Data Race و Use-After-Free را از بین می‌برند.",
        ],
      },
      {
        type: "p",
        text: "ببینید کامپایلر با تلاش برای گرفتن دو قرض تغییرپذیر هم‌زمان چه می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — دو قرض تغییرپذیر",
        text: `fn main() {
    let mut s = String::from("rust");
    let r1 = &mut s;
    let r2 = &mut s; // دومین قرض تغییرپذیر هم‌زمان
    println!("{r1} {r2}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0499]: cannot borrow s as mutable more than once at a time
 --> src/main.rs:4:14
  |
3 |     let r1 = &mut s;
  |              ------ first mutable borrow occurs here
4 |     let r2 = &mut s;
  |              ^^^^^^ second mutable borrow occurs here
5 |     println!("{r1} {r2}");
  |                -- first borrow later used here`,
      },
      {
        type: "p",
        text: "راه‌حل محدود کردن عمر قرض با بلوک است؛ قرض‌ها با پایان scope‌شان تمام می‌شوند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده — محدود کردن عمر قرض",
        text: `fn main() {
    let mut s = String::from("rust");

    {
        let r1 = &mut s; // قرض فقط داخل این بلوک زنده است
        r1.push('!');
    } // r1 اینجا تمام می‌شود

    let r2 = &mut s; // حالا مجاز است
    r2.push('?');
    println!("{s}"); // rust!?
}`,
      },
      {
        type: "p",
        text: "همین قانون برای ترکیب قرض تغییرناپذیر و تغییرپذیر هم برقرار است؛ اگر داده‌ای قرض فقط‌خواندنی فعال دارد، قرض تغییرپذیر رد می‌شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — قرض تغییرپذیر حین قرض‌های فقط‌خواندنی",
        text: `fn main() {
    let mut s = String::from("rust");

    let r1 = &s; // قرض فقط‌خواندنی اول
    let r2 = &s; // قرض فقط‌خواندنی دوم — مشکلی ندارد
    let r3 = &mut s; // خطا — حین قرض‌های فعالِ فقط‌خواندنی
    println!("{r1} {r2} {r3}");
}`,
      },
      {
        type: "p",
        text: "نکته مهم: اگر r1 و r2 بعداً استفاده نمی‌شدند، همین کد مجاز بود! عمر قرض تا آخرین استفاده است نه تا پایان بلوک. این قابلیت به Non-Lexical Lifetimes یا NLL معروف است و سخت‌گیری کامپایلر را عملاً خیلی کم‌دردسر می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد مجاز به لطف NLL",
        text: `fn main() {
    let mut s = String::from("rust");

    let r1 = &s;
    println!("{r1}"); // آخرین استفاده از r1 — قرض از اینجا تمام است

    let r2 = &mut s; // پس این مجاز است
    r2.push('!');
    println!("{s}");
}`,
      },
      { type: "h3", text: "ارجاع dangling ممنوع" },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — ارجاع به داده مرده",
        text: `fn dangle() -> &String {
    let s = String::from("rust");
    &s // s در پایان تابع drop می‌شود؛ این ارجاع به مقدار مرده اشاره می‌کند
}

fn main() {
    let r = dangle();
    println!("{r}");
}`,
      },
      {
        type: "code",
        lang: "text",
        title: "خروجی کامپایلر",
        text: `error[E0106]: missing lifetime specifier
 --> src/main.rs:1:16
  |
1 | fn dangle() -> &String {
  |                ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from`,
      },
      {
        type: "p",
        text: "کامپایلر درست می‌گوید: مقدار s با پایان تابع آزاد می‌شود و ارجاع بازگشتی به هیچ‌جا اشاره می‌کند. در زبان‌های دیگر این دقیقاً همان Use-After-Free است که ممکن است ماه‌ها بعد در production انفجار بدهد؛ در راست اصلاً کامپایل نمی‌شود. راه‌حل ساده است — مالکیت را برگردانید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده",
        text: `fn no_dangle() -> String {
    String::from("rust") // مالکیت بیرون منتقل می‌شود — هیچ مشکلی نیست
}

fn main() {
    let s = no_dangle();
    println!("{s}");
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "وقتی پیام خطای borrowing را می‌بینید، سه چیز را چک کنید: عمر قرض را محدودتر کنید (بلوک)، ترتیب استفاده‌ها را عوض کنید، یا اگر واقعاً نیاز دارید مقدار را clone کنید. در ۹۰ درصد موارد راه‌حل اول تمیزترین است.",
      },
    ],
    keyPoints: [
      "& قرض فقط‌خواندنی است و &mut قرض تغییرپذیر",
      "یا دقیقاً یک &mut فعال یا هر تعداد & فعال — هرگز هر دو هم‌زمان",
      "عمر قرض تا آخرین استفاده است (NLL) نه تا پایان بلوک متنی",
      "ارجاع dangling در زمان کامپایل رد می‌شود؛ به‌جای آن مالکیت برگردانید",
      "این قوانین Data Race و Use-After-Free را بدون Garbage Collector حذف می‌کنند",
    ],
    tags: ["borrowing", "references", "مالکیت"],
  },
  {
    slug: "slices",
    title: "اسلایس‌ها",
    en: "Slices",
    stage: 3,
    minutes: 15,
    summary:
      "اسلایس ارجاعی به بخشی پیوسته از یک مجموعه بدون کپی است؛ با بازنویسی تابع first_word می‌بینیم چطور نوع &str یک خطای منطقی را به خطای کامپایل تبدیل می‌کند.",
    blocks: [
      {
        type: "p",
        text: "اسلایس (slice) نوعی ارجاع به بخش پیوسته‌ای از یک مجموعه است — نه کپی، فقط یک نگاه به داده موجود. معروف‌ترین اسلایس در راست &str است که بخشی از یک رشته را نمایندگی می‌کند. برای دیدن ارزش واقعی اسلایس‌ها، اول مسئله را بدون آن حل می‌کنیم تا ضعفش را ببینیم.",
      },
      { type: "h3", text: "مسئله: تابع first_word بدون اسلایس" },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اول — بازگشت اندیس",
        text: `fn first_word_index(s: &String) -> usize {
    let bytes = s.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return i; // اندیس اولین فاصله
        }
    }
    s.len() // رشته بدون فاصله بود؛ کل رشته اولین کلمه است
}

fn main() {
    let s = String::from("hello world");
    let index = first_word_index(&s);
    println!("اولین کلمه تا اندیس {index} است"); // 5
}`,
      },
      {
        type: "p",
        text: "این کد درست کار می‌کند اما یک مشکل طراحی دارد: عددی که برمی‌گردد مستقل از رشته است. اگر بعد از گرفتن اندیس، رشته تغییر کند، اندیس بی‌معنا می‌شود و کامپایلر هم خبر ندارد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "باگ منطقی که کامپایلر نمی‌بیند",
        text: `fn first_word_index(s: &String) -> usize {
    let bytes = s.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return i;
        }
    }
    s.len()
}

fn main() {
    let mut s = String::from("hello world");
    let index = first_word_index(&s); // اندیس ۵
    s.clear(); // رشته خالی شد، ولی index همچنان ۵ است
    println!("اندیس: {index}"); // کامپایل می‌شود و عدد بی‌معنا می‌دهد
}`,
      },
      { type: "h3", text: "نحو اسلایس" },
      {
        type: "p",
        text: "اسلایس با بازه نوشته می‌شود: &s[start..end] یعنی از بایت start تا قبل از end. حذف start یعنی از ابتدا، حذف end یعنی تا انتها، حذف هر دو یعنی کل مجموعه:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let s = String::from("hello world");

    let hello = &s[0..5]; // بایت‌های ۰ تا ۵ (بدون خود ۵)
    let world = &s[6..];  // از بایت ۶ تا انتها
    let all = &s[..];     // کل رشته

    println!("{hello} — {world} — {all}");

    // اسلایس روی آرایه هم دقیقاً همین‌طور است:
    let nums = [1, 2, 3, 4, 5];
    let middle: &[i32] = &nums[1..4];
    println!("{middle:?}"); // [2, 3, 4]
}`,
      },
      { type: "h3", text: "راه‌حل: بازگشت اسلایس به‌جای اندیس" },
      {
        type: "p",
        text: "حالا first_word را طوری بازنویسی می‌کنیم که به‌جای عدد، خود کلمه را به‌صورت &str برگرداند. چون اسلایس یک قرض از رشته اصلی است، کامپایلر می‌تواند تضمین کند تا وقتی نتیجه زنده است، رشته اصلی تغییر نمی‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده با &str",
        text: `fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return &s[..i]; // بخشی از رشته اصلی — بدون هیچ کپی
        }
    }
    s // رشته بدون فاصله بود؛ کل رشته اولین کلمه است
}

fn main() {
    let s = String::from("hello world");
    let word = first_word(&s); // &String خودکار به &str تبدیل می‌شود
    println!("اولین کلمه: {word}");

    // حالا تلاش برای تغییر رشته حین قرض، خطای کامپایل می‌گیرد:
    // s.clear();
    // error: cannot borrow s as mutable because it is also borrowed as immutable
    println!("{word}");
}`,
      },
      {
        type: "p",
        text: "قشنگی کار اینجاست: باگ منطقیِ «اندیس منقضی‌شده» که در نسخه اول فقط در runtime قابل کشف بود، به خطای کامپایل تبدیل شد. کامپایلر می‌داند word تا آخرین استفاده‌اش رشته s را قرض دارد، پس تغییر s در این بازه رد می‌شود.",
      },
      { type: "h3", text: "چرا &str امضای بهتری از &String است" },
      {
        type: "list",
        items: [
          "&str هم رشته literal را می‌پذیرد، هم &String را، هم برش یک String را — تبدیل خودکار (deref coercion) این کار را می‌کند.",
          "تابعی که فقط می‌خواهد بخواند به مالکیت heap نیاز ندارد؛ &String سخت‌گیرانه‌تر از لازم است.",
          "در کد حرفه‌ای راست، پارامترهای رشته‌ای تقریباً همیشه &str هستند و &String یک بوی کد (code smell) حساب می‌شود.",
        ],
      },
      {
        type: "note",
        tone: "warn",
        text: "برش رشته با اندیس بایت انجام می‌شود نه کاراکتر. با متن فارسی که هر حرفش ۲ بایت است اگر برش وسط کاراکتر بیفتد، در runtime پنیک می‌گیرید: byte index is not a char boundary. جزئیات کامل این موضوع در درس String مرحله ۳ب آمده است.",
      },
    ],
    keyPoints: [
      "اسلایس ارجاع به بخشی پیوسته از داده بدون کپی است",
      "نحو &s[a..b] روی String، رشته‌ها و آرایه‌ها کار می‌کند",
      "بازگشت &str به‌جای usize، خطای منطقی را به خطای کامپایل تبدیل می‌کند",
      "&String به‌طور خودکار به &str coerce می‌شود؛ پس پارامتر را &str بگیرید",
      "اسلایس‌ها قرض هستند؛ تا وقتی زنده‌اند داده اصلی قابل تغییر نیست",
    ],
    tags: ["slices", "str", "borrowing"],
  },
  {
    slug: "structs",
    title: "ساختارها",
    en: "Structs",
    stage: 3,
    minutes: 18,
    summary:
      "struct ابزار ساخت نوع داده سفارشی در راست است؛ سه شکل struct، نمونه‌سازی با shorthand و update syntax، مالکیت فیلدها و سبک داده‌محور را در این درس می‌بینیم.",
    blocks: [
      {
        type: "p",
        text: "struct در راست معادل class در زبان‌های دیگر است، اما فقط داده نگه می‌دارد؛ رفتار (متدها) جداگانه با impl به آن وصل می‌شود که موضوع درس بعدی است. سه شکل struct داریم و هر کدام کاربرد خودش را دارد.",
      },
      { type: "h3", text: "Struct با فیلد نام‌دار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct User {
    username: String,
    email: String,
    age: u8,
    active: bool,
}

fn main() {
    // نمونه‌سازی — برخلاف آرگومان‌های تابع، ترتیب فیلدها مهم نیست
    let mut user1 = User {
        username: String::from("sara"),
        email: String::from("sara@example.com"),
        active: true,
        age: 29,
    };

    // دسترسی و تغییر فیلد با نقطه
    user1.age = 30;
    println!("{} ({}) — {} ساله", user1.username, user1.email, user1.age);
}`,
      },
      { type: "h3", text: "Field init shorthand و struct update syntax" },
      {
        type: "p",
        text: "اگر نام متغیر محلی با نام فیلد یکی باشد، می‌توانید از خلاصه‌نویسی استفاده کنید. و برای ساختن نمونه جدید از روی نمونه دیگر، نحو ..base بقیه فیلدها را کپی یا منتقل می‌کند:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct User {
    username: String,
    email: String,
    age: u8,
    active: bool,
}

fn main() {
    let username = String::from("ali");
    let age = 31;

    // shorthand: وقتی نام متغیر == نام فیلد
    let user1 = User {
        username, // به‌جای username: username
        email: String::from("ali@example.com"),
        age, // به‌جای age: age
        active: true,
    };

    // بقیه فیلدها را از user1 بردار
    let user2 = User {
        email: String::from("ali.work@example.com"),
        ..user1
    };

    println!("{} — {}", user2.username, user2.email);
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "دقت کنید ..user1 فیلدهای غیر Copy مثل username (از نوع String) را move می‌کند؛ پس بعد از این خط استفاده از user1.username خطا می‌دهد. اگر همه فیلدها Copy بودند (مثلاً همه u32) نمونه اصلی دست‌نخورده می‌ماند.",
      },
      { type: "h3", text: "Tuple struct و Unit struct" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// tuple struct — نوع متمایز با فیلدهای بی‌نام
struct Point(i32, i32);

// newtype pattern: دو نوع «عدد» که دیگر با هم اشتباه نمی‌شوند
struct Meters(u32);
struct Millimeters(u32);

// unit struct — بدون هیچ داده‌ای؛ بیشتر برای نوع‌گذاری و trait ها
struct AlwaysEqual;

fn main() {
    let p = Point(3, 4);
    println!("x = {} و y = {}", p.0, p.1);

    let height = Meters(180);
    let thickness = Millimeters(25);
    println!("{} متر و {} میلی‌متر", height.0, thickness.0);
    // let wrong: Meters = thickness; // خطا: حتی با داده یکسان، نوع‌ها متفاوت‌اند

    let marker = AlwaysEqual;
    let _ = marker;
}`,
      },
      { type: "h3", text: "مالکیت فیلدها" },
      {
        type: "p",
        text: "struct مالک فیلدهایش است؛ وقتی struct از scope خارج شود همه فیلدهایش drop می‌شوند. اگر فیلدی از نوع غیر Copy باشد، برداشتن آن از struct یعنی move و باقی struct ناقص می‌شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "کد خطادار — برداشتن فیلد غیر Copy",
        text: `struct Owner {
    name: String,
}

fn main() {
    let o = Owner {
        name: String::from("rust"),
    };

    let name = o.name; // فیلد String به بیرون move شد
    println!("{name}");

    println!("{}", o.name); // خطا: value borrowed here after move
}`,
      },
      {
        type: "p",
        text: "اگر فقط می‌خواهید داده را بخوانید، ارجاع بگیرید تا مالکیت جابه‌جا نشود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "نسخه اصلاح‌شده — قرض به‌جای move",
        text: `struct Owner {
    name: String,
}

fn main() {
    let o = Owner {
        name: String::from("rust"),
    };

    let len = o.name.len(); // قرض موقت؛ مالکیت جابه‌جا نمی‌شود
    println!("{} و طولش {}", o.name, len); // هر دو استفاده مجاز است
}`,
      },
      { type: "h3", text: "سبک داده‌محور" },
      {
        type: "p",
        text: "در راست معمولاً داده را در struct جمع می‌کنیم و توابعی می‌نویسیم که روی آن داده کار می‌کنند؛ به این سبک برنامه‌نویسی داده‌محور می‌گویند. مثال کلاسیک مستندات رسمی، مستطیل و مساحت است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[derive(Debug)]
struct Rect {
    width: u32,
    height: u32,
}

fn area(rect: &Rect) -> u32 {
    rect.width * rect.height
}

fn can_hold(outer: &Rect, inner: &Rect) -> bool {
    outer.width > inner.width && outer.height > inner.height
}

fn main() {
    let big = Rect {
        width: 30,
        height: 50,
    };
    let small = Rect {
        width: 10,
        height: 20,
    };

    println!("مساحت big: {}", area(&big));
    println!("big میزبان small است؟ {}", can_hold(&big, &small));
    println!("{big:?}"); // خروجی Debug به لطف derive
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "ویژگی #[derive(Debug)] را به struct ها اضافه کنید تا با {:?} قابل چاپ شوند؛ عملاً اولین derive هر نوع جدید است. در درس بعدی همین توابع area و can_hold را به متدهای Rect تبدیل می‌کنیم تا API خواناتری بگیریم.",
      },
    ],
    keyPoints: [
      "سه شکل struct: فیلد نام‌دار، tuple struct و unit struct",
      "ترتیب فیلدها در نمونه‌سازی مهم نیست و دسترسی با نقطه انجام می‌شود",
      "shorthand و ..base نمونه‌سازی را کوتاه می‌کنند اما ممکن است فیلدها را move کنند",
      "struct مالک فیلدهایش است؛ فیلد غیر Copy پس از move دیگر قابل استفاده نیست",
      "برای چاپ با {:?} از #[derive(Debug)] استفاده کنید",
    ],
    tags: ["structs", "types", "data"],
  },
  {
    slug: "method-impl",
    title: "متدها و بلوک impl",
    en: "Methods and impl Blocks",
    stage: 3,
    minutes: 16,
    summary:
      "با impl رفتار را به نوع وصل می‌کنیم: متدها با receiver های &self و &mut self و self، توابع وابسته با :: و ساخت زنجیره متدها برای API های روان.",
    blocks: [
      {
        type: "p",
        text: "در درس قبل توابع area و can_hold را به‌صورت توابع آزاد نوشتیم که &Rect می‌گرفتند. راه بهتر، وصل کردن آن‌ها به خود Rect است با بلوک impl. نتیجه، API ای خواناتر است: rect.area() به‌جای area(&rect). در راست مفهوم کلاس و وراثت نداریم؛ اما با struct و impl و trait ها، همان نظم و حتی بیشتر به دست می‌آید.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[derive(Debug)]
struct Rect {
    width: u32,
    height: u32,
}

impl Rect {
    // تابع وابسته (associated function) — سازنده معمول این نوع
    fn new(width: u32, height: u32) -> Self {
        Self { width, height }
    }

    // متد با &self — فقط می‌خواند
    fn area(&self) -> u32 {
        self.width * self.height
    }

    // متد با &mut self — داده را تغییر می‌دهد
    fn grow(&mut self, by: u32) {
        self.width += by;
        self.height += by;
    }

    fn can_hold(&self, other: &Rect) -> bool {
        self.width > other.width && self.height > other.height
    }
}

fn main() {
    let mut r = Rect::new(30, 50);
    println!("مساحت: {}", r.area());
    r.grow(5);
    println!("{r:?}");
    println!("جای کافی دارد؟ {}", r.can_hold(&Rect::new(10, 20)));
}`,
      },
      { type: "h3", text: "سه شکل receiver: &self و &mut self و self" },
      {
        type: "list",
        items: [
          "&self — قرض فقط‌خواندنی از نمونه؛ رایج‌ترین حالت برای متدهایی که فقط می‌خوانند.",
          "&mut self — قرض تغییرپذیر؛ متد قرار است داده داخلی را عوض کند.",
          "self — مالکیت را می‌گیرد؛ بعد از فراخوانی، نمونه دیگر قابل استفاده نیست. مناسب تبدیل و مصرف، مثل to_vec یا into_iter.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "متد مصرف‌کننده با self",
        text: `#[derive(Debug)]
struct Buffer {
    data: String,
}

impl Buffer {
    fn new() -> Self {
        Self {
            data: String::new(),
        }
    }

    fn push(&mut self, c: char) {
        self.data.push(c);
    }

    // متد مصرف‌کننده: مالکیت را می‌گیرد و نوع دیگری تحویل می‌دهد
    fn into_uppercase(self) -> String {
        self.data.to_uppercase()
    }
}

fn main() {
    let mut b = Buffer::new();
    b.push('a');
    b.push('b');
    let text = b.into_uppercase(); // b از اینجا مصرف شد
    println!("{text}");
    // println!("{b:?}"); // خطا: b مالکیتش منتقل شده
}`,
      },
      { type: "h3", text: "توابع وابسته (Associated Functions)" },
      {
        type: "p",
        text: "توابعی داخل impl که receiver ندارند، توابع وابسته نام دارند و با :: صدا زده می‌شوند نه با نقطه. رایج‌ترین کاربردشان سازنده‌هاست؛ الگوی new تقریباً در همه کریت‌های اکوسیستم دیده می‌شود:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Point {
    x: f64,
    y: f64,
}

impl Point {
    fn new(x: f64, y: f64) -> Self {
        Self { x, y }
    }

    fn origin() -> Self {
        Self { x: 0.0, y: 0.0 }
    }

    fn distance(&self, other: &Point) -> f64 {
        ((self.x - other.x).powi(2) + (self.y - other.y).powi(2)).sqrt()
    }
}

fn main() {
    let a = Point::new(0.0, 0.0); // با ::
    let b = Point { x: 3.0, y: 4.0 }; // یا مستقیم با struct literal
    let c = Point::origin();

    println!("فاصله a تا b: {}", a.distance(&b)); // 5
    println!("فاصله a تا c: {}", a.distance(&c)); // 0
}`,
      },
      { type: "h3", text: "زنجیره متدها (Method Chaining)" },
      {
        type: "p",
        text: "اگر متدهایی بنویسید که مالکیت را می‌گیرند (self) و نسخه جدیدی از همان نوع (Self) برمی‌گردانند، می‌توان آن‌ها را پشت سر هم زنجیر کرد؛ همان سبکی که در builder ها و iterator ها می‌بینید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[derive(Debug)]
struct Rect {
    width: u32,
    height: u32,
}

impl Rect {
    fn new() -> Self {
        Self {
            width: 0,
            height: 0,
        }
    }

    fn width(mut self, w: u32) -> Self {
        self.width = w;
        self
    }

    fn height(mut self, h: u32) -> Self {
        self.height = h;
        self
    }
}

fn main() {
    let r = Rect::new().width(30).height(50);
    println!("{r:?}"); // Rect { width: 30, height: 50 }
}`,
      },
      { type: "h3", text: "متد در برابر تابع آزاد" },
      {
        type: "list",
        items: [
          "متد زیر namespace نوعش می‌آید؛ r.area() خواناتر و قابل کشف‌تر از area(&r) است.",
          "autocomplete و مستندات IDE فقط متدهای همان نوع را پیشنهاد می‌دهند؛ کشف API آسان‌تر می‌شود.",
          "راست deref خودکار دارد: r.area() در واقع Rect::area(&r) است؛ به همین دلیل اپراتور -> مثل ++C وجود ندارد و همه‌چیز با نقطه کار می‌کند.",
          "تابع آزاد وقتی منطقی است که نوع را شما تعریف نکرده‌اید (نوع دیگران) یا عملیات بین چند نوع بی‌ربط است.",
        ],
      },
      {
        type: "note",
        tone: "info",
        text: "Self داخل impl یعنی «همان نوعی که داریم رویش impl می‌کنیم» — پس Self { width, height } معادل Rect { width, height } است. اگر روزی نام نوع را عوض کنید، Self لازم نیست تغییر کند.",
      },
    ],
    keyPoints: [
      "بلوک impl توابع را به نوع می‌چسباند؛ receiver اولین پارامتر متد است",
      "&self فقط‌خواندنی، &mut self تغییردهنده، self مصرف‌کننده با انتقال مالکیت",
      "توابع بدون receiver با :: صدا زده می‌شوند؛ الگوی new برای سازنده‌ها استاندارد است",
      "Self یعنی همان نوعِ در حال پیاده‌سازی",
      "متدهایی که self می‌گیرند و Self برمی‌گردانند زنجیره متد می‌سازند",
      "deref خودکار یعنی هیچ اپراتور -> در راست لازم نیست",
    ],
    tags: ["متدها", "impl", "method-chaining"],
  },
  {
    slug: "enums",
    title: "Enum ها",
    en: "Enums",
    stage: 3,
    minutes: 20,
    summary:
      "enum در راست خیلی قوی‌تر از enum های C یا Java است: هر variant می‌تواند داده با شکل متفاوت حمل کند؛ Option و Result دو enum بنیادی زبان‌اند و با impl می‌توان برای enum متد نوشت.",
    blocks: [
      {
        type: "p",
        text: "enum یعنی «یک مقدار که یکی از چند variant است». تفاوت بزرگ راست با زبان‌های دیگر این است که هر variant می‌تواند داده با نوع و شکل کاملاً متفاوت حمل کند — به همین دلیل به آن tagged union هم می‌گویند. نتیجه این است که خیلی از مدل‌سازی‌های دنیای واقعی مستقیم و ایمن در نوع‌ها جا می‌گیرند.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `// هر variant می‌تواند شکل داده متفاوتی داشته باشد
enum Shape {
    Circle { radius: f64 },
    Rectangle { width: f64, height: f64 },
    Point, // بدون هیچ داده‌ای
}

fn describe(shape: &Shape) -> String {
    match shape {
        Shape::Circle { radius } => format!("دایره با شعاع {radius}"),
        Shape::Rectangle { width, height } => format!("مستطیل {width}×{height}"),
        Shape::Point => "نقطه".to_string(),
    }
}

fn main() {
    let s1 = Shape::Circle {
        radius: 2.5,
    };
    let s2 = Shape::Rectangle {
        width: 3.0,
        height: 4.0,
    };
    let s3 = Shape::Point;

    println!("{}", describe(&s1));
    println!("{}", describe(&s2));
    println!("{}", describe(&s3));
}`,
      },
      {
        type: "p",
        text: "این اولین برخورد شما با match است؛ فعلاً کافی است بدانید match مقدار را با تک‌تک variant ها مقایسه می‌کند و داده‌های داخل variant را هم باز می‌کند. در مرحله ۳ب به‌طور کامل روی الگوها کار می‌کنیم.",
      },
      { type: "h3", text: "Enum به‌عنوان tagged union" },
      {
        type: "p",
        text: "در زبان C، union فقط یک فضای حافظه مشترک بین چند تفسیر است و یادش نمی‌ماند کدام variant فعلاً فعال است؛ خواندن variant اشتباه یعنی undefined behavior. enum راست در کنار داده، یک برچسب (tag) هم نگه می‌دارد که می‌گوید الان کدام variant فعال است — و کامپایلر اجازه نمی‌دهد variant اشتباه خوانده شود.",
      },
      {
        type: "list",
        items: [
          "union در C: بدون tag؛ خواندن variant اشتباه undefined behavior است.",
          "enum در Java یا C#: فقط مجموعه‌ای از ثابت‌های نام‌دار؛ نمی‌تواند داده متنوع حمل کند.",
          "sealed class در Kotlin و discriminated union در TypeScript: نزدیک‌ترین معادل‌های enum راست.",
          "enum در راست: tag + داده + بررسی exhaustive در زمان کامپایل — هیچ حالتی از قلم نمی‌افتد.",
        ],
      },
      { type: "h3", text: "Option<T> — جایگزین null" },
      {
        type: "p",
        text: "کتابخانه استاندارد راست با enum ساخته شده. معروف‌ترینش Option<T> است که مفهوم «ممکن است مقداری نباشد» را مدل می‌کند و دقیقاً جای null را می‌گیرد:",
      },
      {
        type: "code",
        lang: "rust",
        title: "تعریف داخل کتابخانه استاندارد + استفاده",
        text: `// این تعریف در کتابخانه استاندارد است:
// enum Option<T> {
//     Some(T),
//     None,
// }

fn find_user(id: u32) -> Option<String> {
    match id {
        1 => Some(String::from("سارا")),
        2 => Some(String::from("علی")),
        _ => None,
    }
}

fn main() {
    let found = find_user(1);
    match found {
        Some(name) => println!("پیدا شد: {name}"),
        None => println!("کاربر وجود ندارد"),
    }

    // کامپایلر اجازه نمی‌دهد احتمال None بودن را نادیده بگیرید:
    // let name: String = find_user(3);
    // خطا: انتظار String بود، Option<String> آمد — باید ابتدا بازش کنید
}`,
      },
      {
        type: "p",
        text: "به همین دلیل NullPointerException در راست وجود ندارد: هیچ مقدار عادی null نیست و هر مقدارِ ممکن‌الغیب باید در Option بپیچد و هر دو حالتش مدیریت شود.",
      },
      { type: "h3", text: "Result<T, E> — جایگزین exception" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn parse_age(input: &str) -> Result<u8, String> {
    match input.trim().parse::<u8>() {
        Ok(age) => Ok(age),
        Err(_) => Err(format!("«{input}» عدد معتبری بین ۰ تا ۲۵۵ نیست")),
    }
}

fn main() {
    for input in ["25", "بدون عدد"] {
        match parse_age(input) {
            Ok(age) => println!("سن: {age}"),
            Err(e) => println!("خطا: {e}"),
        }
    }
}`,
      },
      { type: "h3", text: "نوشتن متد برای enum" },
      {
        type: "p",
        text: "دقیقاً مثل struct، با impl می‌توانید متد به enum اضافه کنید و داخل آن با match روی variant ها تصمیم بگیرید:",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `enum Shape {
    Circle { radius: f64 },
    Rectangle { width: f64, height: f64 },
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
            Shape::Rectangle { width, height } => width * height,
        }
    }
}

fn main() {
    let c = Shape::Circle { radius: 1.0 };
    let r = Shape::Rectangle {
        width: 2.0,
        height: 3.0,
    };
    println!("{:.2} و {:.2}", c.area(), r.area()); // 3.14 و 6.00
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "قاعده سرانگشتی مدل‌سازی: هر وقت حالت‌های ممکن یک مقدار را در کامنت یا در ذهنتان شمرده می‌شوید، آن را enum تعریف کنید. کامپایلر بعداً همه‌جا یادتان می‌آورد که حالت جدید را مدیریت کنید — اسم این پدیده «make invalid states unrepresentable» است.",
      },
    ],
    keyPoints: [
      "enum راست می‌تواند در هر variant داده با شکل متفاوت حمل کند (tagged union)",
      "match برای باز کردن variant ها ضروری است و exhaustive بودن را بررسی می‌کند",
      "Option<T> جایگزین null است و مدیریت None را کامپایلر الزامی می‌کند",
      "Result<T, E> جایگزین exception برای خطاهای قابل بازیابی است",
      "متدها با impl روی enum مثل struct پیاده می‌شوند",
    ],
    tags: ["enum", "option", "result"],
  },
];
