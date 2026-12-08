import type { Exercise } from "@/data/types";

/**
 * تمرین‌های متوسط به سبک مسیر Rust در Exercism.
 * هر تمرین شامل صورت مسئله، مثال، راهنمای مرحله‌ای، راه‌حل کامل، تست و توضیح است.
 */
export const exercisesMedium: Exercise[] = [
  {
    slug: "anagram",
    title: "آنگرام",
    en: "Anagram",
    difficulty: "medium",
    concepts: ["strings", "sorting"],
    statement: [
      "آنگرام واژه‌ای است که از چیدن دوباره‌ی حروف واژه‌ی دیگر ساخته می‌شود؛ مثلاً «listen» و «silent» آنگرام یکدیگرند، چون هر دو دقیقاً همین حروف را با تعداد یکسان دارند. مهم نیست حروف چگونه چیده شده‌اند، فقط ترکیبشان اهمیت دارد.",
      "تابعی به نام anagrams_for بنویسید که دو ورودی می‌گیرد: واژه‌ی اصلی و فهرستی از نامزدها؛ و فهرستی از نامزدهایی را برگرداند که آنگرام واقعی واژه‌ی اصلی‌اند. ترتیب خروجی باید همان ترتیب نامزدها در ورودی باشد و شکل اصلی نامزدها هم حفظ شود.",
      "مقایسه باید به بزرگ و کوچکی حروف بی‌تفاوت باشد؛ «Orchestra» و «Carthorse» آنگرام یکدیگرند. اما هر واژه آنگرامِ خودش نیست: اگر نامزدی دقیقاً همان واژه باشد — حتی با حروفی متفاوت در بزرگی — باید کنار گذاشته شود.",
      "راه ساده‌ی مقایسه این است که حروف هر واژه را کوچک کنیم، مرتب کنیم و دو نتیجه را بسنجیم؛ اگر یکسان بودند، دو واژه آنگرام‌اند.",
    ],
    example: [
      {
        input: 'anagrams_for("listen", ["enlists", "google", "inlets", "banana"])',
        output: '["inlets"]',
      },
      {
        input: 'anagrams_for("diaper", ["hello", "world", "arsity"])',
        output: "[]",
        note: "هیچ‌کدام از نامزدها آنگرام واقعی نیستند.",
      },
      {
        input: 'anagrams_for("Go", ["go", "Go", "gO"])',
        output: "[]",
        note: "واژه آنگرام خودش نیست؛ حتی با بزرگی متفاوت حروف.",
      },
    ],
    hints: [
      "یک تابع کمکی بنویسید که رشته را به حروف کوچک تبدیل کند، حروفش را مرتب کند و به‌صورت Vec<char> برگرداند؛ این «اثر انگشت» واژه است و مقایسه‌ی دو اثر انگشت کافی است.",
      "برای مرتب‌سازی بردار حروف، sort_unstable روی Vec<char> کار می‌کند چون char قابل مقایسه است.",
      "برای حذف خودِ واژه از نامزدها، eq_ignore_ascii_case دو رشته را بدون توجه به بزرگی حروف مقایسه می‌کند.",
      "با زنجیره‌ی iterator های filter و map و collect می‌توانید کل منطق را در چند خط تمیز بنویسید.",
    ],
    solution: `//! پیدا کردن آنگرام‌ها با نرمال‌سازی و مرتب‌سازی حروف.
//!
//! ایده‌ی کلیدی: دو واژه آنگرام‌اند اگر اثر انگشت یکسانی داشته باشند؛
//! یعنی حروفشان بعد از کوچک‌شدن و مرتب‌شدن یکی باشند.

/// اثر انگشت یک واژه را می‌سازد: همه‌ی حروف کوچک می‌شوند و بعد مرتب
fn fingerprint(word: &str) -> Vec<char> {
    let mut letters: Vec<char> = word.to_lowercase().chars().collect();
    letters.sort_unstable();
    letters
}

/// فهرست آنگرام‌های واقعی واژه را از میان نامزدها برمی‌گرداند.
/// ترتیب خروجی همان ترتیب نامزدها در ورودی است و شکل اصلی نامزدها حفظ می‌شود.
pub fn anagrams_for(word: &str, possible_anagrams: &[&str]) -> Vec<String> {
    let key = fingerprint(word);

    possible_anagrams
        .iter()
        .copied()
        // خودِ واژه آنگرامِ خودش نیست؛ حتی اگر بزرگی حروفش فرق کند
        .filter(|candidate| !candidate.eq_ignore_ascii_case(word))
        // فقط نامزدهایی که اثر انگشتشان با واژه یکی است می‌مانند
        .filter(|candidate| fingerprint(candidate) == key)
        // خروجی باید رشته‌ی مالک‌دار باشد نه نمایه‌ی قرضی
        .map(String::from)
        .collect()
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::anagrams_for;

    #[test]
    fn no_anagrams_among_unrelated_words() {
        assert_eq!(
            anagrams_for("diaper", &["hello", "world", "arsity"]),
            Vec::<String>::new()
        );
    }

    #[test]
    fn finds_simple_anagram() {
        assert_eq!(
            anagrams_for("listen", &["enlists", "google", "inlets", "banana"]),
            vec!["inlets"]
        );
    }

    #[test]
    fn similar_words_are_not_necessarily_anagrams() {
        // واژه‌ی «ant» داخل «stand» هست ولی آنگرام نیست
        assert_eq!(anagrams_for("ant", &["tan", "stand", "at"]), vec!["tan"]);
    }

    #[test]
    fn word_is_not_its_own_anagram() {
        assert_eq!(anagrams_for("Go", &["go", "Go", "gO"]), Vec::<String>::new());
    }

    #[test]
    fn comparison_is_case_insensitive() {
        assert_eq!(
            anagrams_for("Orchestra", &["cashregister", "Carthorse", "radishes"]),
            vec!["Carthorse"]
        );
    }
}`,
    explanation: [
      "کلید حل، ساختن یک «اثر انگشت» نرمال‌شده است: حروف کوچک می‌شوند و مرتب می‌شوند تا ترتیب ظاهری حذف شود. دو واژه آنگرام‌اند اگر و فقط اگر اثر انگشت یکسانی داشته باشند؛ الگوی نرمال‌سازی قبل از مقایسه در خیلی از مسائل رشته‌ای تکرار می‌شود و ارزش یادگیری‌اش از خود تمرین بیشتر است.",
      "از نظر راست، زنجیره‌ی iterator ای filter و map و collect بدون هیچ حلقه‌ی دستی، خوانایی و ایمنی را حفظ می‌کند. خروجی Vec<String> است چون تابع باید مالکیت رشته‌های خروجی را به فراخوان بدهد؛ اگر خروجی &str بود، قرض‌گیری از ورودی‌ها پیچیده‌تر می‌شد.",
      "حالت مرزی مهم، خودِ واژه است: eq_ignore_ascii_case باعث می‌شود «Go» با «gO» یکی شمرده شود و حذف گردد. دقت کنید به‌جای مرتب‌سازی حروف نمی‌توان فقط مقایسه‌ی مستقیم کرد، چون در آنگرام ترتیب حروف عوض شده است؛ پس مرتب‌سازی ناگزیر است.",
    ],
  },
  {
    slug: "protein-translation",
    title: "ترجمه‌ی پروتئین",
    en: "Protein Translation",
    difficulty: "medium",
    concepts: ["match", "result"],
    statement: [
      "پروتئین‌ها از زنجیره‌ای از اسیدآمینه‌ها ساخته می‌شوند و دستور ساختشان در RNA پیام‌رسان نوشته شده است: رشته‌ای از چهار حرف U، C، A و G که هر سه‌تاییِ پشت‌سرهم یک کدون نام دارد. هر کدون یا یک اسیدآمینه‌ی مشخص را کد می‌کند یا پایان ترجمه را اعلام می‌کند.",
      "جدول کدون‌ها چنین است: AUG اسیدآمینه‌ی Methionine؛ UUU و UUC هرکدام Phenylalanine؛ UUA و UUG هرکدام Leucine؛ UCU، UCC، UCA و UCG هرکدام Serine؛ UAU و UAC هرکدام Tyrosine؛ UGU و UGC هرکدام Cysteine؛ UGG خودش Tryptophan؛ و سه کدون UAA، UAG و UGA همگی به معنای Stop هستند.",
      "تابعی به نام translate بنویسید که رشته‌ی RNA را بگیرد و Result<Vec<String>, String> برگرداند: در مسیر موفق، فهرست اسیدآمینه‌ها تا اولین کدون Stop. با دیدن Stop ترجمه تمام می‌شود و نه خود Stop و نه هرچه بعد از آن بیاید در خروجی نمی‌آید. اگر کدونی ناشناخته باشد یا انتهای رشته در میانه‌ی یک کدون قطع شده باشد، مسیر خطا برگردانده می‌شود.",
      "رشته‌ی خالی هم ورودی معتبری است و فهرست خالی می‌دهد، چون هیچ کدونی برای ترجمه وجود ندارد.",
    ],
    example: [
      { input: 'translate("AUG")', output: 'Ok(vec!["Methionine"])' },
      {
        input: 'translate("AUGUUUUCUUAAAUGU")',
        output: 'Ok(vec!["Methionine", "Phenylalanine", "Serine"])',
        note: "با رسیدن به کدون UAA ترجمه متوقف می‌شود و ادامه‌ی رشته نادیده گرفته می‌شود.",
      },
      {
        input: 'translate("AUGUU")',
        output: "Err(_)",
        note: "انتهای رشته در میانه‌ی یک کدون قطع شده است.",
      },
    ],
    hints: [
      "رشته را با متد as_bytes و سپس chunks(3) به بخش‌های سه‌تایی بشکنید؛ هر بخش را می‌توان با from_utf8 دوباره به &str تبدیل کرد.",
      "یک تابع کمکی بنویسید که با match یک کدون را به اسیدآمینه‌اش نگاشت کند؛ الگوی چند مقدار مثل بازوی «UUU» | «UUC» در یک بازو جمع می‌شوند.",
      "برای Stop به‌جای push از break استفاده کنید تا مابقی رشته نادیده گرفته شود.",
      "خطا را با return زودهنگام یا عملگر ? منتشر کنید؛ پیام خطا می‌تواند ساده باشد، مهم فقط مسیر Err است.",
    ],
    solution: `use std::str;

/// کدون را به نام اسیدآمینه‌اش نگاشت می‌کند؛
/// خروجی None یعنی کدون ناشناخته است.
fn amino_acid(codon: &str) -> Option<&'static str> {
    match codon {
        "AUG" => Some("Methionine"),
        "UUU" | "UUC" => Some("Phenylalanine"),
        "UUA" | "UUG" => Some("Leucine"),
        "UCU" | "UCC" | "UCA" | "UCG" => Some("Serine"),
        "UAU" | "UAC" => Some("Tyrosine"),
        "UGU" | "UGC" => Some("Cysteine"),
        "UGG" => Some("Tryptophan"),
        // سه کدون پایانی، همگی به یک معنا
        "UAA" | "UAG" | "UGA" => Some("Stop"),
        _ => None,
    }
}

/// رشته‌ی RNA را تا اولین کدون Stop ترجمه می‌کند.
/// کدون ناشناخته یا طول ناقص در انتهای رشته، خطا برمی‌گرداند.
pub fn translate(rna: &str) -> Result<Vec<String>, String> {
    let mut proteins = Vec::new();

    for chunk in rna.as_bytes().chunks(3) {
        // اگر انتهای رشته در میانه‌ی یک کدون قطع شده باشد از_utf8 شکست می‌خورد
        let codon = str::from_utf8(chunk).map_err(|_| String::from("invalid input"))?;

        match amino_acid(codon) {
            // ترجمه با رسیدن به Stop تمام می‌شود
            Some("Stop") => break,
            Some(name) => proteins.push(name.to_string()),
            None => return Err(String::from("invalid input")),
        }
    }

    Ok(proteins)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::translate;

    #[test]
    fn translates_single_codons() {
        assert_eq!(translate("AUG"), Ok(vec!["Methionine"]));
        assert_eq!(translate("UUU"), Ok(vec!["Phenylalanine"]));
        assert_eq!(translate("UUA"), Ok(vec!["Leucine"]));
        assert_eq!(translate("UGG"), Ok(vec!["Tryptophan"]));
    }

    #[test]
    fn stops_at_first_stop_codon() {
        assert_eq!(
            translate("AUGUUUUCUUAAAUGU"),
            Ok(vec!["Methionine", "Phenylalanine", "Serine"])
        );
    }

    #[test]
    fn empty_rna_translates_to_empty_protein() {
        assert_eq!(translate(""), Ok(Vec::<String>::new()));
    }

    #[test]
    fn unknown_codon_is_an_error() {
        assert!(translate("CARROT").is_err());
    }

    #[test]
    fn incomplete_codon_is_an_error() {
        assert!(translate("AUGUU").is_err());
    }
}`,
    explanation: [
      "مسئله دو مفهوم را کنار هم می‌گذارد: نگاشت جدولی با match و انتشار خطا با Result. تابع کمکی amino_acid هر کدون را با الگوی چندمقداری به نام اسیدآمینه‌اش می‌بندد و بازوی _ همه‌ی ورودی‌های نامعتبر را می‌گیرد؛ این جدول متمرکز، افزودن یا اصلاح کدون‌ها را ساده می‌کند.",
      "نکته‌ی ظریف، کار با انتهای رشته است: chunks(3) بخش آخر را ممکن است کوتاه بدهد و باید آن را خطا بگیریم. تبدیل به bytes و بعد from_utf8 این تشخیص را انجام می‌دهد؛ بخش کوتاهِ حروف ASCII هم از_utf8 را پاس می‌کند ولی در جدول کدون پیدا نمی‌شود و بازهم خطا می‌گیرد.",
      "الگوی Result این‌جا نمایشگر سبک رایج راست است: مسیر موفق با عملگر ? صاف و خوانا می‌ماند و خطاها به بالا منتشر می‌شوند. بازوی Stop نشان می‌دهد چطور می‌توان وسط یک حلقه با match جریان را کنترل کرد؛ break یعنی هرچه بعد از Stop بیاید اصلاً بررسی نمی‌شود.",
    ],
  },
  {
    slug: "all-your-base",
    title: "همه‌ی پایه‌ها از آنِ توست",
    en: "All Your Base",
    difficulty: "medium",
    concepts: ["numbers", "result"],
    statement: [
      "هر عدد را می‌توان در پایه‌های مختلف نوشت: عددی که ما به شکل «42» در پایه‌ی ۱۰ می‌نویسیم، در پایه‌ی ۱۶ با رقم‌های [2, 10] نمایش داده می‌شود. در این تمرین رقم‌ها به‌صورت عددی — نه نماد — داده می‌شوند، پس ورودی فهرستی از usize ها است که هر عضو آن باید کوچک‌تر از پایه‌ی مبدأ باشد.",
      "تابعی به نام convert بنویسید که فهرست رقم‌ها، پایه‌ی مبدأ و پایه‌ی مقصد را بگیرد و Result<Vec<usize>, String> برگرداند. الگوریتم استاندارد دو مرحله دارد: اول رقم‌ها در پایه‌ی مبدأ به یک مقدار دهدهی جمع زده می‌شوند و بعد همان مقدار با تقسیم‌های متوالی به رقم‌های پایه‌ی مقصد شکسته می‌شود.",
      "ورودی نامعتبر باید خطا بدهد: پایه‌ی کوچک‌تر از ۲ یا رقمی که از پایه‌ی مبدأ بزرگ‌تر یا مساوی است. دو قرارداد مرزی هم لازم است: فهرست رقم خالی، خروجی خالی می‌دهد و مقدار صفر با یک رقم [0] نمایش داده می‌شود، نه بردار خالی.",
    ],
    example: [
      {
        input: "convert(&[1, 0, 1], 2, 10)",
        output: "Ok(vec![5])",
        note: "۱۰۱ در پایه‌ی دو برابر ۵ است.",
      },
      {
        input: "convert(&[2, 10], 16, 10)",
        output: "Ok(vec![4, 2])",
        note: "۲×۱۶ + ۱۰ برابر ۴۲ است.",
      },
      {
        input: "convert(&[1, 2], 2, 10)",
        output: "Err(_)",
        note: "رقم ۲ در پایه‌ی ۲ مجاز نیست.",
      },
    ],
    hints: [
      "مقدار دهدهی را با یک حلقه ساده بسازید: در هر گام مقدار فعلی را در پایه ضرب و رقم را اضافه کنید؛ این همان بسط هورنر است.",
      "برای ساخت رقم‌های مقصد، باقیمانده‌ی تقسیم بر پایه‌ی مقصد رقم آخر است و خارج‌قسمت برای گام بعد می‌ماند؛ رقم‌ها از کم‌ارزش‌ترین تولید می‌شوند پس در انتها reverse کنید.",
      "حتماً پیش از هر محاسبه، پایه‌ها و رقم‌ها را اعتبارسنجی کنید و با return زودهنگام Err بدهید.",
      "دو حالت مرزی را جدا مدیریت کنید: ورودی خالی و مقدار صفر؛ هرکدام قرارداد خودشان را دارند.",
    ],
    solution: `//! تبدیل نمایش عددی از یک پایه به پایه‌ی دیگر با دو گذر کلاسیک:
//! بسط هورنر برای خواندن و تقسیم‌های متوالی برای نوشتن.

/// ارقام یک عدد را از پایه‌ی مبدأ به پایه‌ی مقصد تبدیل می‌کند.
/// ورودی خالی خروجی خالی می‌دهد و مقدار صفر با رقم [0] نمایش داده می‌شود.
pub fn convert(number: &[usize], from_base: u32, to_base: u32) -> Result<Vec<usize>, String> {
    // پایه کمتر از ۲ معنا ندارد
    if from_base < 2 || to_base < 2 {
        return Err(String::from("پایه باید دست‌کم ۲ باشد"));
    }
    if number.is_empty() {
        return Ok(Vec::new());
    }

    // مرحله‌ی اول: ارقام مبدأ را به یک مقدار دهدهی جمع می‌زنیم (بسط هورنر)
    let mut value: usize = 0;
    for &digit in number {
        if digit >= from_base as usize {
            return Err(String::from("رقم از پایه‌ی مبدأ بزرگ‌تر یا مساوی است"));
        }
        value = value * from_base as usize + digit;
    }

    // مرحله‌ی دوم: با تقسیم‌های متوالی، رقم‌های مقصد از آخر به اول ساخته می‌شوند
    let mut digits = Vec::new();
    if value == 0 {
        digits.push(0);
    }
    while value > 0 {
        digits.push(value % to_base as usize);
        value /= to_base as usize;
    }
    digits.reverse();

    Ok(digits)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::convert;

    #[test]
    fn from_binary_to_decimal() {
        assert_eq!(convert(&[1, 0, 1], 2, 10), Ok(vec![5usize]));
    }

    #[test]
    fn from_decimal_to_binary() {
        assert_eq!(convert(&[5], 10, 2), Ok(vec![1, 0, 1]));
    }

    #[test]
    fn from_hex_to_decimal() {
        assert_eq!(convert(&[2, 10], 16, 10), Ok(vec![4, 2]));
    }

    #[test]
    fn zero_keeps_single_digit() {
        assert_eq!(convert(&[0], 10, 2), Ok(vec![0]));
    }

    #[test]
    fn digit_out_of_range_is_error() {
        assert!(convert(&[1, 2], 2, 10).is_err());
    }

    #[test]
    fn base_below_two_is_error() {
        assert!(convert(&[1], 1, 10).is_err());
    }
}`,
    explanation: [
      "الگوریتم دو گذر دارد و هر گذر یک ایده‌ی کلاسیک است: بسط هورنر برای خواندن عدد در پایه‌ی مبدأ و الگوریتم تقسیم و باقیمانده برای نوشتن آن در پایه‌ی مقصد. چون رقم‌ها از کم‌ارزش‌ترین به پرارزش‌ترین تولید می‌شوند، در انتها بردار برعکس می‌شود.",
      "از دید راست، این تمرین نمونه‌ی خوبی از اعتبارسنجی ورودی است: هر شرط نامعتبر بلافاصله با return زودهنگام مسیر خطا را می‌گیرد و بدنه‌ی اصلی تابع تمیز می‌ماند. نوع usize برای رقم‌ها انتخاب شده چون اندازه‌ها و اندیس‌ها در راست با همین نوع کار می‌کنند.",
      "حالت‌های مرزی این‌جا قراردادی‌اند: ورودی خالی خروجی خالی می‌دهد و صفر با یک رقم نمایش داده می‌شود نه بردار خالی. اگر بخواهید کد را مقاوم‌تر کنید، می‌توانید به‌جای ضرب مستقیم از checked_mul استفاده کنید تا سرریز در عدد‌های بسیار طولانی به خطای تمیز تبدیل شود.",
    ],
  },
  {
    slug: "roman-numerals",
    title: "عددهای رومی",
    en: "Roman Numerals",
    difficulty: "medium",
    concepts: ["loops", "strings"],
    statement: [
      "رومی‌ها عددها را با حروفی مثل I، V، X، L، C، D و M می‌نوشتند و به‌جای ارزش مکانی از دو قاعده استفاده می‌کردند: نمادهای کنار هم جمع می‌شوند و اگر نماد کوچک‌تری قبل از نماد بزرگ‌تری بیاید، به‌جای جمع تفریق می‌شود؛ مثل IV برای ۴ و CM برای ۹۰۰.",
      "تابعی به نام convert بنویسید که عددی در بازه‌ی ۱ تا ۳۹۹۹ بگیرد و معادل رومی‌اش را به‌صورت String برگرداند. ساده‌ترین راه، جدولی از جفت‌های «ارزش، نماد» مرتب‌شده از بزرگ به کوچک است: M، CM، D، CD، C، XC، L، XL، X، IX، V، IV و در پایان I.",
      "الگوریتم حریصانه است: در هر گام تا وقتی عدد از ارزش جاری بزرگ‌تر یا مساوی است، نماد را به خروجی بچسبانید و ارزش را از عدد کم کنید و بعد به جفت بعدی بروید. مثلاً ۹۴۹ با این روش از CM (۹۰۰) و بعد XL (۴۰) و بعد IX (۹) ساخته می‌شود.",
    ],
    example: [
      { input: "convert(949)", output: "CMXLIX" },
      { input: "convert(2024)", output: "MMXXIV" },
      {
        input: "convert(4)",
        output: "IV",
        note: "نماد کوچک‌تر قبل از بزرگ‌تر یعنی تفریق.",
      },
      { input: "convert(3999)", output: "MMMCMXCIX", note: "بزرگ‌ترین عدد مجاز بازه." },
    ],
    hints: [
      "جدول را به‌صورت آرایه‌ای از تاپل‌های (u32, &str) در ترتیب نزولی تعریف کنید؛ const در سطح ماژول جای مناسبی است.",
      "با یک حلقه‌ی while داخل حلقه‌ی for روی جدول، تا وقتی عدد باقی‌مانده از ارزش بزرگ‌تر یا مساوی است نماد را اضافه و از عدد کم کنید.",
      "کلید درست بودن جواب، جدول کامل است؛ جفت‌های تفریقی ۹۰۰، ۴۰۰، ۹۰، ۴۰، ۹ و ۴ را فراموش نکنید.",
      "خروجی را در یک String با push_str جمع کنید؛ نیازی به تخصیص‌های اضافی نیست.",
    ],
    solution: `//! تبدیل عدد به عدد رومی با الگوریتم انتخاب حریصانه روی یک جدول ثابت.

/// جدول جفت‌های «ارزش، نماد» از بزرگ به کوچک؛
/// جفت‌های تفریقی مثل CM و IV قاعده‌ی «کوچک‌تر قبل از بزرگ‌تر» را پوشش می‌دهند.
const TABLE: [(u32, &str); 13] = [
    (1000, "M"),
    (900, "CM"),
    (500, "D"),
    (400, "CD"),
    (100, "C"),
    (90, "XC"),
    (50, "L"),
    (40, "XL"),
    (10, "X"),
    (9, "IX"),
    (5, "V"),
    (4, "IV"),
    (1, "I"),
];

/// عدد داده‌شده را به عدد رومی تبدیل می‌کند.
/// ورودی باید در بازه‌ی ۱ تا ۳۹۹۹ باشد؛ در این بازه بزرگ‌ترین نماد M است.
pub fn convert(number: u32) -> String {
    let mut remaining = number;
    let mut roman = String::new();

    // روی جدول از بزرگ به کوچک می‌رویم
    for &(value, symbol) in TABLE.iter() {
        // انتخاب حریصانه: تا وقتی ارزش جاری جا می‌شود، همان نماد را تکرار کن
        while remaining >= value {
            roman.push_str(symbol);
            remaining -= value;
        }
    }

    roman
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::convert;

    #[test]
    fn single_symbols() {
        assert_eq!(convert(1), "I");
        assert_eq!(convert(5), "V");
        assert_eq!(convert(10), "X");
        assert_eq!(convert(50), "L");
        assert_eq!(convert(100), "C");
        assert_eq!(convert(500), "D");
        assert_eq!(convert(1000), "M");
    }

    #[test]
    fn subtractive_pairs() {
        assert_eq!(convert(4), "IV");
        assert_eq!(convert(9), "IX");
        assert_eq!(convert(40), "XL");
        assert_eq!(convert(90), "XC");
        assert_eq!(convert(400), "CD");
        assert_eq!(convert(900), "CM");
    }

    #[test]
    fn combinations() {
        assert_eq!(convert(949), "CMXLIX");
        assert_eq!(convert(2024), "MMXXIV");
        assert_eq!(convert(14), "XIV");
    }

    #[test]
    fn upper_bound_of_range() {
        assert_eq!(convert(3999), "MMMCMXCIX");
    }
}`,
    explanation: [
      "راه‌حل الگوی انتخاب حریصانه است که برای سیستم رومی دقیقاً درست کار می‌کند، چون جدول جفت‌های تفریقی را خودش در بردارد. جدول به‌صورت const در سطح ماژول تعریف شده تا در زمان کامپایل ساخته شود و تابع فقط منطق را داشته باشد.",
      "نکته‌ی آموزشی، حلقه‌ی تودرتو است: حلقه‌ی بیرونی روی جفت‌ها می‌رود و حلقه‌ی درونی تا جای ممکن همان نماد را تکرار می‌کند. نوع تاپلی (u32, &str) و پیمایش با الگوی & در for، الگوی رایج کار با جدول‌های ثابت در راست است و نیازی به clone ندارد چون همه‌ی اجزای تاپل کپی‌شدنی‌اند.",
      "حالت مرزی این‌جا سقف بازه است: بزرگ‌ترین عدد معتبر ۳۹۹۹ است چون بعد از آن به نمادهایی مثل خطِ بالای V نیاز داشتیم که در نویسه‌های معمولی نیستند. برای صفر هم خروجی رشته‌ی خالی می‌شود؛ رومی‌ها اصلاً نمادی برای صفر نداشتند.",
    ],
  },
  {
    slug: "grade-school",
    title: "دفتر نمرات مدرسه",
    en: "Grade School",
    difficulty: "medium",
    concepts: ["collections", "impl"],
    statement: [
      "فرض کنید مسئول دفتر نمرات یک مدرسه هستید و باید فهرست دانش‌آموزان هر پایه را نگه دارید. هر دانش‌آموز دقیقاً در یک پایه است و ممکن است در یک پایه چند دانش‌آموز هم‌نام وجود داشته باشند؛ پس ساختار مورد نیاز، نگاشت «پایه به فهرست نام‌ها» است.",
      "یک ساختار به نام School با فیلدی از نوع BTreeMap<u32, Vec<String>> تعریف کنید و چهار متد برایش بنویسید: new برای ساخت دفتر خالی، add برای افزودن دانش‌آموز به پایه، grade که فهرست مرتب‌شده‌ی نام‌های یک پایه را می‌دهد (پایه‌ی خالی یعنی فهرست خالی) و grades که فهرست پایه‌های موجود را به ترتیب صعودی برمی‌گرداند.",
      "نکته‌ی مهم این است که متدها نباید دفتر را از مالکیت بگیرند؛ add به &mut self نیاز دارد و grade و grades فقط &self می‌گیرند و کپی فهرست‌ها را برمی‌گردانند تا فراخوان بتواند آزادانه از نتیجه استفاده کند.",
    ],
    example: [
      {
        input: 'school.add(2, "Chelsea") و سپس school.add(2, "Aimee")',
        output: 'school.grade(2) == ["Aimee", "Chelsea"]',
        note: "ترتیب درج مهم نیست؛ خروجی مرتب است.",
      },
      {
        input: "school.grade(5)",
        output: "[]",
        note: "پایه‌ای که هنوز دانش‌آموزی ندارد فهرست خالی می‌دهد.",
      },
      {
        input: "school.grades()",
        output: "[2]",
        note: "پایه‌ها همیشه به ترتیب صعودی می‌آیند.",
      },
    ],
    hints: [
      "متد entry روی BTreeMap همراه با or_default، در نبود کلید فهرست خالی می‌سازد و دسترسی مستقیم به Vec را می‌دهد.",
      "برای مرتب کردن فهرست نام‌ها در grade، اول با get و cloned یک کپی بگیرید و بعد sort بزنید؛ به این ترتیب دفتر اصلی دست‌نخورده می‌ماند.",
      "کلیدهای BTreeMap همیشه مرتب‌اند؛ پس grades فقط keys را جمع می‌کند و نیازی به مرتب‌سازی ندارد.",
      "unwrap_or_default به‌جای match، حالت نبودِ کلید را در یک خط به فهرست خالی تبدیل می‌کند.",
    ],
    solution: `//! دفتر نمرات مدرسه با نگاشت مرتب «پایه به فهرست دانش‌آموزان».

use std::collections::BTreeMap;

pub struct School {
    grades: BTreeMap<u32, Vec<String>>,
}

impl School {
    /// دفتری خالی می‌سازد
    pub fn new() -> School {
        School {
            grades: BTreeMap::new(),
        }
    }

    /// دانش‌آموزی را به پایه‌ی داده‌شده اضافه می‌کند
    pub fn add(&mut self, grade: u32, student: &str) {
        // entry در نبود کلید، فهرست خالی می‌سازد و بعد نام به آن اضافه می‌شود
        self.grades
            .entry(grade)
            .or_default()
            .push(student.to_string());
    }

    /// فهرست مرتب‌شده‌ی دانش‌آموزان یک پایه؛ پایه‌ی خالی یعنی فهرست خالی
    pub fn grade(&self, grade: u32) -> Vec<String> {
        // کپی می‌گیریم تا دفتر اصلی قرض داده نشود و دست‌نخورده بماند
        let mut students = self.grades.get(&grade).cloned().unwrap_or_default();
        students.sort();
        students
    }

    /// پایه‌های موجود به ترتیب صعودی
    pub fn grades(&self) -> Vec<u32> {
        self.grades.keys().copied().collect()
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::School;

    #[test]
    fn empty_grade_returns_empty_list() {
        let school = School::new();
        assert_eq!(school.grade(3), Vec::<String>::new());
    }

    #[test]
    fn students_are_returned_sorted() {
        let mut school = School::new();
        school.add(2, "Chelsea");
        school.add(2, "Aimee");
        assert_eq!(school.grade(2), vec!["Aimee", "Chelsea"]);
    }

    #[test]
    fn grades_are_listed_in_order() {
        let mut school = School::new();
        school.add(7, "Logan");
        school.add(2, "Blair");
        assert_eq!(school.grades(), vec![2, 7]);
    }

    #[test]
    fn different_grades_are_independent() {
        let mut school = School::new();
        school.add(1, "Jim");
        school.add(3, "Paul");
        assert_eq!(school.grade(1), vec!["Jim"]);
        assert_eq!(school.grade(3), vec!["Paul"]);
    }

    #[test]
    fn duplicate_names_are_allowed() {
        let mut school = School::new();
        school.add(5, "Sam");
        school.add(5, "Sam");
        assert_eq!(school.grade(5), vec!["Sam", "Sam"]);
    }
}`,
    explanation: [
      "انتخاب BTreeMap به‌جای HashMap تصمیم آموزشی مهمی است: BTreeMap کلیدها را همیشه مرتب نگه می‌دارد، پس متد grades فقط پیمایش کلیدهاست. اگر HashMap داشتیم، باید در خروجی صریحاً مرتب می‌کردیم و هزینه‌ی بیشتری می‌پرداختیم.",
      "الگوی entry همراه با or_default رایج‌ترین شکل «بگیر یا بساز» در مجموعه‌های راست است و از دو جستجوی جداگانه جلوگیری می‌کند. در grade هم ترکیب get و cloned و unwrap_or_default نشان می‌دهد چطور می‌توان حالت نبودِ کلید را بدون panic و بدون match طولانی مدیریت کرد.",
      "مرز مالکیت این‌جا آموزنده است: add به &mut self نیاز دارد چون ساختار را تغییر می‌دهد، ولی grade فقط &self می‌گیرد و کپی برمی‌گرداند تا قرض‌گیری با تغییر شکل دفتر تداخل نکند. کپی کردن فهرست نام‌ها هزینه‌ی کمی دارد و سادگی رابط تابع را حفظ می‌کند.",
    ],
  },
  {
    slug: "say",
    title: "عدد به حروف",
    en: "Say",
    difficulty: "medium",
    concepts: ["numbers", "strings"],
    statement: [
      "خواندن عدد بزرگ برای ماشین هم چالش دارد: عدد ۱۲۳۴ را انگلیسی‌زبان‌ها «one thousand two hundred thirty-four» می‌خوانند؛ خط تیره بین بخش دهگان و یکان و فاصله بین بخش‌های بزرگ‌تر. در این تمرین باید همین قواعد را برای عددهای صحیح نامنفی تا ۹۹۹٬۹۹۹٬۹۹۹٬۹۹۹ پیاده کنید.",
      "تابعی به نام say بنویسید که u64 بگیرد و Option<String> برگرداند: عددهای داخل بازه Some و عددهای بزرگ‌تر از سقف None می‌دهند. صفر دقیقاً «zero» می‌شود و از واژه‌ی and استفاده نکنید؛ مثلاً ۱۰۱ «one hundred one» است نه «one hundred and one».",
      "قاعده‌ی کلی: عدد را به بخش‌های سه‌رقمی بشکنید و هر بخش را جدا بسازید، بعد پسوند thousand، million یا billion را بچسبانید. بخش‌های سه‌رقمی صفر کلاً حذف می‌شوند و پسوندشان هم نمی‌آید؛ مثلاً ۱٬۰۰۰٬۰۰۱ «one million one» است.",
    ],
    example: [
      {
        input: "say(21)",
        output: "twenty-one",
        note: "بین دهگان و یکان خط تیره می‌آید.",
      },
      {
        input: "say(301)",
        output: "three hundred one",
        note: "از واژه‌ی and استفاده نمی‌شود.",
      },
      {
        input: "say(1000001)",
        output: "one million one",
        note: "بخش‌های سه‌رقمی صفر حذف می‌شوند.",
      },
      { input: "say(1000000000000)", output: "None", note: "بزرگ‌تر از سقف بازه است." },
    ],
    hints: [
      "دو جدول ثابت کافی است: اسم عددهای ۰ تا ۱۹ و اسم دهگان‌های ۲۰ تا ۹۰؛ صدگان را می‌توان با چسباندن واژه‌ی hundred ساخت.",
      "برای شکستن عدد، در حلقه با باقیمانده و تقسیم بر ۱۰۰۰ بخش‌های سه‌رقمی را از پایین به بالا بردارید و در بردار نگه دارید.",
      "اسم هر بخش سه‌رقمی را با یک تابع کمکی بسازید و پسوند thousand یا million یا billion را بر اساس اندیس بخش اضافه کنید.",
      "یادتان باشد بخش صفر را کلاً رد کنید و فقط برای عدد کامل صفر، واژه‌ی zero برگردانید.",
    ],
    solution: `//! تبدیل عدد به حروف انگلیسی تا ۹۹۹٬۹۹۹٬۹۹۹٬۹۹۹ با دو جدول ثابت.

/// اسم عددهای صفر تا نوزده
const SMALL: [&str; 20] = [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
];

/// اسم دهگان‌های بیست تا نود؛ دو خانه‌ی اول بلااستفاده می‌مانند
const TENS: [&str; 10] = [
    "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety",
];

/// پسوند هر بخش سه‌رقمی بر اساس اندیس آن از پایین
fn scale(index: usize) -> &'static str {
    match index {
        1 => " thousand",
        2 => " million",
        3 => " billion",
        _ => "",
    }
}

/// یک عدد سه‌رقمی را به حروف انگلیسی تبدیل می‌کند
fn say_chunk(n: u32) -> String {
    let mut parts: Vec<String> = Vec::new();

    let hundreds = n / 100;
    let rest = n % 100;

    if hundreds > 0 {
        parts.push(SMALL[hundreds as usize].to_string());
        parts.push("hundred".to_string());
    }

    if rest > 0 {
        if rest < 20 {
            parts.push(SMALL[rest as usize].to_string());
        } else {
            let ten = TENS[(rest / 10) as usize];
            let one = rest % 10;
            if one == 0 {
                parts.push(ten.to_string());
            } else {
                // بین دهگان و یکان خط تیره می‌آید
                parts.push(format!("{ten}-{one}"));
            }
        }
    }

    parts.join(" ")
}

/// عدد را به حروف انگلیسی می‌گوید؛ خارج از بازه None برمی‌گرداند
pub fn say(number: u64) -> Option<String> {
    if number > 999_999_999_999 {
        return None;
    }
    if number == 0 {
        return Some(String::from("zero"));
    }

    // بخش‌های سه‌رقمی از پایین به بالا برداشته می‌شوند
    let mut chunks: Vec<u32> = Vec::new();
    let mut remaining = number;
    while remaining > 0 {
        chunks.push((remaining % 1000) as u32);
        remaining /= 1000;
    }

    // از بخش پرارزش‌تر به کم‌ارزش‌تر می‌سازیم؛ بخش‌های صفر رد می‌شوند
    let mut parts: Vec<String> = Vec::new();
    for index in (0..chunks.len()).rev() {
        let chunk = chunks[index];
        if chunk == 0 {
            continue;
        }
        parts.push(format!("{}{}", say_chunk(chunk), scale(index)));
    }

    Some(parts.join(" "))
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::say;

    #[test]
    fn zero_and_small_numbers() {
        assert_eq!(say(0), Some(String::from("zero")));
        assert_eq!(say(1), Some(String::from("one")));
        assert_eq!(say(14), Some(String::from("fourteen")));
    }

    #[test]
    fn tens_and_hyphen() {
        assert_eq!(say(21), Some(String::from("twenty-one")));
        assert_eq!(say(90), Some(String::from("ninety")));
    }

    #[test]
    fn hundreds_and_thousands() {
        assert_eq!(say(100), Some(String::from("one hundred")));
        assert_eq!(say(301), Some(String::from("three hundred one")));
        assert_eq!(
            say(1234),
            Some(String::from("one thousand two hundred thirty-four"))
        );
    }

    #[test]
    fn large_numbers_skip_empty_chunks() {
        assert_eq!(say(1000000), Some(String::from("one million")));
        assert_eq!(say(1000001), Some(String::from("one million one")));
    }

    #[test]
    fn maximum_of_range() {
        assert_eq!(
            say(999_999_999_999),
            Some(String::from(
                "nine hundred ninety-nine billion nine hundred ninety-nine million nine hundred ninety-nine thousand nine hundred ninety-nine"
            ))
        );
    }

    #[test]
    fn beyond_range_is_none() {
        assert_eq!(say(1_000_000_000_000), None);
    }
}`,
    explanation: [
      "ساختار راه‌حل دو لایه دارد: لایه‌ی پایین یک عدد سه‌رقمی را با دو جدول ثابت به حروف تبدیل می‌کند و لایه‌ی بالا عدد را به بخش‌های سه‌رقمی می‌شکند و پسوندها را می‌چسباند. این تقسیم مسئولیت، کد را خوانا و جدول‌ها را کوچک نگه می‌دارد.",
      "دو نکته‌ی ظریف راست در این کد دیده می‌شود: آرایه‌های const با طول ثابت که در زمان کامپایل ساخته می‌شوند و format! با جای‌گذاری مستقیم نام متغیرها داخل آکولاد. چون say_chunk رشته‌ی مالک‌دار برمی‌گرداند، جمع کردن بخش‌ها با join بی‌دردسر است.",
      "حالت‌های مرزی به‌جای panic با Option مدیریت می‌شوند: خارج از بازه None است و صفر مسیر جداگانه دارد. دقت کنید بخش‌های سه‌رقمی صفر در وسط عدد (مثل عدد یک میلیون و یک) نه خودشان و نه پسوندشان در خروجی نمی‌آیند؛ این شایع‌ترین باگ راه‌حل‌های تازه‌کار در این تمرین است.",
    ],
  },
  {
    slug: "binary-search",
    title: "جستجوی دوبخشی",
    en: "Binary Search",
    difficulty: "medium",
    concepts: ["algorithms", "option"],
    statement: [
      "جستجوی دوبخشی یکی از پایه‌ای‌ترین الگوریتم‌هاست: در آرایه‌ای مرتب‌شده، هر بار وسط بازه نگاه می‌شود و بسته به اینکه کلید کوچک‌تر یا بزرگ‌تر از عنصر میانی باشد، نیمی از بازه کنار گذاشته می‌شود. به همین دلیل تعداد گام‌ها با لگاریتم طول آرایه رشد می‌کند، نه خود طول.",
      "تابعی به نام find بنویسید که یک slice مرتب‌شده‌ی صعودی از i32 و یک کلید بگیرد و Option<usize> برگرداند: اندیس یکی از وقوع‌های کلید یا None اگر کلید در آرایه نباشد. اگر کلید چند بار تکرار شده باشد، هر اندیس معتبر پذیرفتنی است.",
      "دو خطای کلاسیک همین الگوریتم را از ابتدا درست بنویسید: محاسبه‌ی وسط بازه با فرم امن low + (high - low) / 2 انجام شود تا در آرایه‌های بزرگ سرریز نکند و مرز بازه با قرارداد نیمه‌بازه [low, high) مدیریت شود تا حلقه همیشه پیش برود.",
    ],
    example: [
      { input: "find(&[0, 3, 9, 38, 59], 38)", output: "Some(3)" },
      {
        input: "find(&[0, 3, 9, 38, 59], 100)",
        output: "None",
        note: "کلید بزرگ‌تر از همه‌ی عناصر است.",
      },
      {
        input: "find(&[], 7)",
        output: "None",
        note: "آرایه‌ی خالی همیشه None می‌دهد.",
      },
    ],
    hints: [
      "دو متغیر low و high تعریف کنید که بازه‌ی نیمه‌بازه [low, high) را نشان دهند و تا وقتی low < high است حلقه بزنید.",
      "مقایسه‌ی عنصر وسط با کلید را به match با سه بازوی Ordering::Less و Ordering::Equal و Ordering::Greater بسپارید؛ کد تمیزتر از زنجیره‌ی if می‌شود.",
      "در بازوی Less پایین بازه را mid + 1 بگذارید و در بازوی Greater بالا را mid؛ این قرارداد تضمین می‌کند حلقه همیشه پیش برود.",
      "محاسبه‌ی mid را با فرم low + (high - low) / 2 انجام دهید تا از سرریز جمع در نزدیکی سقف usize مصون بمانید.",
    ],
    solution: `//! جستجوی دوبخشی کلاسیک روی slice مرتب‌شده، با مرزهای نیمه‌بازه
//! و محاسبه‌ی امن اندیس میانی.

use std::cmp::Ordering;

/// جستجوی دوبخشی روی slice مرتب‌شده‌ی صعودی انجام می‌شود.
/// اگر کلید پیدا شود اندیس یکی از وقوع‌های آن و در غیر این صورت None برمی‌گردد.
///
/// پیش‌شرط: آرایه‌ی ورودی باید صعودی مرتب باشد؛ در آرایه‌ی نامرتب نتیجه بی‌معناست.
pub fn find(array: &[i32], key: i32) -> Option<usize> {
    // بازه‌ی جستجو نیمه‌بازه است: عنصر low شامل می‌شود و عنصر high نه
    let mut low = 0usize;
    let mut high = array.len();

    while low < high {
        // فرم امن محاسبه‌ی وسط؛ جمع مستقیم low + high در آرایه‌های بزرگ
        // می‌تواند از سقف usize عبور کند و panic بدهد
        let mid = low + (high - low) / 2;

        match array[mid].cmp(&key) {
            // پیدا شد؛ اندیس وسط بازه را برمی‌گردانیم
            Ordering::Equal => return Some(mid),
            // کلید در نیمه‌ی راست است؛ از عنصر mid هم عبور می‌کنیم
            Ordering::Less => low = mid + 1,
            // کلید در نیمه‌ی چپ است؛ خود mid هم کنار گذاشته می‌شود
            Ordering::Greater => high = mid,
        }
    }

    // بازه خالی شد و کلید پیدا نشد
    None
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::find;

    #[test]
    fn finds_elements_at_various_positions() {
        let array = [0, 3, 9, 38, 59];
        assert_eq!(find(&array, 0), Some(0));
        assert_eq!(find(&array, 38), Some(3));
        assert_eq!(find(&array, 59), Some(4));
    }

    #[test]
    fn missing_keys_return_none() {
        let array = [0, 3, 9, 38, 59];
        // کلید داخل بازه‌ی مقادیر است ولی در آرایه نیست
        assert_eq!(find(&array, 4), None);
        // کلید بیرون از بازه‌ی مقادیر
        assert_eq!(find(&array, 100), None);
    }

    #[test]
    fn empty_array_has_nothing_to_find() {
        assert_eq!(find(&[], 7), None);
    }

    #[test]
    fn single_element_array() {
        assert_eq!(find(&[5], 5), Some(0));
        assert_eq!(find(&[5], 2), None);
    }

    #[test]
    fn works_on_long_array() {
        let array: Vec<i32> = (0..2000).collect();
        assert_eq!(find(&array, 1234), Some(1234));
        assert_eq!(find(&array, 1999), Some(1999));
        assert_eq!(find(&array, 2000), None);
    }
}`,
    explanation: [
      "هسته‌ی الگوریتم، نگه‌داشتن یک پیش‌زنه است: کلید اگر وجود داشته باشد حتماً داخل بازه‌ی [low, high) است. هر مقایسه نیمی از بازه را دور می‌ریزد، پس پیچیدگی زمانی از مرتبه‌ی log n است و برای دو هزار عنصر حداکثر یازده مقایسه کافی است.",
      "در راست، متد cmp روی i32 خروجی Ordering می‌دهد و match با سه بازو، سه حالت مقایسه را صریح جدا می‌کند. این الگو جای زنجیره‌ی if می‌نشیند و از اشتباه در شرط‌های مرزی جلوگیری می‌کند؛ خروجی Option<usize> هم یافتن و نیافتن را در یک نوع واحد بیان می‌کند.",
      "دو خطای کلاسیک این الگوریتم را یادآوری کردیم: فرم ناامن محاسبه‌ی وسط که در آرایه‌های خیلی بزرگ سرریز می‌کند و خطای off-by-one در مرزها. قرارداد نیمه‌بازه [low, high) انتخاب شد چون با طول آرایه به‌عنوان مقدار اولیه‌ی high سازگار است و شرط ادامه‌ی حلقه را ساده می‌کند.",
    ],
  },
  {
    slug: "dart",
    title: "امتیاز پرتاب دارت",
    en: "Darts",
    difficulty: "medium",
    concepts: ["math", "impl"],
    statement: [
      "در بازی دارت، امتیاز هر پرتاب به فاصله‌اش از مرکز بستگی دارد: داخل دایره‌ی شعاع ۱ ده امتیاز، داخل حلقه‌ی تا شعاع ۵ پنج امتیاز، داخل حلقه‌ی تا شعاع ۱۰ یک امتیاز و بیرون از آن صفر. مرزها هم بخشی از حلقه‌ی داخلی‌اند؛ یعنی فاصله‌ی دقیقاً ۵ هنوز پنج امتیازی است.",
      "ساختاری به نام Darts با دو فیلد x و y از نوع f64 تعریف کنید که مختصات برخورد پرتاب را نگه می‌دارند، و برایش متد score بنویسید که امتیاز را به‌صورت u32 برمی‌گرداند. فاصله‌ی اقلیدسی از مرکز، جذر مجموع مربع‌های مختصات است.",
      "برای ساخت نمونه، متد همراه new را هم اضافه کنید تا فراخوان بتواند با Darts::new(x, y) شیء بسازد؛ این همان الگوی سازنده‌ی متعارف در راست است که به‌جای سربارگذاری نام ساختار استفاده می‌شود.",
    ],
    example: [
      {
        input: "Darts::new(0.1, 0.1).score()",
        output: "10",
        note: "فاصله حدود ۰٫۱۴ و داخل دایره‌ی مرکزی است.",
      },
      {
        input: "Darts::new(1.0, 1.0).score()",
        output: "5",
        note: "فاصله جذر ۲ و حدود ۱٫۴۱ است؛ در حلقه‌ی دوم.",
      },
      {
        input: "Darts::new(-5.0, 0.0).score()",
        output: "1",
        note: "علامت مختصات در امتیاز نقشی ندارد.",
      },
      { input: "Darts::new(-100.0, -100.0).score()", output: "0" },
    ],
    hints: [
      "برای مربع کردن مختصات، متد powi(2) روی f64 کار می‌کند و برای جذر هم sqrt در دسترس است.",
      "شرط‌ها را از دایره‌ی کوچک به بزرگ بررسی کنید و از else if زنجیره‌ای استفاده کنید؛ به این ترتیب مرزها طبیعی درست می‌شوند.",
      "توجه کنید که شرط مرزی «کوچک‌تر یا مساوی» است؛ فاصله‌ی دقیقاً ۱۰ هنوز یک امتیاز دارد.",
      "متد score فقط به &self نیاز دارد چون مختصات را نمی‌خواند جز برای محاسبه و هیچ‌چیز را تغییر نمی‌دهد.",
    ],
    solution: `//! امتیازدهی پرتاب دارت بر اساس فاصله‌ی اقلیدسی از مرکز هدف.

/// یک پرتاب دارت با مختصات برخورد نسبت به مرکز صفحه‌ی هدف
///
/// محور مختصات در مرکز هدف است، پس امتیاز فقط تابع فاصله از مبدأ است
/// و علامت مختصات‌ها بی‌اهمیت.
pub struct Darts {
    x: f64,
    y: f64,
}

impl Darts {
    /// سازنده‌ی متعارف؛ مختصات برخورد پرتاب را می‌گیرد
    pub fn new(x: f64, y: f64) -> Darts {
        Darts { x, y }
    }

    /// امتیاز پرتاب بر اساس فاصله‌ی اقلیدسی از مرکز:
    /// تا ۱ → ده امتیاز، تا ۵ → پنج امتیاز، تا ۱۰ → یک امتیاز، بیرون → صفر
    pub fn score(&self) -> u32 {
        let distance = (self.x.powi(2) + self.y.powi(2)).sqrt();

        if distance <= 1.0 {
            10
        } else if distance <= 5.0 {
            5
        } else if distance <= 10.0 {
            1
        } else {
            0
        }
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::Darts;

    #[test]
    fn bullseye_scores_ten() {
        assert_eq!(Darts::new(0.0, 0.0).score(), 10);
        assert_eq!(Darts::new(0.1, 0.1).score(), 10);
        assert_eq!(Darts::new(0.5, -0.5).score(), 10);
    }

    #[test]
    fn middle_ring_scores_five() {
        assert_eq!(Darts::new(1.0, 1.0).score(), 5);
        // فاصله‌ی دقیقاً ۵ هم هنوز در حلقه‌ی دوم است
        assert_eq!(Darts::new(3.0, -4.0).score(), 5);
    }

    #[test]
    fn outer_ring_scores_one() {
        assert_eq!(Darts::new(-5.0, 0.0).score(), 1);
        // مرز بیرونی حلقه با فاصله‌ی دقیقاً ۱۰ بسته است
        assert_eq!(Darts::new(0.0, -10.0).score(), 1);
    }

    #[test]
    fn outside_target_scores_zero() {
        assert_eq!(Darts::new(-100.0, -100.0).score(), 0);
    }
}`,
    explanation: [
      "تمام منطق در یک عبارت ریاضی خلاصه می‌شود: فاصله‌ی اقلیدسی از مبدأ. چون فقط مقایسه با شعاع‌ها مهم است، می‌شد به‌جای sqrt از مقایسه‌ی مجموع مربع‌ها با مربع شعاع‌ها استفاده کرد و از محاسبه‌ی اعشاری جذر صرف‌نظر کرد؛ هر دو رویکرد درست‌اند.",
      "زنجیره‌ی if و else if از دایره‌ی کوچک به بزرگ بررسی می‌کند، پس در اولین شرطِ درست متوقف می‌شود و ترتیب مرزها را تضمین می‌کند. مرزهای داخلی با علامت کوچک‌تر یا مساوی بسته‌اند که با تعریف مسئله — مرز بخشی از حلقه‌ی داخلی است — سازگار است.",
      "از دید شیءگرایی راست، این تمرین الگوی struct همراه با impl را نشان می‌دهد: داده در ساختار، رفتار در بلاک impl و سازنده به‌صورت متد همراه به نام new. متد score فقط &self می‌گیرد؛ یعنی قرض‌گیری فقط‌خواندنی که برای محاسبه کافی است و هیچ تغییری در حالت شیء نمی‌دهد.",
    ],
  },
  {
    slug: "sublist",
    title: "زیرلیست",
    en: "Sublist",
    difficulty: "medium",
    concepts: ["iterators", "enums"],
    statement: [
      "دو فهرست را می‌توان نسبت به هم در چهار وضعیت فرض کرد: اگر دقیقاً یکسان باشند Equal؛ اگر اولی دنباله‌ی متوالی‌ای داخل دومی باشد Sublist؛ اگر دومی چنین دنباله‌ای داخل اولی باشد Superlist؛ و در غیر این صورت Unequal.",
      "تابعی به نام sublist بنویسید که دو slice از نوع جنریک T با قید PartialEq بگیرد و یکی از چهار واریانت enum ی Comparison را برگرداند. جنریک بودن یعنی همین یک تابع روی فهرست اعداد، رشته‌ها یا هر نوع قابل مقایسه‌ی دیگر کار می‌کند.",
      "دو قرارداد مرزی لازم است: فهرست خالی زیرلیست هر فهرستی است و هر فهرستی سوپرلیست فهرست خالی. البته دو فهرست خالی نسبت به هم Equal هستند، پس این قرارداد باید بعد از بررسی برابری اعمال شود.",
      "ابزار مفید این‌جا متد windows روی slice است که پنجره‌هایی هم‌طول با لیست کوتاه‌تر روی لیست بلندتر می‌سازد و می‌توانید هر پنجره را با لیست کوتاه مقایسه کنید.",
    ],
    example: [
      { input: "sublist(&[1, 2, 3], &[1, 2, 3, 4, 5])", output: "Comparison::Sublist" },
      { input: "sublist(&[3, 4, 5], &[1, 2, 3, 4, 5])", output: "Comparison::Superlist" },
      { input: "sublist(&[1, 2, 3], &[1, 2, 3])", output: "Comparison::Equal" },
      {
        input: "sublist(&[1, 2, 5], &[1, 2, 3, 4])",
        output: "Comparison::Unequal",
        note: "دنباله‌ی ۱ و ۲ و ۵ به‌صورت متوالی در لیست دوم نیست.",
      },
    ],
    hints: [
      "اول برابری کامل و حالت‌های خالی را جدا بررسی کنید؛ ترتیب این بررسی‌ها جواب مرزی را درست می‌کند.",
      "پیمایش را از سمت لیست کوتاه‌تر شروع کنید: اگر اولی کوتاه‌تر است روی windows با طول اولی از دومی، و در غیر این صورت برعکس.",
      "متد any روی iterator پنجره‌ها، به محض پیدا شدن اولین تطابق متوقف می‌شود و حلقه‌ی دستی یا Option اضافه نمی‌خواهد.",
      "برای اینکه تست‌ها با assert_eq کار کنند، enum را با derive های Debug و PartialEq مزین کنید.",
    ],
    solution: `//! مقایسه‌ی نسبی دو فهرست با پنجره‌های متوالی روی slice.

/// وضعیت نسبی دو فهرست نسبت به هم
#[derive(Debug, PartialEq, Eq)]
pub enum Comparison {
    Equal,
    Sublist,
    Superlist,
    Unequal,
}

/// دو فهرست را از نظر رابطه‌ی زیرلیست/سوپرلیست مقایسه می‌کند.
/// فهرست خالی زیرلیستِ هر فهرست غیرخالی است؛ ولی دو فهرست خالی Equal هستند.
pub fn sublist<T: PartialEq>(first: &[T], second: &[T]) -> Comparison {
    // برابری کامل مقدم بر قراردادهای فهرست خالی است
    if first == second {
        return Comparison::Equal;
    }
    if first.is_empty() {
        return Comparison::Sublist;
    }
    if second.is_empty() {
        return Comparison::Superlist;
    }

    if first.len() < second.len() {
        // آیا first دنباله‌ای متوالی در second هست؟
        if second.windows(first.len()).any(|window| window == first) {
            Comparison::Sublist
        } else {
            Comparison::Unequal
        }
    } else if first.windows(second.len()).any(|window| window == second) {
        // حالت طول برابر ولی نامساوی هم به این شاخه می‌آید
        // و چون هیچ پنجره‌ای برابر نیست، طبیعتاً Unequal می‌شود
        Comparison::Superlist
    } else {
        Comparison::Unequal
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::sublist;
    use super::Comparison::*;

    #[test]
    fn equal_lists() {
        assert_eq!(sublist(&[1, 2, 3], &[1, 2, 3]), Equal);
    }

    #[test]
    fn sublist_and_superlist() {
        assert_eq!(sublist(&[1, 2, 3], &[1, 2, 3, 4, 5]), Sublist);
        assert_eq!(sublist(&[3, 4, 5], &[1, 2, 3, 4, 5]), Superlist);
    }

    #[test]
    fn different_lists_are_unequal() {
        assert_eq!(sublist(&[1, 2, 5], &[1, 2, 3, 4]), Unequal);
        assert_eq!(sublist(&[1, 3, 5], &[1, 2, 3, 4, 5]), Unequal);
    }

    #[test]
    fn empty_list_conventions() {
        assert_eq!(sublist(&[], &[1, 2, 3]), Sublist);
        assert_eq!(sublist(&[1, 2, 3], &[]), Superlist);
        assert_eq!(sublist(&[], &[]), Equal);
    }

    #[test]
    fn works_on_strings_too() {
        // جنریک بودن تابع روی هر نوع قابل مقایسه کار می‌کند
        assert_eq!(sublist(&["a"], &["b", "a", "c"]), Sublist);
    }
}`,
    explanation: [
      "کلید راه‌حل، ترتیب بررسی‌هاست: برابری کامل، بعد حالت‌های خالی و در آخر مقایسه‌ی پنجره‌ای. اگر حالت خالی را قبل از برابری چک می‌کردیم، دو فهرست خالی به‌اشتباه Sublist گزارش می‌شد نه Equal.",
      "متد windows ابزار استاندارد راست برای این‌گونه مسائل است: روی slice پنجره‌های هم‌طول می‌سازد و اگر طول پنجره از طول slice بزرگ‌تر باشد panic می‌کند؛ به همین دلیل باید اول لیست کوتاه‌تر را انتخاب کنیم و حالت خالی را جدا مدیریت کنیم. متد any هم کوتاه‌ترین شکل جستجوی وجود است.",
      "قید جنریک T با قید PartialEq یعنی تابع برای هر نوعی که مقایسه‌ی برابری دارد کار می‌کند؛ از بردار اعداد تا آرایه‌ی رشته‌ها. derive های Debug و PartialEq هم فقط برای تست لازم‌اند و به enum توان چاپ در پیام خطا و مقایسه در assert_eq می‌دهند.",
    ],
  },
  {
    slug: "wordy",
    title: "جمله‌های ریاضی کلامی",
    en: "Wordy",
    difficulty: "medium",
    concepts: ["parsing", "result"],
    statement: [
      "برخی معلم‌ها سوال‌های ریاضی را با جمله می‌پرسند: «What is 5 plus 3؟» یعنی ۵ به‌علاوه‌ی ۳. در این تمرین باید چنین جمله‌های کلامی را پارس کنید و جواب عددی بدهید. چهار عمل پشتیبانی می‌شود: plus، minus، multiplied by و divided by.",
      "تابعی به نام answer بنویسید که جمله را به‌صورت &str بگیرد و Result<i32, String> برگرداند. جمله باید با «What is» شروع و با علامت سوال تمام شود؛ اعداد می‌توانند منفی باشند و عمل‌ها از چپ به راست ارزیابی می‌شوند بدون اولویت ضرب بر جمع — مثلاً «What is 3 plus 2 multiplied by 3؟» برابر ۱۵ است نه ۹.",
      "هر چیزی خارج از این قرارداد باید مسیر خطا برگرداند: جمله‌هایی که با «What is» شروع نمی‌شوند، عمل‌های ناشناخته مثل cubed، دو عمل پشت سر هم، عدد گم‌شده بعد از عمل و تقسیم بر صفر.",
    ],
    example: [
      { input: 'answer("What is 5 plus 3?")', output: "Ok(8)" },
      {
        input: 'answer("What is 3 plus 2 multiplied by 3?")',
        output: "Ok(15)",
        note: "ارزیابی از چپ به راست است؛ بدون اولویت عملگرها.",
      },
      {
        input: 'answer("What is 6 divided by 0?")',
        output: "Err(_)",
        note: "تقسیم بر صفر مسیر خطا می‌رود.",
      },
      {
        input: 'answer("What is 2 cubed?")',
        output: "Err(_)",
        note: "عمل cubed پشتیبانی نمی‌شود.",
      },
    ],
    hints: [
      "اول علامت سوال انتها را با trim_end_matches حذف کنید و جمله را با split_whitespace به توکن بشکنید؛ دو توکن اول باید What و is باشند.",
      "پارس عدد را در یک تابع کمکی بگذارید که Option<&str> بگیرد و Result<i32, String> بدهد؛ عملگر ? انتشار خطا را تمیز نگه می‌دارد.",
      "برای عمل‌های دومخ مثل multiplied by، بعد از دیدن فعل، توکن بعدی باید حتماً by باشد؛ این بررسی را هم در تابع کمکی بگذارید.",
      "حلقه‌ی اصلی با while let روی iterator پیش می‌رود و در هر گام یا عدد بعدی را می‌خواند یا خطا می‌دهد.",
    ],
    solution: `//! پارس جمله‌های ریاضی کلامی با پیمایش حالت‌دار روی توکن‌ها.

/// جمله‌ی ریاضی کلامی را می‌بندد؛ چهار عمل از چپ به راست ارزیابی می‌شوند.
/// ورودی نامعتبر، عمل ناشناخته یا تقسیم بر صفر، خطا برمی‌گرداند.
pub fn answer(question: &str) -> Result<i32, String> {
    // علامت سوال انتهایی جزو جمله نیست
    let body = question.trim().trim_end_matches('?').trim();
    let mut words = body.split_whitespace();

    if words.next() != Some("What") || words.next() != Some("is") {
        return Err(String::from("جمله باید با What is شروع شود"));
    }

    // جمله حداقل باید یک عدد داشته باشد
    let mut acc = parse_number(words.next())?;

    while let Some(word) = words.next() {
        match word {
            "plus" => acc += parse_number(words.next())?,
            "minus" => acc -= parse_number(words.next())?,
            "multiplied" => {
                expect_by(words.next())?;
                acc *= parse_number(words.next())?;
            }
            "divided" => {
                expect_by(words.next())?;
                let divisor = parse_number(words.next())?;
                if divisor == 0 {
                    return Err(String::from("تقسیم بر صفر ممکن نیست"));
                }
                acc /= divisor;
            }
            _ => return Err(String::from("عمل ناشناخته در جمله")),
        }
    }

    Ok(acc)
}

/// توکن بعدی را به عدد صحیح تبدیل می‌کند؛ نبودِ توکن هم خطاست
fn parse_number(word: Option<&str>) -> Result<i32, String> {
    word.ok_or_else(|| String::from("عدد مورد انتظار پیدا نشد"))?
        .parse::<i32>()
        .map_err(|_| String::from("عدد نامعتبر در جمله"))
}

/// بعد از multiplied و divided باید واژه‌ی by بیاید
fn expect_by(word: Option<&str>) -> Result<(), String> {
    match word {
        Some("by") => Ok(()),
        _ => Err(String::from("واژه‌ی by بعد از فعلِ عمل پیدا نشد")),
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::answer;

    #[test]
    fn simple_operations() {
        assert_eq!(answer("What is 5 plus 3?"), Ok(8));
        assert_eq!(answer("What is 2 minus 7?"), Ok(-5));
        assert_eq!(answer("What is 4 multiplied by 2?"), Ok(8));
        assert_eq!(answer("What is 6 divided by 3?"), Ok(2));
    }

    #[test]
    fn left_to_right_without_precedence() {
        assert_eq!(answer("What is 3 plus 2 multiplied by 3?"), Ok(15));
    }

    #[test]
    fn negative_numbers_are_supported() {
        assert_eq!(answer("What is 1 plus -1?"), Ok(0));
        assert_eq!(answer("What is -3 minus 5?"), Ok(-8));
    }

    #[test]
    fn single_number_is_valid() {
        assert_eq!(answer("What is 5?"), Ok(5));
    }

    #[test]
    fn malformed_questions_are_errors() {
        assert!(answer("What is 2 cubed?").is_err());
        assert!(answer("Who is 5?").is_err());
        assert!(answer("What is 6 divided by 0?").is_err());
    }
}`,
    explanation: [
      "پارس کلامی سه مرحله دارد: پاک‌سازی انتها، جداسازی توکن‌ها و پیمایش حالت‌دار. متغیر acc نقش حافظه را دارد: هر عمل، خودش را با عدد بعدی به‌روز می‌کند و در پایان همان جواب نهایی است؛ چون اولویت عملگرها نداریم، همین ارزیابی ساده‌ی چپ به راست کافی است.",
      "دو تابع کمکی کوچک، قرارداد پارس را صریح می‌کنند: parse_number هر توکن عددی را می‌بندد و expect_by وجود واژه‌ی by را بعد از فعل‌های دومخ تضمین می‌کند. ترکیب ok_or_else با عملگر ? الگوی استاندارد تبدیل Option به Result در راست است.",
      "نکته‌ی آموزشی مهم، سیاست شکست است: به‌جای panic، هر ورودی خراب به Result با پیام واضح تبدیل می‌شود. تقسیم بر صفر هم صریحاً چک شده؛ اگر نه، تقسیم صحیح i32 در زمان اجرا panic می‌داد و قرارداد Result تابع نقض می‌شد.",
    ],
  },
  {
    slug: "diamond",
    title: "لوزی حروف",
    en: "Diamond",
    difficulty: "medium",
    concepts: ["strings", "loops"],
    statement: [
      "لوزی حروف شکل متقارنی است که با حروف بزرگ انگلیسی از A تا حرف داده‌شده ساخته می‌شود: سطر اول فقط A در وسط است، هر سطر بعدی دو نمونه از حرف بعدی با فاصله‌ی رو به افزایش بین‌شان دارد و بعد از حرف میانی، شکل از پایین آینه می‌شود.",
      "تابعی به نام get_diamond بنویسید که یک حرف بزرگ بین A و Z بگیرد و Vec<String> برگرداند که هر عضو آن یک سطر لوزی است. هر سطر باید دقیقاً به عرض کل لوزی با فاصله پر شده باشد؛ عرض کل برابر ۲n+۱ است که در آن n جایگاه حرف داده‌شده در الفبا از صفر است.",
      "مثلاً برای C خروجی پنج سطر دارد: «  A  »، « B B »، «C   C» و تکرار آینه‌ای دو سطر اول. برای A فقط سطر «A» برمی‌گردد. حرف میانی در بالا و پایین دوبار ظاهر می‌شود ولی A در کل لوزی فقط یک بار می‌آید.",
    ],
    example: [
      { input: "get_diamond('A')", output: '["A"]' },
      { input: "get_diamond('B')", output: '[" A ", "B B", " A "]' },
      {
        input: "get_diamond('C')",
        output: '["  A  ", " B B ", "C   C", " B B ", "  A  "]',
        note: "نیمه‌ی پایین آینه‌ی نیمه‌ی بالاست و سطر میانی تکرار نمی‌شود.",
      },
    ],
    hints: [
      "برای هر سطر از یک بردار char به طول کل و پر از فاصله شروع کنید و فقط دو خانه‌ی متقارن را جایگذاری کنید؛ این از چسباندن دستی فاصله‌ها ساده‌تر است.",
      "دو خانه‌ی حرف در سطر iام، اندیس‌های n-i و n+i دارند که n جایگاه حرف میانی است.",
      "نیمه‌ی بالایی را بسازید و کل لوزی را با تکرار معکوس سطرها بدون سطر میانی کامل کنید؛ rev روی iterator و cloned برای کپی کمک می‌کنند.",
      "حالت A را جدا نکنید؛ فرمول عمومی برای n برابر صفر هم جواب «A» می‌دهد.",
    ],
    solution: `//! رسم لوزی حروف با پرکردن خانه‌های متقارن و آینه کردن نیمه‌ی بالا.

/// لوزی حروف را از A تا حرف داده‌شده می‌سازد.
/// ورودی باید حرف بزرگ انگلیسی باشد؛ هر عضو خروجی یک سطر است
/// و همه‌ی سطرها به عرض کامل لوزی با فاصله پر شده‌اند.
pub fn get_diamond(c: char) -> Vec<String> {
    // جایگاه حرف در الفبا: A صفر، B یک و همین‌طور تا آخر
    let n = (c as u8 - b'A') as usize;
    let width = 2 * n + 1;

    // نیمه‌ی بالایی لوزی شامل سطر میانی
    let mut rows: Vec<String> = Vec::with_capacity(n + 1);
    for i in 0..=n {
        let letter = (b'A' + i as u8) as char;
        // سطر را کامل با فاصله پر می‌کنیم و فقط دو خانه‌ی متقارن را می‌گذاریم
        let mut row: Vec<char> = vec![' '; width];
        row[n - i] = letter;
        row[n + i] = letter;
        rows.push(row.into_iter().collect());
    }

    let mut diamond = rows.clone();
    if n > 0 {
        // پایین لوزی: آینه‌ی نیمه‌ی بالا بدون تکرار سطر میانی
        diamond.extend(rows[..n].iter().rev().cloned());
    }

    diamond
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::get_diamond;

    #[test]
    fn diamond_for_a() {
        assert_eq!(get_diamond('A'), vec!["A"]);
    }

    #[test]
    fn diamond_for_b() {
        assert_eq!(get_diamond('B'), vec![" A ", "B B", " A "]);
    }

    #[test]
    fn diamond_for_c() {
        assert_eq!(
            get_diamond('C'),
            vec!["  A  ", " B B ", "C   C", " B B ", "  A  "]
        );
    }

    #[test]
    fn diamond_for_e_is_symmetric() {
        let diamond = get_diamond('E');
        assert_eq!(diamond.len(), 9);
        // سطرهای قرینه باید دقیقاً یکسان باشند
        assert_eq!(diamond[0], diamond[8]);
        assert_eq!(diamond[1], diamond[7]);
        assert_eq!(diamond[3], diamond[5]);
    }
}`,
    explanation: [
      "ترفند اصلی، ساختن هر سطر به‌عنوان بردار char پر از فاصله است: به‌جای محاسبه‌ی تعداد فاصله‌های قبل و بعد و چسباندن رشته‌ها، فقط دو خانه‌ی متقارن را جایگزین می‌کنیم. اندیس‌ها n-i و n+i هستند و برای سطر A هر دو روی n می‌افتند، پس A طبیعتاً یک بار ظاهر می‌شود و حالت خاصی لازم نیست.",
      "بازسازی نیمه‌ی پایین با iterator ها انجام می‌شود: برش rows[..n] فقط سطرهای بالای میانی را می‌گیرد، rev ترتیب را برعکس می‌کند و cloned از قرض‌گیری رشته‌ها جلوگیری می‌کند. این ترکیب جای حلقه‌ی دوم را می‌گیرد و کد را کوتاه نگه می‌دارد.",
      "نکته‌ی ظریف تبدیل نوع است: char در راست یک نقطه‌ی کد یونیکد است و برای حساب الفبایی، به u8 تبدیل و بعد دوباره به char برگردانده می‌شود. این ترفند فقط برای محدوده‌ی ASCII معتبر است که در این تمرین با حروف بزرگ انگلیسی تضمین شده است.",
    ],
  },
  {
    slug: "crypto-square",
    title: "مربع رمزی",
    en: "Crypto Square",
    difficulty: "medium",
    concepts: ["strings", "matrices"],
    statement: [
      "رمز مربع یکی از رمزهای جابه‌جایی قدیمی است: اول متن فقط به حروف کوچک و رقم‌ها نرمالایز می‌شود (علامت‌ها و فاصله‌ها حذف می‌شوند)، بعد حروف سطر به سطر در یک مستطیل چیده و در نهایت متن رمز با خواندن ستون‌ها از بالا به پایین ساخته می‌شود.",
      "ابعاد مستطیل قاعده دارد: تعداد ستون‌های c باید کوچک‌ترین عددی باشد که مربع آن از طول متن بزرگ‌تر یا مساوی است؛ تعداد سطرها r از تقسیم طول متن بر c با گرد کردن به بالا به‌دست می‌آید و همیشه c بزرگ‌تر یا مساوی r است. در متن رمز، ستون‌ها با یک فاصله از هم جدا می‌شوند.",
      "تابعی به نام ciphertext بنویسید که متن خام را به‌صورت &str بگیرد و متن رمز را به‌صورت String برگرداند. مثلاً برای متن «haveaniceday» با ۱۲ حرف، مستطیل ۳ سطر و ۴ ستون ساخته می‌شود و خروجی «hae and via ecy» است.",
    ],
    example: [
      {
        input: 'ciphertext("haveaniceday")',
        output: "hae and via ecy",
        note: "مستطیل ۳ سطر و ۴ ستون دارد.",
      },
      {
        input: 'ciphertext("feedthedog")',
        output: "fto ehg ee dd",
        note: "سطر آخر کوتاه‌تر است و ستون‌های بعدی فقط از خانه‌های موجود پر می‌شوند.",
      },
      { input: 'ciphertext("chillout")', output: "clu hlt io" },
      {
        input: 'ciphertext("")',
        output: "",
        note: "متن خالی خروجی خالی می‌دهد.",
      },
    ],
    hints: [
      "نرمالایز را با to_lowercase و فیلتر روی نویسه‌ها انجام دهید و فقط نویسه‌های الفبایی‌عددی انگلیسی را در Vec<char> جمع کنید.",
      "برای یافتن تعداد ستون‌ها از یک حلقه ساده استفاده کنید: از ۱ شروع کنید و تا وقتی مربع آن از طول متن کوچک‌تر است یکی اضافه کنید.",
      "متد chunks روی برش نویسه‌ها، سطرهای مستطیل را می‌سازد؛ سطر آخر ممکن است کوتاه‌تر باشد، پس هنگام خواندن ستون از get استفاده کنید نه اندیس‌گذاری مستقیم.",
      "ستون‌ها را در برداری از رشته‌ها جمع کنید و در انتها با join و فاصله به هم بچسبانید.",
    ],
    solution: `//! رمز مربع: نرمالایز متن، چیدن سطر به سطر در مستطیل
//! و خواندن ستون‌ها از بالا به پایین.

/// متن را رمز مربع می‌کند.
/// متن خالی خروجی خالی می‌دهد و ستون‌ها در خروجی با فاصله جدا می‌شوند.
pub fn ciphertext(plaintext: &str) -> String {
    // نرمالایز: همه‌ی حروف کوچک می‌شوند و فقط رقم‌ها و حروف انگلیسی می‌مانند
    let chars: Vec<char> = plaintext
        .to_lowercase()
        .chars()
        .filter(|c| c.is_ascii_alphanumeric())
        .collect();

    if chars.is_empty() {
        return String::new();
    }

    let n = chars.len();

    // کوچک‌ترین تعداد ستون که مربعش از طول متن بزرگ‌تر یا مساوی است؛
    // با این انتخاب، تعداد سطرها همیشه کوچک‌تر یا مساوی ستون‌ها می‌ماند
    let mut columns = 1;
    while columns * columns < n {
        columns += 1;
    }

    // سطر به سطر چیدن؛ سطر آخر ممکن است کوتاه‌تر از بقیه باشد
    let rows: Vec<&[char]> = chars.chunks(columns).collect();

    // خواندن ستون‌ها از بالا به پایین و چپ به راست
    let mut groups: Vec<String> = Vec::new();
    for col in 0..columns {
        let mut group = String::new();
        for row in &rows {
            // سطر آخر کوتاه‌تر است؛ خانه‌ی نبود را رد می‌کنیم
            if let Some(&ch) = row.get(col) {
                group.push(ch);
            }
        }
        groups.push(group);
    }

    groups.join(" ")
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::ciphertext;

    #[test]
    fn classic_square_examples() {
        assert_eq!(ciphertext("haveaniceday"), "hae and via ecy");
        assert_eq!(ciphertext("feedthedog"), "fto ehg ee dd");
        assert_eq!(ciphertext("chillout"), "clu hlt io");
    }

    #[test]
    fn normalizes_before_encoding() {
        // بزرگ و کوچکی حروف، فاصله‌ها و علامت‌ها همه یکسان یا حذف می‌شوند
        assert_eq!(ciphertext("Go, go, go!"), "go og go");
    }

    #[test]
    fn perfect_square_text() {
        assert_eq!(ciphertext("Time is an illusion."), "tiis isli malo enun");
    }

    #[test]
    fn empty_and_single_character() {
        assert_eq!(ciphertext(""), "");
        assert_eq!(ciphertext("A."), "a");
    }
}`,
    explanation: [
      "سه مرحله‌ی رمز، سه تکه‌ی کد را مشخص می‌کنند: نرمالایز با فیلتر روی نویسه‌ها، تعیین ابعاد با جستجوی کوچک‌ترین مربع و خواندن ستونی. انتخاب تعداد ستون‌ها به‌صورت کوچک‌ترین عددی که مربعش متن را جا می‌دهد، تضمین می‌کند مستطیل تا جای ممکن مربع‌مانند و بلندتر از پهن باشد.",
      "متد chunks ستون‌بندی را رایگان می‌دهد: برش Vec<char> را به سطرهای هم‌طول می‌شکند و سطر آخر را کوتاه نگه می‌دارد. هنگام خواندن ستون‌ها، get با الگوی Some جای اندیس‌گذاری مستقیم می‌نشیند تا سطر ناقص panic ندهد؛ این همان مراقبت مرزی است که راست به آن عادت می‌دهد.",
      "خروجی با join و فاصله بین گروه‌ها ساخته می‌شود که ظاهر کلاسیک رمز را حفظ می‌کند. حالت‌های مرزی هم تمیزند: متن خالی زودهنگام رشته‌ی خالی می‌دهد و متن تک‌حرفی مستطیل یک‌در‌یک می‌شود.",
    ],
  },
];
