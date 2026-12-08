import type { Exercise } from "@/data/types";

/**
 * تمرین‌های آسان به سبک مسیر Rust در Exercism.
 * هر تمرین شامل صورت مسئله، مثال، راهنمای مرحله‌ای، راه‌حل کامل، تست و توضیح است.
 */
export const exercisesEasy: Exercise[] = [
  {
    slug: "hello-world",
    title: "سلام دنیا",
    en: "Hello World",
    difficulty: "easy",
    concepts: ["basics", "functions"],
    statement: [
      "در سراسر تاریخ برنامه‌نویسی، اولین برنامه‌ای که تازه‌کارها می‌نویسند یک سنت دیرینه دارد: نمایش عبارت «Hello, World!» روی خروجی. این تمرین ساده‌ترین شکل ممکن همین سنت است، اما به شما یاد می‌دهد چگونه در راست تابع تعریف کنیم، امضای آن را مشخص کنیم و مقداری از آن برگردانیم.",
      "تابعی به نام hello بنویسید که هیچ ورودی نمی‌گیرد و رشته‌ی «Hello, World!» را دقیقاً — با همان بزرگ و کوچکی حروف، همان فاصله و همان علامت تعجب — برمی‌گرداند. هیچ چاپی روی صفحه لازم نیست؛ فقط مقدار بازگشتی مهم است.",
      "نکته‌ای برای تازه‌کارها: نوع بازگشتی تابع در راست همیشه صریح اعلام می‌شود. اینجا نوع خروجی &'static str است؛ یعنی رشته‌ای ثابت که در تمام طول اجرای برنامه معتبر می‌ماند.",
    ],
    example: [
      { input: "hello()", output: "Hello, World!", note: "خروجی باید دقیقاً با همین نوشتار مطابقت داشته باشد." },
    ],
    hints: [
      "امضای تابع بدون ورودی است و نوع بازگشتی‌اش &'static str.",
      "در راست آخرین عبارت بدنه‌ی تابع، بدون سمیکالن، به‌عنوان مقدار بازگشتی برمی‌گردد.",
      "رشته‌های متنی بین دو کوتیشن دوبله نوشته می‌شوند و خودشان از نوع &'static str هستند.",
    ],
    solution: `/// سلام ساده‌ی دنیا — تمرین کلاسیک شروع هر زبان
pub fn hello() -> &'static str {
    // رشته‌ی لیترال در راست مستقیماً در بخش داده‌ی باینری زندگی می‌کند؛
    // پس هیچ تخصیص حافظه‌ای در زمان اجرا لازم نیست.
    "Hello, World!"
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::hello;

    #[test]
    fn says_hello_world() {
        assert_eq!(hello(), "Hello, World!");
    }

    #[test]
    fn result_is_repeatable() {
        // چند بار صدا زدن تابع باید همیشه همان نتیجه را بدهد
        assert_eq!(hello(), hello());
        assert_eq!(hello().len(), 13);
    }
}`,
    explanation: [
      "این تمرین سه قرارداد مهم راست را نشان می‌دهد: تعریف تابع با fn، اعلام نوع بازگشتی با پیکان و برگرداندن مقدار با آخرین عبارت بدون سمیکالن. اگر بعد از رشته سمیکالن بگذارید، عبارت به جمله‌ی خالی تبدیل می‌شود و کامپایلر خطای ناهمگونی نوع بازگشتی می‌دهد.",
      "نوع &'static str یعنی ارجاعی به رشته‌ای که در طول تمام برنامه معتبر است؛ رشته‌های لیترال مستقیماً داخل باینری کامپایل‌شده ذخیره می‌شوند و نیازی به تخصیص حافظه روی heap ندارند. یکی از دلایل سرعت بالای راست دقیقاً همین حذف تخصیص‌های غیرضروری است.",
    ],
  },
  {
    slug: "gigasecond",
    title: "گیگا ثانیه",
    en: "Gigasecond",
    difficulty: "easy",
    concepts: ["numbers", "std"],
    statement: [
      "یک گیگا ثانیه دقیقاً یک میلیارد (ده به توان نه) ثانیه است — حدوداً ۳۱٫۷ سال. فرض کنید می‌خواهید بدانید لحظه‌ی «یک گیگا ثانیه بعد از تولدتان» کی است؛ یعنی یک میلیارد ثانیه پس از یک لحظه‌ی مشخص.",
      "تابعی به نام after بنویسید که یک Unix timestamp را به‌صورت عدد صحیح بدون علامت u64 بگیرد (تعداد ثانیه‌های گذشته از اول ژانویه ۱۹۷۰) و همان مقدار به‌علاوه‌ی یک گیگا ثانیه را برگرداند. برای بیان مدت‌زمان از نوع std::time::Duration استفاده کنید تا معنای «یک میلیارد ثانیه» صریح در کد دیده شود.",
      "خروجی هم همچنان u64 است؛ چون u64 تا حدود ۵۸۴ میلیارد سال ثانیه را جا می‌دهد، نگرانی سرریز در این تمرین موضوعیت ندارد.",
    ],
    example: [
      { input: "after(0)", output: "1000000000", note: "لحظه‌ی مبدأ یونیکس به‌اضافه‌ی یک گیگا ثانیه." },
      { input: "after(1234567890)", output: "2234567890" },
    ],
    hints: [
      "ثابت Duration::from_secs(1_000_000_000) یک مدت‌زمان یک گیگا ثانیه‌ای می‌سازد.",
      "با متد as_secs می‌توانید از Duration دوباره تعداد ثانیه را به‌صورت u64 بیرون بکشید.",
      "ثابت را با const در سطح ماژول تعریف کنید تا تابع تمیز و خوانا بماند.",
    ],
    solution: `use std::time::Duration;

/// یک گیگا ثانیه = یک میلیارد ثانیه
const GIGASECOND: Duration = Duration::from_secs(1_000_000_000);

/// لحظه‌ی شروع را به‌صورت Unix timestamp (ثانیه) می‌گیرد
/// و یک گیگا ثانیه بعد از آن را برمی‌گرداند.
pub fn after(start: u64) -> u64 {
    // جمع معمولی u64 کافی است؛ برای محکم‌کاری می‌توان از checked_add هم استفاده کرد
    start + GIGASECOND.as_secs()
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::after;

    #[test]
    fn from_unix_epoch() {
        assert_eq!(after(0), 1_000_000_000);
    }

    #[test]
    fn arbitrary_moment() {
        assert_eq!(after(1_234_567_890), 2_234_567_890);
    }

    #[test]
    fn around_year_2000() {
        // 2000-01-01 ساعت 00:00 UTC
        assert_eq!(after(946_684_800), 1_946_684_800);
    }
}`,
    explanation: [
      "تمرین آگاهانه ساده است تا دو ابزار پایه را معرفی کند: نوع Duration در کتابخانه‌ی استاندارد که برای بیان مدت‌زمان طراحی شده (به‌جای عدد خام و بی‌معنا) و حساب ساده‌ی u64. تعریف GIGASECOND با const یعنی مقدار در زمان کامپایل شناخته می‌شود و در هر بار صدا زدن تابع دوباره ساخته نمی‌شود.",
      "نکته‌ی ظریف این است که Duration::as_secs مقدار u64 برمی‌گرداند، پس جمع دو u64 بی‌دردسر است. اگر بخواهید از سرریز مصون باشید، checked_add به‌جای خطای زمان اجرا یک Option برمی‌گرداند؛ در این تمرین هر دو رویکرد پذیرفتنی است.",
    ],
  },
  {
    slug: "leap",
    title: "سال کبیسه",
    en: "Leap Year",
    difficulty: "easy",
    concepts: ["logic", "operators"],
    statement: [
      "سال کبیسه سالی است که به‌جای ۳۶۵ روز، ۳۶۶ روز دارد تا تقویم با دوره‌ی گردش زمین هم‌راستا بماند. قاعده‌ی تقویم گرگوری کمی پیچ‌وتاب دارد و همین آن را به تمرین منطقی خوبی تبدیل می‌کند.",
      "قاعده این است: سالی که بر ۴ بخش‌پذیر است کبیسه است، مگر اینکه بر ۱۰۰ هم بخش‌پذیر باشد؛ در آن حالت فقط وقتی کبیسه است که بر ۴۰۰ هم بخش‌پذیر باشد. بنابراین ۱۹۹۶ کبیسه است، ۱۹۰۰ کبیسه نیست ولی ۲۰۰۰ کبیسه است.",
      "تابعی به نام is_leap_year بنویسید که سال را به‌صورت u64 بگیرد و true یا false برگرداند. راه‌حل می‌تواند در یک خط منطق بولی جا شود و همین‌قدر فشرده بودن، خوانایی را هم حفظ کند.",
    ],
    example: [
      { input: "is_leap_year(1996)", output: "true" },
      { input: "is_leap_year(1900)", output: "false", note: "بر ۱۰۰ بخش‌پذیر است ولی نه بر ۴۰۰." },
      { input: "is_leap_year(2000)", output: "true", note: "بر ۴۰۰ بخش‌پذیر است." },
    ],
    hints: [
      "عملگر باقیمانده % بخش‌پذیری را مشخص می‌کند: year % 4 == 0 یعنی بر ۴ بخش‌پذیر.",
      "در راست مثل خیلی از زبان‌ها && قوی‌تر از || است؛ اگر شک دارید پرانتز بگذارید تا معنا روشن شود.",
      "کل شرط را می‌توان به شکل «بر ۴ بخش‌پذیر و (نه بر ۱۰۰ بخش‌پذیر یا بر ۴۰۰ بخش‌پذیر)» فشرده کرد.",
    ],
    solution: `/// تشخیص سال کبیسه در تقویم گرگوری
pub fn is_leap_year(year: u64) -> bool {
    year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::is_leap_year;

    #[test]
    fn year_divisible_by_four() {
        assert!(is_leap_year(1996));
        assert!(is_leap_year(2024));
    }

    #[test]
    fn common_years_are_not_leap() {
        assert!(!is_leap_year(1997));
        assert!(!is_leap_year(2019));
    }

    #[test]
    fn century_rule() {
        assert!(!is_leap_year(1900));
        assert!(!is_leap_year(1800));
    }

    #[test]
    fn four_hundred_year_rule() {
        assert!(is_leap_year(2000));
        assert!(is_leap_year(2400));
    }
}`,
    explanation: [
      "کل مسئله یک عبارت منطقی است: بخش‌پذیری بر ۴ شرط لازم است و شرط دوم با واکُن منطقی ترکیب می‌شود. ارزیابی && و || اتصالی است، یعنی اگر سال بر ۴ بخش‌پذیر نباشد بقیه‌ی شرط‌ها اصلاً بررسی نمی‌شوند و اجرا سریع‌تر تمام می‌شود.",
      "این تمرین نشان می‌دهد خروجی توابعی که فقط درست یا نادرست برمی‌گردانند در راست دقیقاً از نوع bool است و نمی‌شود مثل C آن را با اعداد صفر و غیرصفر قاطی کرد؛ کامپایلر اجازه‌ی این اشتباه رایج را نمی‌دهد و همین سخت‌گیری منبع بخش بزرگی از اطمینان به کد راست است.",
    ],
  },
  {
    slug: "raindrops",
    title: "قطره‌های باران",
    en: "Raindrops",
    difficulty: "easy",
    concepts: ["strings", "logic"],
    statement: [
      "این تمرین الهام‌گرفته از بازی کودکانه‌ی FizzBuzz است: عددی به شما داده می‌شود و بسته به عوامل اولش صدایی تولید می‌کند. اگر عدد بر ۳ بخش‌پذیر باشد صدا «Pling» است، بر ۵ «Plang» و بر ۷ «Plong».",
      "اگر چند عامل در کار باشد، صداها باید دقیقاً به همین ترتیب به هم بچسبند: مثلاً ۲۱ بر ۳ و ۷ بخش‌پذیر است و صدایش «PlingPlong» می‌شود. اگر عدد بر هیچ‌کدام بخش‌پذیر نبود، خود عدد به‌صورت رشته برگردانده می‌شود.",
      "دقت کنید رقم‌های عدد هیچ نقشی ندارند؛ فقط بخش‌پذیری مهم است. مثلاً عدد ۵۲ با اینکه رقم ۵ دارد، خروجی «52» می‌گیرد چون بر ۵ بخش‌پذیر نیست.",
      "تابعی به نام raindrops بنویسید که u32 بگیرد و String برگرداند.",
    ],
    example: [
      { input: "raindrops(28)", output: "Plong", note: "۲۸ = ۴ × ۷؛ فقط بر ۷ بخش‌پذیر است." },
      { input: "raindrops(30)", output: "PlingPlang" },
      { input: "raindrops(34)", output: "34" },
      { input: "raindrops(105)", output: "PlingPlangPlong" },
    ],
    hints: [
      "شرط بخش‌پذیری را با n % 3 == 0 بررسی کنید و نتیجه را در یک String جمع کنید.",
      "برای تبدیل عدد به رشته می‌توانید از n.to_string() استفاده کنید.",
      "ترتیب بررسی ۳، ۵ و ۷ را از دست ندهید؛ رشته‌ی خروجی باید دقیقاً همان ترتیب را داشته باشد.",
      "به‌جای تکرار شرط‌ها می‌توانید روی آرایه‌ای از جفت‌های عامل و صدا هم حلقه بزنید.",
    ],
    solution: `/// تبدیل عدد به صدای قطره‌های باران بر اساس عوامل ۳، ۵ و ۷
pub fn raindrops(n: u32) -> String {
    let mut sound = String::new();

    if n % 3 == 0 {
        sound.push_str("Pling");
    }
    if n % 5 == 0 {
        sound.push_str("Plang");
    }
    if n % 7 == 0 {
        sound.push_str("Plong");
    }

    if sound.is_empty() {
        // هیچ‌کدام از عوامل موردنظر نبودند؛ خود عدد را برمی‌گردانیم
        n.to_string()
    } else {
        sound
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::raindrops;

    #[test]
    fn sound_for_three_five_seven() {
        assert_eq!(raindrops(3), "Pling");
        assert_eq!(raindrops(5), "Plang");
        assert_eq!(raindrops(7), "Plong");
    }

    #[test]
    fn combinations_in_order() {
        assert_eq!(raindrops(15), "PlingPlang");
        assert_eq!(raindrops(21), "PlingPlong");
        assert_eq!(raindrops(35), "PlangPlong");
        assert_eq!(raindrops(105), "PlingPlangPlong");
    }

    #[test]
    fn digits_do_not_matter() {
        // ۵۲ با اینکه رقم ۵ دارد بر ۵ بخش‌پذیر نیست
        assert_eq!(raindrops(52), "52");
        // ۱۰۵۲ = ۴ × ۲۶۳؛ نه بر ۳ و نه بر ۵ و نه بر ۷ بخش‌پذیر نیست
        assert_eq!(raindrops(1052), "1052");
    }

    #[test]
    fn plain_numbers_returned_as_string() {
        assert_eq!(raindrops(1), "1");
        assert_eq!(raindrops(28), "Plong");
    }
}`,
    explanation: [
      "راه‌حل یک الگوی تجمع ساده است: رشته‌ای خالی می‌سازیم و بسته به بخش‌پذیری‌ها بخش‌های صدا را به آن می‌چسبانیم. push_str روش ارزان چسباندن &str به String است و تخصیص حافظه‌ی جدیدی انجام نمی‌دهد.",
      "نکته‌ی آموزشی اصلی تفاوت String و &str است: String مالک حافظه است و می‌تواند رشد کند، ولی &str فقط یک نما روی داده‌ی متنی است. متد is_empty به ما می‌گوید آیا اصلاً صدایی تولید شده یا باید خود عدد برگردد؛ این الگوی «بساز و در صورت خالی بودن جایگزین کن» در خیلی از تمرین‌های رشته‌ای تکرار می‌شود.",
    ],
  },
  {
    slug: "bob",
    title: "پاسخ‌های باب",
    en: "Bob",
    difficulty: "easy",
    concepts: ["strings", "logic"],
    statement: [
      "باب یک نوجوان کم‌حرف است و بسته به حال‌وهوای جمله‌ی شما جواب‌های آماده دارد. شما باید رفتار او را شبیه‌سازی کنید. جواب‌های باب دقیقاً این‌ها هستند و کوچک‌ترین تغییری در آن‌ها مجاز نیست.",
      "اگر پیام خالی یا فقط فاصله باشد باب می‌گوید «Fine. Be that way!». اگر پیام با علامت سوال تمام شود و حروفش فریادی (همه بزرگ) باشد می‌گوید «Calm down, I know what I'm doing!». اگر فقط سوال معمولی باشد «Sure.»، اگر فریاد باشد ولی سوال نباشد «Whoa, chill out!» و در بقیه‌ی حالت‌ها «Whatever.».",
      "فریاد بودن یعنی جمله حداقل یک حرف الفبایی دارد و همه‌ی حروف الفبایی‌اش بزرگ‌اند. اعداد و علائم در تشخیص فریاد نقشی ندارند؛ مثلاً «1, 2, 3 GO!» فریاد است ولی «1, 2, 3» نیست.",
      "پیاده‌سازی را به شکل struct خالی به نام Bob با متد reply بنویسید؛ ورودی &str و خروجی &'static str است.",
    ],
    example: [
      { input: "Bob::reply(\"Does this cryogenic chamber make me roundy?\")", output: "Sure." },
      { input: "Bob::reply(\"WATCH OUT!\")", output: "Whoa, chill out!" },
      { input: "Bob::reply(\"   \")", output: "Fine. Be that way!", note: "پیام فقط فاصله است؛ یعنی سکوت." },
    ],
    hints: [
      "اول پیام را با trim تمیز کنید تا فاصله‌های ابتدا و انتها در تشخیص سکوت و علامت سوال خلل نیندازند.",
      "برای تشخیص فریاد دو شرط لازم است: وجود حداقل یک حرف الفبایی با any و بزرگ بودن همه‌ی حروف با all.",
      "ترتیب بررسی حالت‌ها مهم است؛ سوالِ فریادی باید قبل از سوال معمولی و فریاد ساده چک شود.",
      "متدهای مفید: is_empty، ends_with و char::is_alphabetic و char::is_uppercase.",
    ],
    solution: `/// شبیه‌سازی نوجوانی کم‌حرف به نام باب
pub struct Bob;

impl Bob {
    /// پاسخ باب به پیام داده‌شده
    pub fn reply(message: &str) -> &'static str {
        let msg = message.trim();

        // سکوت: پیام خالی یا فقط فاصله
        if msg.is_empty() {
            return "Fine. Be that way!";
        }

        // فریاد: حداقل یک حرف الفبایی دارد و همه‌ی حروف بزرگ‌اند
        let shouting = msg.chars().any(|c| c.is_alphabetic())
            && msg
                .chars()
                .filter(|c| c.is_alphabetic())
                .all(|c| c.is_uppercase());
        let question = msg.ends_with('?');

        if shouting && question {
            "Calm down, I know what I'm doing!"
        } else if question {
            "Sure."
        } else if shouting {
            "Whoa, chill out!"
        } else {
            "Whatever."
        }
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::Bob;

    #[test]
    fn statements_get_whatever() {
        assert_eq!(Bob::reply("Tom-ay-to, tom-aaaah-to."), "Whatever.");
        assert_eq!(Bob::reply("1, 2, 3"), "Whatever.");
    }

    #[test]
    fn questions_get_sure() {
        assert_eq!(Bob::reply("Does this cryogenic chamber make me roundy?"), "Sure.");
        // فاصله‌ی اضافه در انتها نباید تشخیص سوال را خراب کند
        assert_eq!(Bob::reply("Are you okay?   "), "Sure.");
    }

    #[test]
    fn shouting_gets_chill_out() {
        assert_eq!(Bob::reply("WATCH OUT!"), "Whoa, chill out!");
        // اعداد مانع فریاد نیستند
        assert_eq!(Bob::reply("1, 2, 3 GO!"), "Whoa, chill out!");
    }

    #[test]
    fn shouting_question_gets_calm_down() {
        assert_eq!(Bob::reply("WHAT'S GOING ON?"), "Calm down, I know what I'm doing!");
    }

    #[test]
    fn silence_gets_fine() {
        assert_eq!(Bob::reply(""), "Fine. Be that way!");
        assert_eq!(Bob::reply("   "), "Fine. Be that way!");
    }
}`,
    explanation: [
      "قلب تمرین، طبقه‌بندی پیام با ترکیب دو ویژگی مستقل است: فریاد بودن و سوال بودن. هر دو یک‌بار محاسبه می‌شوند و بعد با زنجیره‌ی if/else ترکیب می‌کنیم. توجه کنید سوال فریادی باید زودتر از سوال معمولی و فریاد ساده بررسی شود وگرنه هرگز به آن نمی‌رسیم.",
      "از نظر راست، نکته‌ی جالب این است که reply متدی بدون self است؛ یعنی تابعی وابسته به نوع Bob، نه به نمونه‌ای از آن. این الگو (struct خالی به‌عنوان فضای نام) در کدهای راست و تمرین‌های Exercism بسیار رایج است.",
      "خروجی &'static str است چون همه‌ی جواب‌ها رشته‌های لیترال ثابت‌اند و نیازی به ساخت String نیست؛ نتیجه صفر تخصیص حافظه در زمان اجراست.",
    ],
  },
  {
    slug: "grains",
    title: "دانه‌های شطرنج",
    en: "Grains",
    difficulty: "easy",
    concepts: ["numbers", "loops"],
    statement: [
      "افسانه‌ی معروف صفحه‌ی شطرنج: مخترع شطرنج از پادشاه پاداش عجیبی خواست — یک دانه‌ی گندم روی خانه‌ی اول، دو دانه روی دوم، و روی هر خانه دو برابر خانه‌ی قبل. یعنی خانه‌ی nام ۲ به توان n منهای ۱ دانه دارد و مجموع کل تخته به‌سرعت به اعدادی نجومی می‌رسد.",
      "دو تابع بنویسید: square(n) تعداد دانه‌های خانه‌ی nام را برمی‌گرداند و total() مجموع دانه‌های همه‌ی ۶۴ خانه را. n معتبر عددی بین ۱ و ۶۴ است؛ برای n صفر یا بزرگ‌تر از ۶۴ باید None برگردانده شود.",
      "خانه‌ی ۶۴ام به‌تنهایی ۹٬۲۲۳٬۳۷۲٬۰۳۶٬۸۵۴٬۷۷۵٬۸۰۸ دانه دارد و مجموع کل دقیقاً برابر ۱۸٬۴۴۶٬۷۴۴٬۰۷۳٬۷۰۹٬۵۵۱٬۶۱۵ است یعنی ۲ به توان ۶۴ منهای ۱ — عددی که دقیقاً روی مرز ظرفیت u64 می‌نشیند. به همین دلیل محاسبات را با u128 انجام دهید تا حساب‌کتاب اضافه‌ای لازم نباشد.",
    ],
    example: [
      { input: "square(1)", output: "Some(1)" },
      { input: "square(32)", output: "Some(4294967296)", note: "دو به توان سی‌ویک." },
      { input: "square(65)", output: "None", note: "فقط خانه‌های ۱ تا ۶۴ معتبرند." },
      { input: "total()", output: "18446744073709551615" },
    ],
    hints: [
      "انتقال بیتی سریع‌ترین راه دو برابر کردن است: 1u128 << (n - 1) یعنی دو به توان n منهای ۱.",
      "قبل از شیفت، اعتبار n را چک کنید: صفر یا بزرگ‌تر از ۶۴ یعنی None.",
      "برای مجموع می‌توانید روی بازه‌ی ۱ تا ۶۴ با map و sum بروید یا نتیجه را مستقیم به شکل دو به توان ۶۴ منهای ۱ بنویسید.",
    ],
    solution: `/// تعداد دانه‌های خانه‌ی nام صفحه‌ی شطرنج (۱ تا ۶۴)
pub fn square(n: u32) -> Option<u128> {
    if n == 0 || n > 64 {
        return None;
    }
    // دو به توان (n منهای ۱) با انتقال بیتی
    Some(1u128 << (n - 1))
}

/// مجموع دانه‌های همه‌ی خانه‌های صفحه
pub fn total() -> u128 {
    (1u32..=64)
        .map(|n| 1u128 << (n - 1))
        .sum()
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{square, total};

    #[test]
    fn first_squares_double_each_time() {
        assert_eq!(square(1), Some(1));
        assert_eq!(square(2), Some(2));
        assert_eq!(square(8), Some(128));
        assert_eq!(square(16), Some(32768));
    }

    #[test]
    fn last_square_is_huge() {
        assert_eq!(square(32), Some(4294967296));
        assert_eq!(square(64), Some(9223372036854775808));
    }

    #[test]
    fn invalid_positions() {
        assert_eq!(square(0), None);
        assert_eq!(square(65), None);
    }

    #[test]
    fn grand_total() {
        assert_eq!(total(), 18446744073709551615);
    }
}`,
    explanation: [
      "این تمرین دروازه‌ی ورود به بحث اعداد بزرگ در راست است: u128 در کتابخانه‌ی استاندارد وجود دارد و برای همین محاسبات نجومی ساخته شده است. شیفت بیتی 1u128 << k معادل دو به توان k است ولی از pow صریح‌تر و سریع‌تر.",
      "بازگشت Option<u128> به‌جای panic قرارداد راست است: ورودی نامعتبر بخشی از منطق معمولی تابع است نه یک باگ، پس با نوع گزینه‌ای مدل می‌شود و فراخواننده مجبور است هر دو حالت را مدیریت کند.",
      "اگر حساب کنید مجموع کل دقیقاً دو به توان ۶۴ منهای ۱ است؛ یعنی همان مرز u64. این نتیجه‌ی ریاضی زیبا نشان می‌دهد در مسائل با رشد نمایی، انتخاب نوع عددی باید از همان ابتدا آگاهانه باشد.",
    ],
  },
  {
    slug: "hamming",
    title: "فاصله‌ی همینگ",
    en: "Hamming",
    difficulty: "easy",
    concepts: ["iterators", "strings"],
    statement: [
      "فاصله‌ی همینگ تعداد موقعیت‌هایی است که دو رشته‌ی هم‌طول در آن‌ها با هم فرق دارند. در زیست‌شناسی محاسباتی این معیار ساده برای سنجش جهش‌های نقطه‌ای بین دو رشته‌ی DNA استفاده می‌شود که فقط از چهار حرف A و C و G و T ساخته شده‌اند.",
      "تابعی به نام hamming_distance بنویسید که دو رشته بگیرد و تعداد تفاوت‌ها را برگرداند. اگر طول دو رشته برابر نباشد مقایسه بی‌معناست و باید None برگردد؛ در غیر این صورت Some(count).",
      "در راست این تمرین فرصت خوبی برای آشنایی با متد zip است که دو توالی را مثل زیپ به هم می‌دوزد و جفت‌جفت تحویل می‌دهد.",
    ],
    example: [
      { input: "hamming_distance(\"GGACG\", \"GGTCG\")", output: "Some(1)", note: "فقط موقعیت سوم فرق دارد: A در برابر T." },
      { input: "hamming_distance(\"GGACGGATTCTG\", \"AGGACGGATTCT\")", output: "Some(9)" },
      { input: "hamming_distance(\"AATG\", \"AAA\")", output: "None", note: "طول‌ها برابر نیستند." },
    ],
    hints: [
      "قبل از هر چیز طول دو رشته را با chars().count() مقایسه کنید؛ شمارش کاراکتر نه بایت، چون رشته‌ها می‌توانند یونیکد باشند.",
      "با zip جفت‌های متناظر را بسازید، با filter فقط جفت‌های نابرابر را نگه دارید و در انتها count بزنید.",
      "کل بدنه می‌تواند در دو خط فشرده شود: یک چک طول و یک زنجیره‌ی iterator.",
    ],
    solution: `/// فاصله‌ی همینگ دو رشته‌ی DNA؛ طول نابرابر یعنی None
pub fn hamming_distance(a: &str, b: &str) -> Option<usize> {
    if a.chars().count() != b.chars().count() {
        return None;
    }
    Some(
        a.chars()
            .zip(b.chars())
            .filter(|(x, y)| x != y)
            .count(),
    )
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::hamming_distance;

    #[test]
    fn identical_and_empty() {
        assert_eq!(hamming_distance("", ""), Some(0));
        assert_eq!(hamming_distance("A", "A"), Some(0));
    }

    #[test]
    fn single_mutation() {
        assert_eq!(hamming_distance("G", "T"), Some(1));
        assert_eq!(hamming_distance("GGACG", "GGTCG"), Some(1));
    }

    #[test]
    fn long_strands() {
        assert_eq!(hamming_distance("GGACGGATTCTG", "AGGACGGATTCT"), Some(9));
        assert_eq!(hamming_distance("GGACTGAAATCTG", "GGACTGAAATCTG"), Some(0));
    }

    #[test]
    fn unequal_lengths_are_invalid() {
        assert_eq!(hamming_distance("AATG", "AAA"), None);
        assert_eq!(hamming_distance("ATA", "AGTG"), None);
    }
}`,
    explanation: [
      "تمام منطق تمرین در یک زنجیره‌ی iterator خلاصه می‌شود: zip دو رشته را به جفت‌های کاراکتر تبدیل می‌کند، filter جفت‌های برابر را حذف می‌کند و count تعداد باقی‌مانده‌ها را می‌شمارد. این زنجیره هیچ حلقه‌ی صریح و هیچ ایندکسی ندارد و دقیقاً همان کد اعلامی است که از راست انتظار می‌رود.",
      "استفاده از chars به‌جای bytes تابع را عمومی‌تر می‌کند؛ روی رشته‌های یونیکد ایندکس‌گیری بایتی می‌تواند وسط یک کاراکتر چندبایتی برش بخورد. بازگشت Option هم قرارداد این تمرین است: طول نابرابر خطای منطقی است و با None اعلام می‌شود نه با panic.",
    ],
  },
  {
    slug: "collatz-conjecture",
    title: "حدس کولاتز",
    en: "Collatz Conjecture",
    difficulty: "easy",
    concepts: ["loops", "option"],
    statement: [
      "حدس کولاتز یکی از مسائل مشهور و حل‌نشده‌ی ریاضیات است: هر عدد طبیعی را بگیرید؛ اگر زوج بود نصفش کنید و اگر فرد بود سه برابرش کنید و یک اضافه کنید. با تکرار این قاعده حدس می‌شود بالاخره به عدد ۱ می‌رسید؛ مثلاً زنجیره‌ی ۱۲ این است: ۱۲، ۶، ۳، ۱۰، ۵، ۱۶، ۸، ۴، ۲، ۱.",
      "تابعی به نام collatz بنویسید که طول زنجیره را — یعنی تعداد گام‌ها تا رسیدن به ۱ — برمی‌گرداند. عدد ۱ خودش صفر گام طول می‌کشد چون از قبل در مقصد است.",
      "ورودی از نوع u64 است ولی صفر زنجیره ندارد و باید None برگرداند. برای اینکه در زنجیره‌های طولانی عدد واسط از ظرفیت u64 بیرون نزند، از checked_mul و checked_add استفاده کنید که به‌جای سرریز خاموش، None می‌دهند.",
    ],
    example: [
      { input: "collatz(1)", output: "Some(0)", note: "۱ از قبل مقصد است." },
      { input: "collatz(12)", output: "Some(9)" },
      { input: "collatz(27)", output: "Some(111)", note: "یکی از طولانی‌ترین زنجیره‌ها برای اعداد کوچک." },
      { input: "collatz(0)", output: "None" },
    ],
    hints: [
      "حلقه‌ی while با شرط current != 1 ساختار اصلی است و شمارنده‌ای گام‌ها را می‌شمارد.",
      "زوج یا فرد بودن را با current % 2 بررسی کنید.",
      "checked_mul(3) یک Option<u64> می‌دهد؛ با عملگر ? می‌توانید None را زودتر از تابع بیرون بیندازید.",
      "صفر را قبل از ورود به حلقه مدیریت کنید.",
    ],
    solution: `/// طول زنجیره‌ی کولاتز تا رسیدن به ۱؛ ورودی صفر یعنی None
pub fn collatz(n: u64) -> Option<usize> {
    if n == 0 {
        return None;
    }
    let mut current = n;
    let mut steps = 0usize;

    while current != 1 {
        current = if current % 2 == 0 {
            current / 2
        } else {
            // سه برابر به‌علاوه‌ی یک ممکن است از ظرفیت u64 بیرون بزند
            current.checked_mul(3)?.checked_add(1)?
        };
        steps += 1;
    }

    Some(steps)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::collatz;

    #[test]
    fn trivial_chains() {
        assert_eq!(collatz(1), Some(0));
        assert_eq!(collatz(2), Some(1));
        assert_eq!(collatz(4), Some(2));
    }

    #[test]
    fn known_lengths() {
        assert_eq!(collatz(6), Some(8));
        assert_eq!(collatz(12), Some(9));
    }

    #[test]
    fn famous_long_chain() {
        assert_eq!(collatz(27), Some(111));
    }

    #[test]
    fn zero_has_no_chain() {
        assert_eq!(collatz(0), None);
    }
}`,
    explanation: [
      "حلقه‌ی while ساده‌ترین ابزار برای شبیه‌سازی زنجیره است؛ چون طول زنجیره از قبل معلوم نیست، حلقه‌ی for با بازه جواب نمی‌دهد. شرط توقف رسیدن به ۱ است و شمارنده‌ی steps دقیقاً تعداد دفعات به‌روزرسانی current را می‌شمارد.",
      "جزئیات راست‌گونه‌ی تمرین استفاده از checked_mul و checked_add است: عملگرهای معمولی در نسخه‌ی release سرریز را خاموش دور می‌زنند و عدد بی‌معنا تولید می‌کنند، ولی نسخه‌های checked در چنین لحظه‌ای None برمی‌گردانند. عملگر ? داخل تابعی که Option برمی‌گرداند یعنی «در صورت None همان‌جا None را برگردان» و همین کد را کوتاه نگه می‌دارد.",
    ],
  },
  {
    slug: "nth-prime",
    title: "عدد اول nام",
    en: "Nth Prime",
    difficulty: "easy",
    concepts: ["loops", "logic"],
    statement: [
      "عدد اول عددی بزرگ‌تر از ۱ است که فقط بر ۱ و خودش بخش‌پذیر باشد: ۲، ۳، ۵، ۷، ۱۱ و همین‌طور ادامه. در این تمرین باید n‌اُمین عدد اول را پیدا کنید؛ مثلاً عدد اول ششم ۱۳ است و عدد اول هزارم ۷۹۱۹.",
      "تابعی به نام nth_prime بنویسید که n را به‌صورت u32 می‌گیرد و Some(عدد) برمی‌گرداند. برای n صفر عدد اول تعریف‌نشده است و باید None برگردد.",
      "برای تشخیص اول بودن کافی است عدد را بر همه‌ی اعداد تا جذرش تقسیم کنید؛ روش آزمون‌وتخطای ساده برای بازه‌های معمول به‌قدر کافی سریع است.",
    ],
    example: [
      { input: "nth_prime(1)", output: "Some(2)" },
      { input: "nth_prime(6)", output: "Some(13)" },
      { input: "nth_prime(100)", output: "Some(541)" },
      { input: "nth_prime(0)", output: "None" },
    ],
    hints: [
      "یک تابع کمکی is_prime بنویسید که با تقسیم‌های متوالی کار می‌کند و برای اعداد زوج بعد از ۲ زودتر false بدهد.",
      "شرط توقف حلقه‌ی تقسیم‌ها d * d <= k است؛ لازم نیست تا خود k ادامه دهید.",
      "در تابع اصلی یک شمارنده نگه دارید و کاندیدها را از ۲ به بالا امتحان کنید تا شمارنده به n برسد.",
    ],
    solution: `/// n‌اُمین عدد اول؛ n صفر یعنی None
pub fn nth_prime(n: u32) -> Option<u32> {
    if n == 0 {
        return None;
    }
    let mut found = 0u32;
    let mut candidate = 1u32;

    while found < n {
        candidate += 1;
        if is_prime(candidate) {
            found += 1;
        }
    }

    Some(candidate)
}

/// آزمون اول بودن با تقسیم بر اعداد تا جذر
fn is_prime(k: u32) -> bool {
    if k < 2 {
        return false;
    }
    if k == 2 {
        return true;
    }
    if k % 2 == 0 {
        return false;
    }
    let mut d = 3u32;
    while d * d <= k {
        if k % d == 0 {
            return false;
        }
        d += 2;
    }
    true
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::nth_prime;

    #[test]
    fn first_primes() {
        assert_eq!(nth_prime(1), Some(2));
        assert_eq!(nth_prime(2), Some(3));
        assert_eq!(nth_prime(6), Some(13));
        assert_eq!(nth_prime(10), Some(29));
    }

    #[test]
    fn hundredth_prime() {
        assert_eq!(nth_prime(100), Some(541));
    }

    #[test]
    fn thousandth_prime() {
        assert_eq!(nth_prime(1000), Some(7919));
    }

    #[test]
    fn zero_is_invalid() {
        assert_eq!(nth_prime(0), None);
    }
}`,
    explanation: [
      "ساختار راه‌حل دو لایه دارد: لایه‌ی بیرونی فقط می‌شمارد و لایه‌ی داخلی یعنی is_prime تصمیم می‌گیرد. بهینه‌سازی‌های کوچک اما مهم اینجا عبور از اعداد زوج بعد از ۲ و توقف در d * d <= k است که پیچیدگی هر آزمون را از خطی به جذر کاهش می‌دهد.",
      "تابع is_prime عمومی (pub) نیست چون بیرون از ماژول به آن نیازی نیست؛ این تفکیک دید یکی از ابزارهای نظم‌دهی به کد در راست است. خروجی Option هم مثل تمرین‌های قبل ورودی مرزی n صفر را به‌جای panic با None مدل می‌کند.",
    ],
  },
  {
    slug: "difference-of-squares",
    title: "تفاضل مربع‌ها",
    en: "Difference of Squares",
    difficulty: "easy",
    concepts: ["ranges", "iterators"],
    statement: [
      "دو مقدار کلاسیک ریاضیات: «مربع مجموع» یعنی اول اعداد ۱ تا n را جمع کنید و بعد مربعش کنید؛ و «مجموع مربع‌ها» یعنی هر عدد را مربع کنید و بعد جمع بزنید. این دو برای n بزرگ‌تر از ۱ برابر نیستند و تفاوت‌شان عددی جالب است.",
      "سه تابع بنویسید: square_of_sum(n)، sum_of_squares(n) و difference(n) که تفاوت این دو را برمی‌گرداند. چون مربع مجموع همیشه بزرگ‌تر یا مساوی مجموع مربع‌هاست، تفریق روی u64 همیشه امن است.",
      "این تمرین بهترین فرصت برای تمرین بازه‌ها و iteratorهاست: بازه‌ی ۱ تا n را با map و sum بدون هیچ حلقه‌ی صریحی پردازش کنید.",
    ],
    example: [
      { input: "square_of_sum(10)", output: "3025", note: "مجموع ۵۵ است و ۵۵ به توان دو ۳۰۲۵." },
      { input: "sum_of_squares(10)", output: "385" },
      { input: "difference(10)", output: "2640" },
      { input: "difference(5)", output: "170" },
    ],
    hints: [
      "بازه‌ی شامل را با 1..=n بسازید؛ دو نقطه با علامت مساوی یعنی انتها هم داخل بازه است.",
      "برای جمع، تعیین نوع لازم است: sum::<u64>() تا کامپایلر نوع جمع را بداند.",
      "سه تابع را طوری بنویسید که difference از دو تابع دیگر استفاده کند و منطق تکرار نشود.",
    ],
    solution: `/// مربع مجموع اعداد ۱ تا n
pub fn square_of_sum(n: u32) -> u64 {
    let sum: u64 = (1..=n as u64).sum();
    sum * sum
}

/// مجموع مربع‌های اعداد ۱ تا n
pub fn sum_of_squares(n: u32) -> u64 {
    (1..=n as u64).map(|x| x * x).sum()
}

/// تفاوت مربع مجموع با مجموع مربع‌ها
pub fn difference(n: u32) -> u64 {
    square_of_sum(n) - sum_of_squares(n)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{difference, square_of_sum, sum_of_squares};

    #[test]
    fn small_values() {
        assert_eq!(square_of_sum(5), 225);
        assert_eq!(sum_of_squares(5), 55);
        assert_eq!(difference(5), 170);
    }

    #[test]
    fn classic_value_ten() {
        assert_eq!(square_of_sum(10), 3025);
        assert_eq!(sum_of_squares(10), 385);
        assert_eq!(difference(10), 2640);
    }

    #[test]
    fn hundred() {
        assert_eq!(difference(100), 25164150);
    }

    #[test]
    fn edge_of_one() {
        assert_eq!(difference(1), 0);
    }
}`,
    explanation: [
      "هر دو تابع با یک iterator واحد نوشته شده‌اند: بازه‌ی 1..=n توالی تنبلی است که با sum مصرف می‌شود. نکته‌ی ظریف این است که sum بدون تعیین نوع نمی‌تواند نوع خروجی را حدس بزند؛ پس یا با let sum: u64 نوع را اعلام می‌کنیم یا از turbofish مثل sum::<u64>() استفاده می‌کنیم.",
      "تابع difference صرفاً دو تابع دیگر را صدا می‌زند؛ این ترکیب‌پذیری یعنی هر تابع فقط یک کار می‌کند و تست‌ها هم به‌تفکیک قابل نوشتن‌اند. چون مربع مجموع همیشه بزرگ‌تر است، تفریق روی u64 هرگز زیر صفر نمی‌رود.",
    ],
  },
  {
    slug: "sum-of-multiples",
    title: "جمع مضرب‌ها",
    en: "Sum of Multiples",
    difficulty: "easy",
    concepts: ["sets", "iterators"],
    statement: [
      "لیستی از اعداد و یک حد بالایی به شما داده می‌شود. باید همه‌ی مضرب‌های اعداد لیست که کمتر از حد بالایی‌اند را پیدا و جمع بزنید؛ خودِ حد شمرده نمی‌شود. مثلاً مضرب‌های ۳ و ۵ کمتر از ۲۰ عبارت‌اند از ۳، ۵، ۶، ۹، ۱۰، ۱۲، ۱۵ و ۱۸ که جمعشان ۷۸ است.",
      "چند نکته‌ی مرزی مهم است: لیست ممکن است مضرب تکراری داشته باشد (مثل دو بار ۳) که نباید جمع دو بار حساب شود؛ ممکن است عدد صفر داخل لیست باشد که باید نادیده گرفته شود؛ و لیست ممکن است خالی باشد که خروجی صفر است.",
      "تابعی به نام sum_of_multiples بنویسید که حد را به‌صورت u32 و برش لیست عوامل را به‌صورت &[u32] بگیرد. برای جلوگیری از جمع تکراری از HashSet استفاده کنید.",
    ],
    example: [
      { input: "sum_of_multiples(20, &[3, 5])", output: "78" },
      { input: "sum_of_multiples(10, &[3, 3])", output: "18", note: "تکرار عامل ۳ نباید جمع را دو برابر کند." },
      { input: "sum_of_multiples(10, &[0, 3])", output: "18", note: "عامل صفر نادیده گرفته می‌شود." },
    ],
    hints: [
      "برای هر عامل از خودش شروع کنید و با گام به اندازه‌ی همان عامل تا زیر حد جلو بروید.",
      "قبل از حلقه، عامل‌های صفر و عامل‌های بزرگ‌تر یا مساوی حد را کنار بگذارید؛ وگرنه حلقه‌ی بی‌نهایت یا اتلاف می‌سازید.",
      "HashSet با متد insert تکرار را خودبه‌خود حذف می‌کند؛ در انتها روی مجموعه sum بزنید.",
    ],
    solution: `use std::collections::HashSet;

/// جمع مضرب‌های منحصربه‌فرد عوامل که از حد کمترند
pub fn sum_of_multiples(limit: u32, factors: &[u32]) -> u32 {
    let mut multiples: HashSet<u32> = HashSet::new();

    for &f in factors {
        // صفر مضرب معناداری ندارد و عاملِ بزرگ‌تر از حد هم بی‌اثر است
        if f == 0 || f >= limit {
            continue;
        }
        let mut m = f;
        while m < limit {
            multiples.insert(m);
            m += f;
        }
    }

    multiples.iter().sum()
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::sum_of_multiples;

    #[test]
    fn classic_case() {
        assert_eq!(sum_of_multiples(20, &[3, 5]), 78);
        assert_eq!(sum_of_multiples(100, &[3, 5]), 2318);
    }

    #[test]
    fn duplicate_factors_counted_once() {
        assert_eq!(sum_of_multiples(10, &[3, 3]), 18);
    }

    #[test]
    fn zero_factor_is_ignored() {
        assert_eq!(sum_of_multiples(10, &[0, 3]), 18);
        assert_eq!(sum_of_multiples(10, &[0]), 0);
    }

    #[test]
    fn empty_and_tiny_limits() {
        assert_eq!(sum_of_multiples(10, &[]), 0);
        assert_eq!(sum_of_multiples(1, &[3, 5]), 0);
    }
}`,
    explanation: [
      "ایده‌ی اصلی استفاده از HashSet به‌عنوان مکان تجمع است: هر عدد فقط یک‌بار وارد مجموعه می‌شود حتی اگر از چند عامل مختلف آمده باشد. متد insert تکراری‌ها را خودکار حذف می‌کند و sum در انتها روی اعضای مجموعه کار می‌کند.",
      "دو حالت مرزی همین‌جا حل می‌شوند: عامل صفر چون گام صفر حلقه‌ی بی‌نهایت می‌سازد باید صریحاً رد شود، و عامل بزرگ‌تر یا مساوی حد هیچ مضرب معتبری زیر حد ندارد. گرفتن ورودی به شکل &[u32] یعنی تابع با آرایه، برش و Vec کار می‌کند بدون کپی — یکی از رایج‌ترین امضاها در کد راست.",
    ],
  },
  {
    slug: "word-count",
    title: "شمارش کلمات",
    en: "Word Count",
    difficulty: "easy",
    concepts: ["hashmaps", "strings"],
    statement: [
      "خروجی این تمرین یک واژه‌نامه‌ی شمارش است: هر کلمه‌ی جمله و تعداد تکرارش. کلمه‌ها با کوچک‌سازی حروف مقایسه می‌شوند تا «Hello» و «hello» یکی حساب شوند.",
      "تعریف کلمه: هر دنباله‌ی پیوسته از حروف و ارقام به‌علاوه‌ی علامت آپستروف درون کلمه. یعنی «can't» یک کلمه‌ی کامل است، ولی آپستروف ابتدا و انتهای کلمه (ناشی از نقل‌قول تایپی) باید حذف شود. همه‌ی نقطه‌ها، کاماها و کاراکترهای دیگر جداکننده‌اند.",
      "تابعی به نام word_count بنویسید که &str بگیرد و HashMap<String, usize> برگرداند؛ کلیدها کلمه‌های کوچک‌شده و مقادیر تعداد تکرار.",
    ],
    example: [
      { input: "word_count(\"one fish two fish red fish blue fish\")", output: "fish: 4, one: 1, two: 1, red: 1, blue: 1" },
      { input: "word_count(\"go Go GO\")", output: "go: 3" },
      { input: "word_count(\"It's yours. It's mine.\")", output: "it's: 2, yours: 1, mine: 1" },
    ],
    hints: [
      "متد split در راست می‌تواند به‌جای رشته، یک بستار بگیرد که تعیین کند کدام کاراکترها جداکننده‌اند.",
      "متد trim_matches می‌تواند آپستروف‌های ابتدا و انتهای هر قطعه را پاک کند؛ بعد از آن ممکن است قطعه‌ی خالی به وجود بیاید که باید فیلتر شود.",
      "الگوی استاندارد شمارش با HashMap این است: با entry(word).or_insert(0) ورودی بسازید و با عملگر += یک واحد اضافه کنید.",
      "to_lowercase یک String جدید می‌سازد؛ این تخصیص لازم است چون کلید HashMap باید مالک داده‌ی خودش باشد.",
    ],
    solution: `use std::collections::HashMap;

/// شمارش کلمات جمله؛ حروف کوچک می‌شوند و آپستروف‌های لبه حذف می‌شوند
pub fn word_count(phrase: &str) -> HashMap<String, usize> {
    let mut counts: HashMap<String, usize> = HashMap::new();

    // جداکننده: هر کاراکتری که نه حرف یا رقم است و نه آپستروف
    let is_separator = |c: char| !c.is_alphanumeric() && !"'".contains(c);

    for word in phrase.split(is_separator) {
        let word = word.trim_matches("'").to_lowercase();
        if word.is_empty() {
            continue;
        }
        *counts.entry(word).or_insert(0) += 1;
    }

    counts
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::word_count;

    #[test]
    fn counts_one_word() {
        let counts = word_count("word");
        assert_eq!(counts.get("word"), Some(&1));
        assert_eq!(counts.len(), 1);
    }

    #[test]
    fn counts_repeated_words() {
        let counts = word_count("one fish two fish red fish blue fish");
        assert_eq!(counts.get("fish"), Some(&4));
        assert_eq!(counts.get("red"), Some(&1));
        assert_eq!(counts.len(), 5);
    }

    #[test]
    fn case_insensitive() {
        let counts = word_count("go Go GO");
        assert_eq!(counts.get("go"), Some(&3));
        assert_eq!(counts.len(), 1);
    }

    #[test]
    fn apostrophes_inside_words_are_kept() {
        let counts = word_count("It's yours. It's mine.");
        assert_eq!(counts.get("it's"), Some(&2));
        assert_eq!(counts.get("yours"), Some(&1));
    }

    #[test]
    fn punctuation_and_symbols_split_words() {
        let counts = word_count("car: carpet as java: JavaScript!!&@$%^&");
        assert_eq!(counts.get("car"), Some(&1));
        assert_eq!(counts.get("javascript"), Some(&1));
        assert_eq!(counts.len(), 5);
    }

    #[test]
    fn edge_apostrophes_are_stripped() {
        let counts = word_count("'shmi 'shmi shmoo'");
        assert_eq!(counts.get("shmi"), Some(&2));
        assert_eq!(counts.get("shmoo"), Some(&1));
    }
}`,
    explanation: [
      "زنجیره‌ی پردازش سه مرحله دارد: شکستن جمله روی جداکننده‌ها، پاک‌سازی لبه‌های هر قطعه و کوچک‌سازی، و بالاخره ثبت در HashMap با الگوی entry. بستاری که به split داده می‌شود جداکننده را تعریف می‌کند؛ این انعطاف‌پذیری به شما اجازه می‌دهد بدون regex قاعده‌ی دلخواه خودتان را پیاده کنید.",
      "متد entry یک‌جا جستجو و درج را انجام می‌دهد و or_insert(0) اگر کلید تازه باشد صفر می‌گذارد؛ سپس عملگر += مقدار را زیاد می‌کند. دقت کنید عبارت با ستاره شروع می‌شود چون نتیجه‌ی entry یک مرجع قابل تغییر به مقدار است و برای تغییرش باید dereference کنید.",
      "آپستروف‌های ابتدا و انتها با trim_matches حذف می‌شوند ولی آپستروف میانی دست‌نخورده می‌ماند؛ به همین دلیل کلمه‌ای مثل cant با آپستروف سالم می‌ماند. حالت قطعه‌ی خالی بعد از trim هم با continue رد می‌شود تا کلیدهای بی‌معنا ساخته نشوند.",
    ],
  },
];
