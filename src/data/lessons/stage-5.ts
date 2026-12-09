import type { Lesson } from "@/data/types";

/** مرحله ۵ — بخش «مفاهیم پیشرفته»: کلوژرها، ایتراتورها، اشاره‌گرهای هوشمند، هم‌روندی و async */
export const lessonsStage5: Lesson[] = [
  {
    slug: "closures",
    title: "کلوژرها",
    en: "Closures",
    stage: 5,
    minutes: 25,
    summary:
      "کلوژرها توابع بی‌نام هستند که می‌توانند متغیرهای اطراف خود را بگیرند. سینتکس، استنتاج نوع، سه trait برای گرفتن محیط و ذخیره کلوژر در struct را یاد می‌گیریم.",
    blocks: [
      {
        type: "p",
        text: "کلوژر (Closure) تابعی بی‌نام است که می‌تواند در لحظه تعریف، متغیرهای محیط اطرافش را «بگیرد» و درون خود نگه دارد. این قابلیت پایه سبک کدنویسی مدرن راست است: filter و map ایتراتورها، کال‌بک‌ها و کد هم‌روندی همه با کلوژر کار می‌کنند.",
      },
      { type: "h3", text: "سینتکس و استنتاج نوع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let add = |a: i32, b: i32| a + b; // با نوع صریح
    let double = |x| x * 2;           // نوع از استفاده استنتاج می‌شود

    println!("{}", add(2, 3));  // 5
    println!("{}", double(21)); // 42

    // کلوژر متغیرهای اطراف را از محیط می‌گیرد:
    let factor = 3;
    let scale = |x| x * factor;
    println!("{}", scale(7)); // 21
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "تفاوت مهم با توابع generic: هر کلوژر یک نوع یکتا و نامرئی دارد و فقط یک نوع آرگومان استنتاج می‌کند. اگر double را یک‌بار با i32 صدا بزنید، دفعه بعد نمی‌توانید f64 بدهید — مگر آن را در تابعی generic تعریف کنید.",
      },
      { type: "h3", text: "گرفتن محیط: قرض‌دادن یا مالکیت" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let mut count = 0;

    // گرفتن با ارجاع تغییرپذیر (&mut count):
    let mut inc = || count += 1;
    inc();
    inc();
    println!("count = {count}"); // 2 — وام پس داده شده

    // گرفتن با مالکیت (move) — برای ارسال به نخ یا کانال ضروری است:
    let name = String::from("راست");
    let greet = move || println!("سلام، {name}!");
    greet();
    // از اینجا به بعد name دیگر قابل استفاده نیست؛ مالکیت داخل کلوژر است
}`,
      },
      {
        type: "p",
        text: "به‌طور پیش‌فرض کلوژر کم‌ترین سطح دسترسی را می‌گیرد: اگر فقط بخواند با ارجاع (&)، اگر بنویسد با ارجاع تغییرپذیر (&mut) و اگر بخواهد مقدار را مصرف کند با مالکیت (move). کلیدواژه move گرفتن را اجباری و کامل می‌کند — همه چیز با مالکیت منتقل می‌شود.",
      },
      { type: "h3", text: "سه trait: FnOnce، FnMut و Fn" },
      {
        type: "list",
        items: [
          "FnOnce — با مالکیت مقادیر گرفته‌شده کار می‌کند؛ فقط یک بار قابل فراخوانی است.",
          "FnMut — با ارجاع تغییرپذیر (&mut) به محیط دسترسی دارد؛ چند بار قابل فراخوانی.",
          "Fn — فقط می‌خواند (&)؛ چند بار قابل فراخوانی و آزادترین حالت.",
          "سلسله‌مراتب: هر Fn و FnMut هست، FnOnce هم هست؛ هر چیزی که FnMut است، FnOnce هم هست.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        title: "کلوژر به‌عنوان آرگومان",
        text: `fn apply<F: Fn(i32) -> i32>(f: F, value: i32) -> i32 {
    f(value)
}

fn main() {
    let n = 10;
    println!("{}", apply(|x| x + n, 5)); // 15
}`,
      },
      { type: "h3", text: "استفاده عملی در ایتراتورها" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let nums = vec![1, 2, 3, 4, 5, 6];

    // iter() روی &i32 حرکت می‌کند؛ با الگوی &&n مقدار را باز می‌کنیم:
    let evens: Vec<i32> = nums.iter().filter(|&&n| n % 2 == 0).copied().collect();
    let doubled: Vec<i32> = nums.iter().map(|n| n * 2).collect();

    println!("{evens:?}");   // [2, 4, 6]
    println!("{doubled:?}"); // [2, 4, 6, 8, 10, 12]
}`,
      },
      { type: "h3", text: "ذخیره کلوژر در struct" },
      {
        type: "code",
        lang: "rust",
        title: "با generic و impl Trait",
        text: `struct Greeter<F> {
    name: String,
    formatter: F,
}

impl<F: Fn(&str) -> String> Greeter<F> {
    fn greet(&self) -> String {
        (self.formatter)(&self.name)
    }
}

fn main() {
    let g = Greeter {
        name: "سارا".into(),
        formatter: |name| format!("سلام، {name} عزیز!"),
    };
    println!("{}", g.greet());
}`,
      },
      {
        type: "code",
        lang: "rust",
        title: "با Box<dyn Fn> — وقتی نوع را نمی‌خواهید فاش کنید",
        text: `struct Filter {
    rule: Box<dyn Fn(i32) -> bool>,
}

impl Filter {
    fn new(rule: impl Fn(i32) -> bool + 'static) -> Self {
        Filter { rule: Box::new(rule) }
    }

    fn matches(&self, n: i32) -> bool {
        (self.rule)(n)
    }
}

fn main() {
    let evens = Filter::new(|n| n % 2 == 0);
    println!("{}", evens.matches(4)); // true
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "با generic هزینه انتزاع صفر دارید ولی هر F یک نوع جدید می‌سازد. با Box<dyn Fn> یک نوع واحد و آرایه‌پذیر دارید ولی فراخوانی از جدول vtable رد می‌شود. راه سوم: آرگومان را با impl Fn بپذیرید (بدون generic نوشتن) که برای توابع کوتاه خواناتر است.",
      },
    ],
    keyPoints: [
      "سینتکس |args| body است و کلوژر می‌تواند متغیرهای محیط را بگیرد",
      "سه trait: FnOnce (یک‌بار)، FnMut (با &mut)، Fn (فقط خواندن)",
      "move گرفتن را با مالکیت اجباری می‌کند — لازم برای thread و async",
      "کلوژر به‌عنوان آرگومان: با باund generic، impl Fn یا Box<dyn Fn>",
      "هر کلوژر نوع یکتا دارد و استنتاج نوع فقط یک‌بار انجام می‌شود",
      "ذخیره در struct یا با generic یا با Box<dyn Fn> ممکن است",
    ],
    tags: ["closure", "fn-trait", "capture"],
  },
  {
    slug: "iterators",
    title: "ایتراتورها",
    en: "Iterators",
    stage: 5,
    minutes: 22,
    summary:
      "trait Iterator و متد next هسته مدل حرکت روی داده در راست است. متدهای adapter و consumer را می‌آموزیم، یک Iterator سفارشی می‌سازیم و می‌بینیم چرا این مدل بدون هزینه است.",
    blocks: [
      {
        type: "p",
        text: "هر چیزی که در راست حرکت‌پذیر است، trait Iterator را پیاده کرده که فقط یک متد الزامی دارد: next() که Option<Item> برمی‌گرداند — None یعنی تمام شد. زیبایی مدل این‌جاست: وقتی next را پیاده کنید، ده‌ها متد آماده از sum تا collect و map فوراً برایتان فعال می‌شوند.",
      },
      { type: "h3", text: "ساخت Iterator سفارشی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `struct Countdown {
    current: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.current == 0 {
            return None;
        }
        let value = self.current;
        self.current -= 1;
        Some(value)
    }
}

fn main() {
    let mut c = Countdown { current: 3 };
    assert_eq!(c.next(), Some(3));
    assert_eq!(c.next(), Some(2));
    assert_eq!(c.next(), Some(1));
    assert_eq!(c.next(), None);

    // چون Iterator پیاده شده، همه متدهای آماده فعال‌اند:
    let sum: u32 = Countdown { current: 5 }.sum();
    println!("{sum}"); // 15
}`,
      },
      { type: "h3", text: "دو دسته متد: adapter و consumer" },
      {
        type: "list",
        items: [
          "adapter ها ایتراتور جدیدی برمی‌گردانند و تنبل هستند: map، filter، take، skip، zip، chain، enumerate، rev، step_by",
          "consumer ها ایتراتور را مصرف می‌کنند و نتیجه می‌دهند: sum، collect، fold، for_each، min، max، count، any، all، find",
          "متدهای adapter فقط وقتی یک consumer صدا زده شود اجرا می‌شوند — ایتراتورها تنبل (lazy) هستند",
        ],
      },
      { type: "h3", text: "متدهای consumer" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let nums = vec![4, 1, 3, 10, 7];

    let sum: i32 = nums.iter().sum();
    let max = nums.iter().max(); // Option<&i32>
    let total = nums.iter().fold(1, |acc, x| acc * x); // با مقدار اولیه
    nums.iter().for_each(|x| print!("{x} "));
    println!();

    let evens: Vec<&i32> = nums.iter().filter(|x| **x % 2 == 0).collect();

    println!("sum={sum}, max={max:?}, total={total}, evens={evens:?}");
    // sum=25, max=Some(10), total=840, evens=[4, 10]
}`,
      },
      { type: "h3", text: "متدهای adapter" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let a = [1, 2, 3];
    let b = [10, 20];

    let chained: Vec<i32> = a.iter().chain(b.iter()).copied().collect();
    let zipped: Vec<(i32, i32)> = a.iter().copied().zip(b.iter().copied()).collect();
    let slice: Vec<i32> = (0..10).step_by(2).skip(1).take(3).collect();
    let indexed: Vec<String> = a
        .iter()
        .enumerate()
        .map(|(i, v)| format!("{i}: {v}"))
        .collect();

    println!("{chained:?}"); // [1, 2, 3, 10, 20]
    println!("{zipped:?}");  // [(1, 10), (2, 20)]
    println!("{slice:?}");   // [2, 4, 6]
    println!("{indexed:?}"); // ["0: 1", "1: 2", "2: 3"]
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "چون adapter ها تنبل‌اند، هیچ چیز میان‌مریزی ساخته نمی‌شود: (0..1_000_000).map(f).filter(g).take(3) فقط سه عنصر را پردازش می‌کند نه یک میلیون‌تا!",
      },
      { type: "h3", text: "ایتراتور در برابر حلقه for — انتزاع صفر" },
      {
        type: "code",
        lang: "rust",
        title: "دو شکل از یک کار",
        text: `// حلقه سنتی با شاخص و شرط:
let mut total = 0;
for i in 0..nums.len() {
    if nums[i] % 2 == 0 {
        total += nums[i] * 2;
    }
}

// همان کار با ایتراتور:
let total: i32 = nums.iter().filter(|x| *x % 2 == 0).map(|x| x * 2).sum();`,
      },
      {
        type: "p",
        text: "کدام سریع‌تر است؟ پاسخ: هر دو کد ماشین یکسانی تولید می‌کنند. چون adapter ها روی stack کار می‌کنند و کامپایلر آن‌ها را به‌طور کامل درون‌خطی (inline) می‌کند، چک‌های حدود آرایه هم حذف می‌شوند. این همان انتزاع صفر (Zero-Cost Abstraction) است: سطح انتزاعِ بالا به بهانه سرعت نیست.",
      },
      {
        type: "note",
        tone: "warn",
        text: "تنها جایی که ایتراتور می‌تواند کندتر شود، استفاده نابجا از collect() برای ساخت Vec موقت وسط زنجیره است — تا جای ممکن collect را فقط در انتها صدا بزنید.",
      },
    ],
    keyPoints: [
      "Iterator فقط next را پیاده می‌کند؛ None یعنی پایان",
      "adapter ها (map، filter، take و...) تنبل‌اند؛ consumer ها (sum، collect، fold) اجرا می‌کنند",
      "ایتراتورها بهینه‌تر از حلقه دستی نیستند و کندتر هم نیستند — کد ماشین یکسان است",
      "collect() با Turbofish یعنی ::<Vec<_>> نوع خروجی را مشخص می‌کند",
      "با impl Iterator برای هر نوع داده سفارشی می‌توانید سازوکار آماده را داشته باشید",
      "fold حالت کلی sum و reduce است",
    ],
    tags: ["iterator", "lazy", "zero-cost"],
  },
  {
    slug: "box",
    title: "Box<T> — اشاره‌گر به heap",
    en: "Box<T>",
    stage: 5,
    minutes: 15,
    summary:
      "Box ساده‌ترین اشاره‌گر هوشمند است: مقدار را در heap می‌گذارد و مالکیت را حفظ می‌کند. برای recursion، اشیای بزرگ و انتزاع‌های یک‌ضلعی استفاده می‌شود.",
    blocks: [
      {
        type: "p",
        text: "Box<T> یک اشاره‌گر هوشمند است که مقدار T را در heap ذخیره می‌کند و خودش روی stack فقط یک اشاره‌گر کوچک است. Box هیچ کپی‌کاری یا شمارش مرجع ندارد — فقط مالکیت را منتقل می‌کند و وقتی از scope خارج شود، مقدار heap را خودکار آزاد می‌کند.",
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    // مقدار در heap؛ خود Box فقط یک اشاره‌گر کوچک روی stack است:
    let b = Box::new(5);
    println!("b = {b}"); // deref خودکار: مثل خود مقدار استفاده می‌شود

    // داده بزرگ را می‌توان به heap منتقل کرد تا stack سبک بماند:
    let big = Box::new([0u8; 10_000]);
    println!("طول: {}", big.len());

    // Box مالکیت را با move منتقل می‌کند، مثل هر مقدار دیگر:
    let moved = b;
    println!("moved = {moved}");
}`,
      },
      { type: "h3", text: "کاربرد اصلی: ساختارهای بازگشتی" },
      {
        type: "p",
        text: "بدون Box، تعریف یک enum بازگشتی غیرممکن است: اندازه List به خود List وابسته می‌شود و کامپایلر اندازه بی‌نهایت حساب می‌کند. Box این حلقه را می‌شکند چون اندازه اشاره‌گر ثابت است:",
      },
      {
        type: "code",
        lang: "rust",
        title: "لیست پیوندی بازگشتی (Cons List)",
        text: `enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

fn sum_list(list: &List) -> i32 {
    match list {
        // در الگو، next از نوع &Box<List> است؛
        // هنگام فراخوانی تابع با deref coercion به &List تبدیل می‌شود:
        Cons(value, next) => value + sum_list(next),
        Nil => 0,
    }
}

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
    println!("جمع: {}", sum_list(&list)); // 6
}`,
      },
      { type: "h3", text: "stack در برابر heap — چرا Box؟" },
      {
        type: "list",
        items: [
          "stack سریع است ولی اندازه همه مقادیر باید در کامپایل معلوم باشد؛ Box برای اندازه‌های نامشخص یا بزرگ.",
          "داده‌هایی که باید از یک تابع با عمر طولانی‌تر «فرار» کنند می‌توانند با Box در heap بمانند.",
          "Box برای trait object ها: Box<dyn Error> یا Box<dyn Fn> — اندازه پویا با انتزاع ثابت.",
          "بیشتر وقت‌ها به Box نیاز ندارید: Vec و String خودشان heap را مدیریت می‌کنند.",
        ],
      },
      { type: "h3", text: "Deref و Drop خودکار" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `fn main() {
    let boxed_name = Box::new(String::from("ali"));

    // Box<T> از trait Deref استفاده می‌کند: متدهای T مثل len روی خود Box صدا زده می‌شوند:
    println!("طول: {}", boxed_name.len());

    // Deref coercion: &Box<String> جایی که &String یا &str می‌خواهند کار می‌کند:
    let s: &str = &boxed_name;
    println!("به‌صورت slice: {s}");

    // در پایان scope، Drop خودکار صدا زده می‌شود:
    // اول خود Box و بعد مقدار داخل heap آزاد می‌شود — بدون leak، بدون دستکاری دستی
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "سه اشاره‌گر هوشمند اصلی را با هم مقایسه کنید: Box مالکیت تک‌نفره، Rc مالکیت اشتراکی تک‌نخی، Arc مالکیت اشتراکی چندنخی. اگر فقط به heap نیاز دارید، Box کافی و سبک‌ترین است.",
      },
    ],
    keyPoints: [
      "Box مقدار را در heap ذخیره می‌کند و مالکیت تک‌نفره دارد",
      "حل تعارض اندازه در ساختارهای بازگشتی مثل Cons List",
      "Deref خودکار باعث می‌شود Box مثل خود مقدار استفاده شود",
      "Drop خودکار حافظه heap را هنگام خروج از scope آزاد می‌کند",
      "دریچه اصلی به trait object ها مثل Box<dyn Error>",
    ],
    tags: ["box", "heap", "smart-pointer"],
  },
  {
    slug: "rc-refcell",
    title: "Rc، RefCell و Arc",
    en: "Rc, RefCell and Arc",
    stage: 5,
    minutes: 25,
    summary:
      "وقتی مالکیت تک‌نفره جواب نمی‌دهد: Rc برای مالکیت اشتراکی با شمارش مرجع، RefCell برای تغییرپذیری در زمان اجرا و Arc برای نسخه چندنخی. قوانین borrowing این‌جا runtime هستند.",
    blocks: [
      {
        type: "p",
        text: "مدل مالکیت راست یک مالک دارد — اما گاهی واقعاً چند مالک لازم دارید: گره‌های درخت که از چند مسیر قابل دسترس‌اند، گراف‌های اشتراکی یا مقادیری که بین کلوژرها جابه‌جا می‌شوند. Rc با شمارش مرجع چند مالک می‌سازد و RefCell قوانین borrowing را از کامپایل به زمان اجرا منتقل می‌کند.",
      },
      { type: "h3", text: "Rc — شمارش مرجع" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::rc::Rc;

fn main() {
    let data = Rc::new(vec![1, 2, 3]);

    // Rc::clone شمارنده را بالا می‌برد؛ داده کپی نمی‌شود:
    let a = Rc::clone(&data);
    let b = data.clone(); // همان Rc::clone است

    println!("تعداد مالک: {}", Rc::strong_count(&data)); // 3

    println!("{}", a.len()); // خواندن از طریق هر مالک

    // وقتی a و b از scope خارج شوند شمارنده کم می‌شود؛
    // رسیدن شمارنده به صفر یعنی آزادسازی داده
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "هیچ‌وقت Rc::new(data.clone()) ننویسید تا «کپی امن» داشته باشید — Rc::clone(&data) ارزان است چون فقط یک عدد را زیاد می‌کند؛ اما clone روی داده واقعاً کپی می‌کند.",
      },
      { type: "h3", text: "RefCell — قوانین borrowing در زمان اجرا" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cell::RefCell;

fn main() {
    let cell = RefCell::new(5);

    {
        // قوانین borrowing همین‌جا در runtime بررسی می‌شوند:
        let mut w = cell.borrow_mut();
        *w += 1;
        // اگر اینجا borrow() دیگری بگیریم، در اجرا panic می‌کنیم!
    } // وام با drop شدن w پس داده می‌شود

    let r1 = cell.borrow();
    let r2 = cell.borrow(); // دو خواننده هم‌زمان مجاز است
    println!("{r1} {r2}"); // 6 6
}`,
      },
      {
        type: "p",
        text: "interior mutability یعنی «تغییرپذیری درون تغییرناپذیری»: متغیر cell تغییرناپذیر است ولی مقدار داخلش را می‌توان عوض کرد. کامپایلر دیگر حافظ you را نیست — اگر قوانین را نشکنید (هر زمان یا چند borrower تغییرپذیر یا چند خواننده)، panic می‌گیرید نه Data Race.",
      },
      { type: "h3", text: "الگوی درخت اشتراکی: Rc<RefCell<T>>" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
struct Node {
    value: i32,
    children: Vec<Rc<RefCell<Node>>>,
}

fn main() {
    let leaf1 = Rc::new(RefCell::new(Node { value: 3, children: vec![] }));
    let leaf2 = Rc::new(RefCell::new(Node { value: 5, children: vec![] }));

    let root = Rc::new(RefCell::new(Node {
        value: 10,
        children: vec![Rc::clone(&leaf1), Rc::clone(&leaf2)],
    }));

    // تغییر یک گره از طریق هر مالک ممکن است:
    leaf1.borrow_mut().value = 30;
    println!("{:?}", root.borrow().children[0].borrow().value); // 30
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "ترکیب Rc و RefCell خطر بن‌بست راست‌به‌راستی دارد: اگر دو گره به هم Rc نگه دارند، شمارنده هرگز صفر نمی‌شود و Memory Leak می‌گیرید. راه‌حل، Weak::from یا Rc::downgrade برای یکی از لینک‌هاست که شمارنده قوی را بالا نمی‌برد.",
      },
      { type: "h3", text: "Arc — نسخه چندنخی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::Arc;

fn main() {
    // Rc بین نخ‌ها قابل ارسال نیست (کامپایلر جلویش را می‌گیرد).
    // Arc یعنی Atomic Rc: شمارش مرجع با عملیات اتمی:
    let shared = Arc::new(vec![1, 2, 3]);

    let handle = std::thread::spawn({
        let shared = Arc::clone(&shared);
        move || println!("در نخ: {:?}", shared)
    });

    println!("در main: {:?}", shared);
    handle.join().unwrap();
}`,
      },
      {
        type: "list",
        items: [
          "Rc — مالکیت اشتراکی، فقط تک‌نخی، هزینه عملیات اتمی ندارد",
          "Arc — همان Rc با شمارش اتمی؛ هزینه کمی دارد ولی بین نخ‌ها مجاز است",
          "RefCell — تغییرپذیری درون تغییرناپذیری در runtime، فقط تک‌نخی",
          "Mutex — معادل چندنخیِ RefCell؛ قفل دارد و بحث مسموم‌شدنش را در درس کانال‌ها و Mutex می‌بینیم",
        ],
      },
    ],
    keyPoints: [
      "Rc چند مالک با شمارش مرجع می‌سازد؛ Rc::clone فقط شمارنده را زیاد می‌کند",
      "RefCell قوانین borrowing را به runtime منتقل می‌کند؛ نقض قوانین panic می‌دهد",
      "interior mutability یعنی تغییر مقدار از پشت مرجع تغییرناپذیر",
      "الگوی درخت اشتراکی Rc<RefCell<T>> برای گره‌های چندمالک",
      "دوره‌های Rc باعث Memory Leak می‌شوند؛ Weak برای شکستن دوره",
      "Rc و RefCell تک‌نخی‌اند؛ Arc نسخه اتمی برای چندنخی",
    ],
    tags: ["rc", "refcell", "arc", "interior-mutability"],
  },
  {
    slug: "threads",
    title: "نخ‌ها با std::thread",
    en: "Threads",
    stage: 5,
    minutes: 20,
    summary:
      "با thread::spawn نخ می‌سازیم، با join منتظرش می‌مانیم، با move closure داده را امن منتقل می‌کنیم و با thread::scope قرض‌دادن بدون مالکیت را می‌بینیم.",
    blocks: [
      {
        type: "p",
        text: "نخ‌ها (Threads) ابزار پایه هم‌روندی در راست‌اند و مستقیماً از سیستم‌عامل می‌آیند. راست هیچ Runtime اضافه‌ای روی آن‌ها نمی‌گذارد؛ اما کامپایلر با trait های Send و Sync مطمئن می‌شود داده‌ای که بین نخ‌ها می‌رود واقعاً امن است — همان هم‌روندی بدون ترس.",
      },
      { type: "h3", text: "spawn و join" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;
use std::time::Duration;

fn main() {
    let handle = thread::spawn(|| {
        for i in 1..4 {
            println!("نخ کارگر: {i}");
            thread::sleep(Duration::from_millis(10));
        }
        42 // مقدار بازگشتی نخ
    });

    println!("main کار خودش را می‌کند");

    let result = handle.join().unwrap(); // منتظر پایان نخ می‌مانیم
    println!("نتیجه از نخ: {result}");   // 42
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "اگر join را صدا نزنید ممکن است main زودتر تمام شود و نخ کارگر وسط کار کشته شود. همیشه یا join کنید یا صریحاً detached بودن را در نظر بگیرید.",
      },
      { type: "h3", text: "انتقال داده با move closure" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;

fn main() {
    let data = vec![1, 2, 3];

    // بدون move کامپایل نمی‌شود: ممکن است نخ از main طولانی‌تر عمر کند
    let handle = thread::spawn(move || println!("{:?}", data));

    // data از این‌جا دیگر قابل استفاده نیست؛ مالکیت به نخ رفت
    handle.join().unwrap();
}`,
      },
      {
        type: "p",
        text: "بدون move، کلوژر فقط ارجاع به data می‌گیرد — و کامپایلر نمی‌تواند تضمین کند main زنده می‌ماند تا نخ تمام شود. move مالکیت را کامل به نخ می‌برد و مشکل عمر را ریشه‌ای حل می‌کند. برای اشتراک به‌جای انتقال، از Arc (درس Rc و Arc) استفاده می‌کنید.",
      },
      { type: "h3", text: "thread::scope — قرض‌دادن بدون move" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::thread;

fn main() {
    let nums = vec![1, 5, 2, 8, 3];

    // نخ‌های داخل scope حتماً قبل از پایان scope join می‌شوند؛
    // پس قرض‌دادن ارجاع بدون move مجاز است:
    let max = thread::scope(|s| {
        s.spawn(|| {
            println!("نخ ۱ دید: {:?}", nums); // فقط &nums
        });

        let half = &nums[nums.len() / 2..];
        s.spawn(move || {
            println!("نخ ۲ دید: {:?}", half); // با move هم اشکالی ندارد
        });

        nums.iter().max().copied().unwrap()
    });

    println!("بیشینه: {max}"); // 8
}`,
      },
      {
        type: "note",
        tone: "tip",
        text: "thread::scope از نسخه ۱٫۶۳ پایدار شد و برای کار با ارجاع‌ها بسیار تمیزتر از کلون‌کردن و Arc است. فقط یادتان باشد قرض‌هایی که می‌دهید باید تا پایان scope زنده باشند.",
      },
      { type: "h3", text: "هزینه و زمان‌بندی" },
      {
        type: "list",
        items: [
          "ایجاد نخ ارزان‌تر از پردازه است ولی رایگان نیست: چند ده میکروثانیه به‌علاوه رزرو استک (معمولاً چند مگابایت مجازی).",
          "زمان‌بندی را سیستم‌عامل انجام می‌دهد؛ برنامه کنترل مستقیمی روی preempt شدن ندارد.",
          "برای کارهای CPU-bound تعداد بهینه معمولاً حدود تعداد هسته‌های فیزیکی است.",
          "برای ده‌ها هزار کار کوچک و کارهای منتظر I/O، مدل async (درس‌های بعدی) بهینه‌تر است.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "برای پردازش موازی داده‌ای (مثل جمع روی آرایه بزرگ) نیازی به مدیریت دستی نخ‌ها نیست: کریت rayon با par_iter() همین کار را با همان قوانین ایمنی انجام می‌دهد.",
      },
    ],
    keyPoints: [
      "thread::spawn نخ می‌سازد و join منتظر پایانش می‌ماند و مقدارش را برمی‌گرداند",
      "move closure مالکیت داده را به نخ منتقل می‌کند تا مشکل عمر حل شود",
      "thread::scope اجازه قرض‌دادن ارجاع را می‌دهد چون join را تضمین می‌کند",
      "trait های Send و Sync مرز امن بودن داده بین نخ‌ها را تعیین می‌کنند",
      "برای CPU-bound تعداد نخ ≈ تعداد هسته؛ برای I/O منتظر async بهتر است",
      "rayon برای موازی‌سازی داده‌ای آماده است",
    ],
    tags: ["thread", "concurrency", "spawn", "scope"],
  },
  {
    slug: "channels-mutex",
    title: "کانال‌ها و Mutex",
    en: "Channels and Mutex",
    stage: 5,
    minutes: 25,
    summary:
      "دو راه ارتباط نخ‌ها: گذر پیام با کانال mpsc و اشتراک حالت با Mutex و Arc. مالکیت‌گذاری پیام‌ها، قفل‌گذاری و PoisonError و انتخاب میان دو الگو را یاد می‌گیریم.",
    blocks: [
      {
        type: "p",
        text: "دو فلسفه برای هم‌روندی هست: message passing — نخ‌ها فقط پیام رد و بدل می‌کنند و چیزی به اشتراک نمی‌گذارند — و shared state — داده مشترک با قفل محافظت می‌شود. راست هر دو را در کتابخانه استاندارد دارد و کامپایلر هر دو را ایمن نگه می‌دارد.",
      },
      { type: "h3", text: "کانال mpsc — گذر پیام" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::mpsc;
use std::thread;

fn main() {
    // mpsc: multiple producer, single consumer
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        for msg in ["سلام", "از", "نخ"] {
            tx.send(msg).unwrap(); // مالکیت مقدار به گیرنده منتقل می‌شود
        }
        // tx اینجا drop می‌شود → کانال بسته می‌شود
    });

    // حلقه for روی rx تا بسته‌شدن کانال ادامه دارد:
    for received in rx {
        println!("دریافت شد: {received}");
    }
}`,
      },
      {
        type: "p",
        text: "نکته کلیدی مدل مالکیت در کانال‌ها: بعد از send، مقدار مالکش عوض می‌شود و فرستنده دیگر به آن دسترسی ندارد — کامپایلر تضمین می‌کند نمی‌توانید داده‌ای را که فرستاده‌اید تغییر دهید. send اگر گیرنده drop شده باشد Err می‌دهد و recv هم بلاک می‌کند تا پیام برسد یا کانال بسته شود.",
      },
      { type: "h3", text: "چند فرستنده" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<String>();

    for id in 0..3 {
        let tx = tx.clone(); // هر نخ نسخه خودش را دارد
        thread::spawn(move || {
            tx.send(format!("پیام از نخ {id}")).unwrap();
        });
    }
    drop(tx); // نسخه اصلی را هم ببند تا حلقه گیرنده تمام شود

    for msg in rx {
        println!("{msg}");
    }
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "فراموش کردن drop(tx) از خطاهای کلاسیک است: تا آخرین Sender زنده است، حلقه گیرنده هرگز تمام نمی‌شود و برنامه معلق می‌ماند.",
      },
      { type: "h3", text: "Mutex — قفل به حالت مشترک" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::sync::Mutex;

fn main() {
    let m = Mutex::new(5);

    {
        // lock یک Result برمی‌گرداند — اگر نخ دیگری موقع قفل panic کرده باشد
        // Mutex مسموم (poisoned) می‌شود و PoisonError می‌گیرید:
        let mut num = m.lock().unwrap();
        *num = 10;
    } // قفل با drop شدن guard خودکار آزاد می‌شود

    println!("{:?}", m.lock().unwrap()); // 10
}`,
      },
      {
        type: "p",
        text: "Mutex در راست با تیپ‌سیستم قفل‌شده: داده داخلش فقط از طریق guard در دسترس است، پس عملاً غیرممکن است یادتان برود قفل را آزاد کنید یا داده بدون قفل بخوانید. PoisonError هم امکان امنیتی است: اگر نخ حامل قفل panic کند، داده ممکن است ناسازگار باشد؛ unwrap کردن این وضعیت را به فراخوان می‌اندازد.",
      },
      { type: "h3", text: "ترکیب کلاسیک: Arc<Mutex<T>>" },
      {
        type: "code",
        lang: "rust",
        title: "شمارنده مشترک بین ۱۰ نخ",
        text: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            let mut n = counter.lock().unwrap();
            *n += 1;
        })); // قفل با پایان بلاک بلافاصله آزاد می‌شود
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("نتیجه: {}", *counter.lock().unwrap()); // 10 — بدون Data Race
}`,
      },
      { type: "h3", text: "message passing یا shared state؟" },
      {
        type: "list",
        items: [
          "message passing — معمولاً تمیزتر و ساده‌تر برای استدلال؛ مالکیت هر پیام مشخص است.",
          "shared state — برای داده‌ای که واقعاً باید قابل تغییر از همه‌جا باشد؛ دقیق‌تر ولی مستعد deadlock.",
          "شعار Go می‌گوید: با ارتباط به اشتراک فکر کن نه با اشتراک به ارتباط — در راست هم راهنمای خوبی است.",
          "RwLock نسخه انعطاف‌پذیرتر Mutex است: چند خواننده هم‌زمان یا یک نویسنده — برای داده‌های بیشترخوانده‌شده.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "قانون طلایی: قفل را در کوچک‌ترین بلاک ممکن نگه دارید. هر چیزی که بین lock و پایان کار می‌کنید (مخصوصاً I/O و محاسبه سنگین) دامنه contention را بزرگ می‌کند.",
      },
    ],
    keyPoints: [
      "mpsc چند فرستنده و یک گیرنده دارد؛ send مالکیت پیام را منتقل می‌کند",
      "بسته‌شدن کانال وقتی است که همه Sender ها drop شوند",
      "Mutex داده را درون قفل نگه می‌دارد؛ guard با drop خودکار قفل را آزاد می‌کند",
      "پanic نخِ حامل قفل باعث PoisonError در lock بعدی می‌شود",
      "Arc<Mutex<T>> الگوی استاندارد حالت مشترک بین نخ‌ها",
      "RwLock برای داده‌های بیشترخوانده‌شده، کانال برای معماری پیام‌محور",
    ],
    tags: ["channel", "mpsc", "mutex", "concurrency"],
  },
  {
    slug: "async-await",
    title: "async/await و Future ها",
    en: "Async/Await",
    stage: 5,
    minutes: 28,
    summary:
      "مدل async راست بدون Runtime داخلی است: Future ها تنبل‌اند، await آن‌ها را poll می‌کند و executor مانند tokio آن‌ها را می‌چرخاند. تفاوت با نخ‌ها و join! و select! را یاد می‌گیریم.",
    blocks: [
      {
        type: "p",
        text: "async/await در راست مدل هم‌روندی همکاری‌محور است: هزاران task روی چند نخِ کم جا می‌گیرند چون هر task فقط موقع انتظار (I/O یا تایمر) نخ را رها می‌کند. تفاوت مهم با زبان‌های دیگر: راست Future را در کتابخانه استاندارد دارد ولی Runtime را نه — باید یکی مثل tokio انتخاب کنید.",
      },
      { type: "h3", text: "پیش‌نیاز: وابستگی runtime" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
tokio = { version = "1", features = ["full"] }`,
      },
      { type: "h3", text: "async fn و .await" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::time::Duration;

// async fn در واقع یک impl Future<Output = String> برمی‌گرداند:
async fn fetch(id: u32) -> String {
    tokio::time::sleep(Duration::from_millis(100)).await;
    format!("پاسخ {id}")
}

#[tokio::main]
async fn main() {
    let a = fetch(1).await;   // تا اتمام منتظر می‌مانیم — بدون بلاک‌کردن نخ!
    let b = fetch(2).await;
    println!("{a} — {b}");
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "await فقط داخل context یعنی async fn یا async block ممکن است. و آگاه باشید: async fn اصلیِ شما (مثل main) باید توسط runtime اجرا شود — #[tokio::main] یک main معمولی می‌سازد که runtime را راه می‌اندازد و async fn شما را block_on می‌کند.",
      },
      { type: "h3", text: "Future ها تنبل هستند" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `async fn fetch(id: u32) -> String {
    tokio::time::sleep(std::time::Duration::from_millis(100)).await;
    format!("پاسخ {id}")
}

#[tokio::main]
async fn main() {
    // فراخوانی fetch هنوز هیچ کاری انجام نمی‌دهد؛ فقط یک Future ساخته شده:
    let fut = fetch(1);

    // کد دیگر... هنوز هیچ sleep اتفاق نیفتاده!

    let a = fut.await; // الان poll شدن شروع می‌شود
    let b = fetch(2).await;
    println!("{a} — {b}");

    // برای اجرای هم‌زمان دو کار، بدون spawn:
    let (x, y) = tokio::join!(fetch(3), fetch(4));
    println!("{x} — {y}");
}`,
      },
      {
        type: "p",
        text: "این تنبلی عمدی است: هزینه‌ای برای کاری که شاید لازم نشود ندارید و کنترل کامل دارید که چه چیزی کجا اجرا شود. اما اگر Future را await یا spawn نکنید، هیچ‌وقت اجرا نمی‌شود — از خطاهای رایج «کدم کار نکرد» همین است.",
      },
      { type: "h3", text: "Pinning مفهومی" },
      {
        type: "p",
        text: "Future ها اغلب ساختارهای خودارجاع‌اند: یک مرحله به خروجی مرحله قبلی داخل خود همان Future اشاره می‌کند. اگر کامپایلر اجازه دهد چنین مقداری در حافظه جابه‌جا شود، اشاره‌گرها خراب می‌شوند. برای همین قبل از poll شدن باید با Pin در جایشان «سنجاق» شوند: Pin یعنی این مقدار از این‌جا به بعد دیگر move نمی‌شود. در کد روزمره معمولاً از این جزئیات پنهانید، اما وقتی پیام خطای Pin ظاهر شد می‌دانید از کجاست.",
      },
      { type: "h3", text: "executor در برابر runtime" },
      {
        type: "list",
        items: [
          "executor مسئول poll کردن Future ها است: هر Future را تا Ready شدن پیش می‌برد و موقع انتظار کنار می‌گذارد.",
          "runtime کامل‌تر است: executor به‌علاوه reactor برای I/O (epoll/kqueue)، تایمرها و استخر نخ‌های worker.",
          "بدون runtime، Future فقط یک شیء بی‌حرکت است — trait Future در std هیچ executor ای ندارد.",
          "tokio محبوب‌ترین runtime است؛ گزینه‌های دیگر async-std و smol هستند و کد async شما با همه سازگار است.",
        ],
      },
      { type: "h3", text: "async در برابر نخ — چه وقت کدام؟" },
      {
        type: "list",
        items: [
          "async برای تعداد زیاد کار منتظر I/O: هزاران اتصال شبکه، کلاینت HTTP، سرور.",
          "نخ برای کارهای CPU-bound یا فراخوانی کد بلاک‌کننده (مثل کتابخانه C) که نمی‌تواند await کند.",
          "async تنبل و همکارانه است؛ نخ پیش‌داختی (preemptive) و مدیریتش با سیستم‌عامل.",
          "هر تابع async باید runtime داشته باشد؛ هر تابع sync روی هر نخی اجرا می‌شود — مزیت سازگاری.",
        ],
      },
      { type: "h3", text: "join! و select!" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `async fn fetch(id: u32) -> String {
    tokio::time::sleep(std::time::Duration::from_millis(100)).await;
    format!("پاسخ {id}")
}

#[tokio::main]
async fn main() {
    // join!: صبر برای اتمام همه؛ نتیجه تاپل است:
    let (a, b) = tokio::join!(fetch(1), fetch(2));
    println!("{a} و {b}");

    // select!: اولین branch تمام‌شده برنده است؛ بقیه کنار گذاشته می‌شوند:
    tokio::select! {
        msg = fetch(3) => println!("اول این رسید: {msg}"),
        _ = tokio::time::sleep(std::time::Duration::from_millis(50)) => {
            println!("وقت تمام شد قبل از پاسخ");
        }
    }
}`,
      },
      {
        type: "note",
        tone: "warn",
        text: "دو محدودیت مهم در دنیای async: اول، Future ای که با tokio::spawn روی نخ‌های مختلف اجرا می‌شود باید Send و 'static باشد. دوم، نگه داشتن std::sync::MutexGuard روی سراسر await کاری می‌کند که Future شما Send نباشد — در کد async از tokio::sync::Mutex استفاده کنید.",
      },
    ],
    keyPoints: [
      "async fn یک impl Future برمی‌گرداند؛ Future ها تا await یا spawn شدن هیچ کاری نمی‌کنند",
      "await بدون بلاک‌کردن نخ منتظر می‌ماند؛ بقیه task ها همان نخ را استفاده می‌کنند",
      "Pinning به‌خاطر ساختارهای خودارجاع Future لازم است",
      "executor بدون runtime معنا ندارد؛ tokio رایج‌ترین runtime است",
      "join! همه را منتظر می‌ماند؛ select! اولین را می‌پذیرد",
      "Spawn شدن نیازمند Send + 'static است؛ قفل را با tokio::sync::Mutex نگه دارید",
    ],
    tags: ["async", "await", "future", "tokio"],
  },
  {
    slug: "tokio",
    title: "ران‌تایم Tokio",
    en: "The Tokio Runtime",
    stage: 5,
    minutes: 25,
    summary:
      "Tokio محبوب‌ترین runtime async راست است: ماکرو main، ابزارهای زمان‌بندی، شبکه غیربلاک‌کننده، spawn و کانال‌های خودش. یک echo server واقعی می‌سازیم و کریت‌های همراه را مرور می‌کنیم.",
    blocks: [
      {
        type: "p",
        text: "چرا اصلاً runtime لازم است؟ چون trait Future در std فقط یک ماشین حالت است؛ کسی باید آن را poll کند، هنگام انتظار کنار بگذارد و با آماده شدن I/O دوباره بیدارش کند. Tokio این ماشین‌خانه را می‌چرخاند: استخر نخ‌های worker، scheduler کار-محور، reactor شبکه و تایمر.",
      },
      { type: "h3", text: "نصب و #[tokio::main]" },
      {
        type: "code",
        lang: "toml",
        title: "Cargo.toml",
        text: `[dependencies]
tokio = { version = "1", features = ["full"] }`,
      },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[tokio::main]
async fn main() {
    println!("سلام از داخل runtime!");
    // این ماکرو در واقع می‌سازد:
    // fn main() { tokio::runtime::Builder::new_multi_thread()
    //     .enable_all().build().unwrap().block_on(async { ... }) }
}`,
      },
      {
        type: "p",
        text: "به‌طور پیش‌فرض tokio::main نسخه multi_thread را می‌سازد: به تعداد هسته‌های CPU نخ worker دارد و task ها روی آن‌ها بالانس می‌شوند. با worker_threads = 4 یا با Builder فلور current_thread (تک‌نخی، برای تست و ابزارهای سبک) می‌توانید تنظیمش کنید.",
      },
      { type: "h3", text: "زمان‌بندی با tokio::time" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use std::time::Duration;
use tokio::time::{interval, sleep};

#[tokio::main]
async fn main() {
    // هرگز در کد async از thread::sleep استفاده نکنید — نخ را بلاک می‌کند:
    sleep(Duration::from_secs(1)).await;

    let mut tick = interval(Duration::from_millis(500));
    for i in 0..3 {
        tick.tick().await;
        println!("تیک {i}");
    }
}`,
      },
      { type: "h3", text: "شبکه: یک echo server واقعی" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    println!("در حال گوش دادن روی 8080");

    loop {
        let (mut socket, addr) = listener.accept().await?;

        // برای هر اتصال یک task مستقل — هزاران اتصال هم‌زمان ممکن است:
        tokio::spawn(async move {
            println!("اتصال از {addr}");
            let mut buf = [0u8; 1024];
            loop {
                match socket.read(&mut buf).await {
                    Ok(0) | Err(_) => return, // بسته شدن اتصال
                    Ok(n) => {
                        // همان داده‌ای که خواندیم را برمی‌گردانیم:
                        if socket.write_all(&buf[..n]).await.is_err() {
                            return;
                        }
                    }
                }
            }
        });
    }
}`,
      },
      {
        type: "note",
        tone: "info",
        text: "با telnet 127.0.0.1 8080 امتحانش کنید: هر چیزی تایپ کنید همان را برمی‌گرداند. برای تست هم‌زمانی چند پنجره ترمینال باز کنید — همه روی چند نخِ محدود runtime زندگی می‌کنند.",
      },
      { type: "h3", text: "Spawn و JoinHandle" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[tokio::main]
async fn main() {
    // spawn یک task مستقل می‌سازد که ممکن است روی نخ worker دیگری اجرا شود:
    let handle = tokio::spawn(async {
        // Future باید Send + 'static باشد؛ پس کلوژر معمولاً move است
        21 * 2
    });

    let result = handle.await.unwrap(); // JoinHandle<i32>
    println!("{result}"); // 42
}`,
      },
      { type: "h3", text: "کانال tokio::sync::mpsc" },
      {
        type: "code",
        lang: "rust",
        title: "src/main.rs",
        text: `#[tokio::main]
async fn main() {
    // کانال با ظرفیت ۱۶ — ارسال تا پر شدن صف await می‌شود:
    let (tx, mut rx) = tokio::sync::mpsc::channel::<String>(16);

    tokio::spawn(async move {
        tx.send("سلام از task".into()).await.unwrap();
        tx.send("پیام دوم".into()).await.unwrap();
    });

    while let Some(msg) = rx.recv().await {
        println!("{msg}");
    }
}`,
      },
      {
        type: "p",
        text: "کانال async با کانال std دو تفاوت اصلی دارد: send و recv خودشان await هستند و گیرنده می‌تواند چند task باشد (با کانال unbounded یا clon کردن rx در watch و broadcast). برای ارتباط بین task ها در اکوسیستم tokio، کانال انتخاب اول است نه قفل.",
      },
      { type: "h3", text: "کریت‌های همراه اکوسیستم tokio" },
      {
        type: "list",
        items: [
          "hyper — کتابخانه HTTP سطح پایین که پشت خیلی از فریم‌ورک‌هاست (نسخه ۱).",
          "axum — فریم‌ورک وب رسمی خانواده tokio، ارگونومیک و ساده (نسخه ۰٫۸).",
          "reqwest — کلاینت HTTP راحت با پشتیبانی JSON و TLS (نسخه ۰٫۱۲).",
          "tower — لایه middleware و service برای خلاقیت در router ها و کلاینت‌ها.",
          "tracing — لاگ و ابزار ساختاریافته که با async عالی کار می‌کند.",
        ],
      },
      {
        type: "note",
        tone: "tip",
        text: "در مرحله بعد با axum یک API واقعی می‌سازیم و در بخش اکوسیستم وب همه این کریت‌ها را در عمل به هم وصل می‌کنیم.",
      },
    ],
    keyPoints: [
      "Tokio استخر نخ‌های worker با scheduler کار-محور دارد؛ پیش‌فرض به‌تعداد هسته‌ها",
      "#[tokio::main] main را می‌پیچد و runtime را block_on می‌کند",
      "در کد async فقط از tokio::time::sleep استفاده کنید، نه thread::sleep",
      "tokio::spawn برای هر اتصال یک task می‌سازد و JoinHandle برای نتیجه",
      "کانال tokio::sync::mpsc برای ارتباط بین task ها انتخاب اول است",
      "hyper و axum و reqwest و tower و tracing ستون‌های اکوسیستم‌اند",
    ],
    tags: ["tokio", "runtime", "async", "tcp"],
  },
];
