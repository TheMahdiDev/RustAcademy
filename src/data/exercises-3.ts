import type { Exercise } from "@/data/types";

/**
 * تمرین‌های سخت به سبک مسیر Rust در Exercism.
 * هر تمرین شامل صورت کامل مسئله، مثال‌های تأییدشده، راهنمای مرحله‌ای،
 * راه‌حل کامل قابل کامپایل، تست‌های واقعی و توضیح مفاهیم است.
 */
export const exercisesHard: Exercise[] = [
  {
    slug: "poker",
    title: "ارزیابی دست‌های پوکر",
    en: "Poker Hands",
    difficulty: "hard",
    concepts: ["enums", "sorting", "impl"],
    statement: [
      "در پوکر هر دست پنج کارت دارد و هر کارت با دو نویسه نوشته می‌شود: ارزش و خال. ارزش‌ها از ۲ تا ۹ با خودِ عدد نوشته می‌شوند، ده با T، سرباز با J، بی‌بی با Q، شاه با K و آس با A. خال‌ها هم چهار حرف لاتین دارند: پیک با S، دل با H، خشت با D و گشتن با C. بنابراین رشته‌ی «4S 5S 7H 8D JC» یعنی چهار پیک، پنج پیک، هفت دل، هشت خشت و سرباز گشتن.",
      "رده‌بندی دست‌ها از قوی‌ترین به ضعیف‌ترین چنین است: استریت فلاش (پنج کارت متوالی و هم‌خال)، چهار تا هم‌ارزش، فول‌هاوس (یک سه‌تایی و یک جفت)، فلاش (پنج کارت هم‌خال بدون نیاز به توالی)، استریت (پنج کارت متوالی)، سه‌تایی، دو جفت، جفت و در نهایت کارت عالی. حالت استثنایی A-2-3-4-5 هم استریت به‌شمار می‌آید که در آن آس نقش ۱ را بازی می‌کند و بزرگ‌ترین کارت دست ۵ است.",
      "برای مقایسه‌ی دو دستِ هم‌رده از تای‌بریک استفاده می‌شود: اول ارزش گروه‌های چندتایی از پرارزش‌ترین مقایسه می‌شود و بعد کارت‌های تکی (کیکر) به‌ترتیب نزولی. مثلاً سه‌تاییِ ۷ با کیکرهای ۸ و ۵، سه‌تاییِ ۷ با کیکرهای ۹ و ۴ را می‌برد. اگر همه‌چیز مساوی بود، برد مشترک است و هر دو دست برنده اعلام می‌شوند.",
      "تابع winning_hands را بنویسید که برشی از رشته‌ها می‌گیرد (هر رشته یک دست پنج‌کارت) و فهرست دست‌های برنده را به همان ترتیب ورودی برمی‌گرداند. ورودی‌ها را با Result تجزیه کنید تا کارت نامعتبر یا تعداد مخالف پنج کارت خطا بدهد؛ در تست‌ها همه‌ی ورودی‌ها معتبرند.",
    ],
    example: [
      {
        input: `winning_hands(&["4S 5S 7H 8D JC", "7S 5H 7D 8S 7C"])`,
        output: `["7S 5H 7D 8S 7C"]`,
        note: "دست دوم سه‌تایی دارد و بر کارت عالی می‌چربد.",
      },
      {
        input: `winning_hands(&["4S 5S 7H 8D JC", "4D 5D 7S 8C JD"])`,
        output: `["4S 5S 7H 8D JC", "4D 5D 7S 8C JD"]`,
        note: "هر دو دست رده‌ی کارت عالی و کیکرهای یکسان J و 8 و 7 و 5 و 4 دارند؛ تساوی کامل یعنی برد مشترک.",
      },
      {
        input: `winning_hands(&["2H 5H 7H 9H JH", "2S 3D 4H 5C 6S"])`,
        output: `["2H 5H 7H 9H JH"]`,
        note: "فلاش (رده ۵) بر استریت (رده ۴) می‌چربد.",
      },
    ],
    hints: [
      "اول هر رشته را با split_whitespace به کارت‌ها تجزیه کنید و ارزش‌ها را به اعداد ۲ تا ۱۴ نگاشت کنید؛ آس باید ۱۴ شود.",
      "شمارش تکرار ارزش‌ها با BTreeMap به‌راحتی گروه‌ها را از کیکرها جدا می‌کند و چون کلیدها مرتب‌اند، کیکرها هم به‌ترتیب در دسترس‌اند.",
      "یک enum برای رده‌ی دست و یک struct با فیلدهای category و tiebreakers تعریف کنید و برای هر دو Ord مشتق کنید؛ آن‌گاه مقایسه‌ی دو دست فقط یک max ساده است.",
      "حالت استریت A2345 را جداگانه چک کنید تا آس فقط نقش ۱ بگیرد؛ در این حالت بهترین کارت دست ۵ است نه ۱۴.",
    ],
    solution: `use std::collections::BTreeMap;

/// یک کارت: ارزش ۲ تا ۱۴ (آس = ۱۴) و خال
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
struct Card {
    rank: u8,
    suit: char,
}

/// نگاشت نویسه‌ی ارزش به عدد
fn parse_rank(c: char) -> Option<u8> {
    match c {
        '2'..='9' => c.to_digit(10).map(|d| d as u8),
        'T' => Some(10),
        'J' => Some(11),
        'Q' => Some(12),
        'K' => Some(13),
        'A' => Some(14),
        _ => None,
    }
}

/// تجزیه‌ی یک توکن مثل 7H به کارت
fn parse_card(token: &str) -> Result<Card, String> {
    let mut chars = token.chars();
    let rank = chars
        .next()
        .and_then(parse_rank)
        .ok_or_else(|| format!("invalid rank in {token}"))?;
    let suit = chars
        .next()
        .ok_or_else(|| format!("missing suit in {token}"))?;
    if chars.next().is_some() {
        return Err(format!("token too long: {token}"));
    }
    match suit {
        'S' | 'H' | 'D' | 'C' => Ok(Card { rank, suit }),
        _ => Err(format!("invalid suit in {token}")),
    }
}

/// رده‌ی دست پوکر؛ ترتیب تعریف همان ترتیب قدرت است
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum Category {
    HighCard,
    Pair,
    TwoPairs,
    ThreeOfAKind,
    Straight,
    Flush,
    FullHouse,
    FourOfAKind,
    StraightFlush,
}

/// دست پنج‌کارت: رده به‌همراه تای‌بریک‌ها
/// مشتق Ord یعنی مقایسه اول روی category و بعد روی tiebreakers انجام می‌شود
#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
struct Hand {
    category: Category,
    tiebreakers: [u8; 5],
}

impl Hand {
    fn parse(text: &str) -> Result<Hand, String> {
        let cards: Vec<Card> = text
            .split_whitespace()
            .map(parse_card)
            .collect::<Result<_, _>>()?;
        if cards.len() != 5 {
            return Err(format!("need exactly 5 cards: {text}"));
        }
        Ok(Self::categorize(&cards))
    }

    fn categorize(cards: &[Card]) -> Hand {
        // شمارش تکرار هر ارزش؛ BTreeMap کلیدها را مرتب نگه می‌دارد
        let mut counts: BTreeMap<u8, u8> = BTreeMap::new();
        for card in cards {
            *counts.entry(card.rank).or_insert(0) += 1;
        }

        // گروه‌ها: اول پرتکرارتر و در صورت تساوی پرارزش‌تر
        let mut groups: Vec<(u8, u8)> = counts.iter().map(|(&r, &n)| (n, r)).collect();
        groups.sort_unstable_by(|a, b| b.cmp(a));

        let is_flush = cards.iter().all(|c| c.suit == cards[0].suit);

        // استریت: پنج ارزش متوالی؛ حالت A2345 هم پذیرفته است
        let distinct: Vec<u8> = counts.keys().copied().collect();
        let wheel = distinct == vec![2, 3, 4, 5, 14];
        let straight_high = if wheel {
            Some(5)
        } else if distinct.len() == 5 && distinct.windows(2).all(|w| w[1] == w[0] + 1) {
            Some(distinct[4])
        } else {
            None
        };
        let is_straight = straight_high.is_some();

        let (category, high) = if is_straight && is_flush {
            (Category::StraightFlush, straight_high.unwrap())
        } else if groups[0].0 == 4 {
            (Category::FourOfAKind, groups[0].1)
        } else if groups[0].0 == 3 && groups[1].0 == 2 {
            (Category::FullHouse, groups[0].1)
        } else if is_flush {
            (Category::Flush, distinct[4])
        } else if is_straight {
            (Category::Straight, straight_high.unwrap())
        } else if groups[0].0 == 3 {
            (Category::ThreeOfAKind, groups[0].1)
        } else if groups[0].0 == 2 && groups[1].0 == 2 {
            (Category::TwoPairs, groups[0].1)
        } else if groups[0].0 == 2 {
            (Category::Pair, groups[0].1)
        } else {
            (Category::HighCard, distinct[4])
        };

        // تای‌بریک‌ها: ارزش گروه‌های چندتایی و بعد کیکرها، همگی نزولی
        let mut tie: Vec<u8> = Vec::new();
        if matches!(category, Category::Straight | Category::StraightFlush) {
            tie.push(high);
        } else {
            for &(_, rank) in groups.iter().filter(|&&(n, _)| n > 1) {
                tie.push(rank);
            }
            let mut kickers: Vec<u8> = counts
                .keys()
                .copied()
                .filter(|&r| counts[&r] == 1)
                .collect();
            kickers.sort_unstable();
            kickers.reverse();
            tie.extend(kickers);
        }
        tie.resize(5, 0);

        let mut tiebreakers = [0u8; 5];
        tiebreakers.copy_from_slice(&tie);
        Hand { category, tiebreakers }
    }
}

/// دست‌های برنده را برمی‌گرداند؛ در تساوی کامل چند دست با هم می‌برند
pub fn winning_hands<'a>(hands: &[&'a str]) -> Vec<&'a str> {
    if hands.is_empty() {
        return Vec::new();
    }
    let parsed: Vec<Hand> = hands
        .iter()
        .map(|h| Hand::parse(h).expect("invalid hand"))
        .collect();
    let best = parsed.iter().max().unwrap();
    hands
        .iter()
        .zip(&parsed)
        .filter(|(_, hand)| *hand == *best)
        .map(|(text, _)| *text)
        .collect()
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::winning_hands;

    #[test]
    fn three_of_a_kind_beats_high_card() {
        let winner = winning_hands(&["4S 5S 7H 8D JC", "7S 5H 7D 8S 7C"]);
        assert_eq!(winner, vec!["7S 5H 7D 8S 7C"]);
    }

    #[test]
    fn flush_beats_straight() {
        let winner = winning_hands(&["2H 5H 7H 9H JH", "2S 3D 4H 5C 6S"]);
        assert_eq!(winner, vec!["2H 5H 7H 9H JH"]);
    }

    #[test]
    fn full_house_beats_flush() {
        let winner = winning_hands(&["3S 3H 3D 8C 8S", "2H 5H 7H 9H JH"]);
        assert_eq!(winner, vec!["3S 3H 3D 8C 8S"]);
    }

    #[test]
    fn tie_splits_the_pot() {
        let winners = winning_hands(&["4S 5S 7H 8D JC", "4D 5D 7S 8C JD"]);
        assert_eq!(winners, vec!["4S 5S 7H 8D JC", "4D 5D 7S 8C JD"]);
    }

    #[test]
    fn higher_straight_wins_and_ace_plays_low() {
        // دست اول استریت A2345 است با بهترین کارت ۵؛ دست دوم استریت تا ۹
        let winner = winning_hands(&["4S 3S 2S 5D AH", "5S 6D 7H 8C 9S"]);
        assert_eq!(winner, vec!["5S 6D 7H 8C 9S"]);
    }
}`,
    explanation: [
      "کل راه‌حل به سه لایه تقسیم می‌شود: تجزیه‌ی رشته به کارت، محاسبه‌ی رده و تای‌بریک، و مقایسه. شمارش تکرار ارزش‌ها در BTreeMap انجام می‌شود؛ چون کلیدها مرتب‌اند، هم گروه‌بندی و هم استخراج کیکرهای نزولی بی‌دردسر است. تای‌بریک‌ها همیشه به طول ۵ با صفر پر می‌شوند تا مقایسه‌ی بردارها در همه‌ی رده‌ها هم‌طول و بی‌ابهام باشد.",
      "نکته‌ی راستی این راه‌حل استفاده از مشتق‌شدنی‌هاست: چون enum ی Category به ترتیب قدرت تعریف شده و Ord برای آن مشتق می‌شود، و struct ی Hand هم Ord مشتق کرده، مقایسه‌ی دو دست فقط صدا زدن max است و هیچ منطق مقایسه‌ی دستی لازم ندارد. مرتب‌سازی گروه‌ها هم با مقایسه‌ی تاپل معکوس (n, rank) به‌صورت نزولی انجام می‌شود تا پرتکرارترین و پرارزش‌ترین گروه اول بیاید.",
      "حالت‌های مرزی مهم: استریت A2345 باید جداگانه شناسایی شود چون آس به‌صورت ۱۴ ذخیره شده اما اینجا نقش ۱ را دارد؛ تساوی کامل دو دست باید هر دو را برنده اعلام کند؛ و ورودی خراب از طریق Result گزارش می‌شود. دقت کنید که این راه‌حل کارت تکراری را بررسی نمی‌کند؛ افزودن این اعتبارسنجی تمرین خوبی برای ادامه است.",
    ],
  },
  {
    slug: "diffie-hellman",
    title: "تبادل کلید دیفی-هلمن",
    en: "Diffie-Hellman",
    difficulty: "hard",
    concepts: ["math", "modular"],
    statement: [
      "دیفی-هلمن قدیمی‌ترین پروتکل تبادل کلید عمومی است: دو طرف روی دو عدد عمومی توافق می‌کنند — عدد اول p و مولد g. هر طرف یک کلید خصوصی تصادفی برمی‌دارد (a برای طرف اول و b برای طرف دوم) که باید در بازه‌ی ۲ تا p-2 باشد، و کلید عمومی خودش را منتشر می‌کند: A برابر g به توان a به پیمانه‌ی p و B برابر g به توان b به پیمانه‌ی p.",
      "حالا جادوی ریاضیات: طرف اول با کلید خصوصی خودش و کلید عمومی طرف مقابل رمز مشترک را حساب می‌کند: s برابر B به توان a به پیمانه‌ی p. طرف دوم هم s را با A به توان b به پیمانه‌ی p می‌گیرد. هر دو دقیقاً به همان عدد می‌رسند، چون هر دو برابر g به توان a×b به پیمانه‌ی p هستند. استراق‌سمع‌کننده فقط p و g و A و B را می‌بیند و برای رسیدن به s باید مسئله‌ی لگاریتم گسسته را حل کند که برای اعداد بزرگ عملاً نشدنی است.",
      "چالش پیاده‌سازی این است که محاسبه‌ی مستقیم g به توان a سرریز می‌کند؛ حتی برای اعداد متوسط مثل g=5 و a=40 حاصل حدود ۹ در ۱۰ به توان ۲۷ می‌شود که از ظرفیت u64 خیلی بزرگ‌تر است. راه‌حل، توان‌رسانی پیمانه‌ای با روش مربع‌سازی متوالی است: در هر گام پایه را مربع می‌کنیم و بلافاصله به پیمانه‌ی p کاهش می‌دهیم تا عددها همیشه کوچک بمانند.",
      "چهار تابع بنویسید: pow_mod که پایه و توان و پیمانه می‌گیرد و (پایه به توان توان) به پیمانه‌ی پیمانه را با مربع‌سازی متوالی حساب می‌کند؛ private_key که عددی تصادفی در بازه‌ی ۲ تا p-2 می‌دهد؛ public_key که g به توان a به پیمانه‌ی p را می‌دهد؛ و secret که (کلید عمومی طرف مقابل به توان کلید خصوصی خودم) به پیمانه‌ی p را برمی‌گرداند.",
    ],
    example: [
      {
        input: `public_key(23, 5, 6)`,
        output: `8`,
        note: "۵ به توان ۶ برابر ۱۵۶۲۵ است و ۱۵۶۲۵ به پیمانه‌ی ۲۳ برابر ۸.",
      },
      {
        input: `secret(23, 6, 19)`,
        output: `2`,
        note: "طرف دیگر با secret(23, 15, 8) هم دقیقاً ۲ می‌گیرد؛ رمز مشترک از هر دو سو یکی است.",
      },
      {
        input: `pow_mod(2, 10, 1000)`,
        output: `24`,
        note: "۲ به توان ۱۰ برابر ۱۰۲۴ است و ۱۰۲۴ به پیمانه‌ی ۱۰۰۰ برابر ۲۴.",
      },
    ],
    hints: [
      "محاسبه‌ی مستقیم توان سرریز می‌کند؛ پس باید در هر گام به پیمانه‌ی p کاهش دهید، نه فقط در انتها.",
      "مربع‌سازی متوالی بیت‌های توان را از کم‌ارزش‌ترین مرور می‌کند: هر بیت ۱ یعنی نتیجه در پایه‌ی جاری ضرب می‌شود و بعد پایه خودش مربع می‌شود.",
      "برای اینکه ضربِ دو عدد به پیمانه‌ی p هرگز سرریز نکند، میان‌نتایج را در u128 حساب کنید و بعد به u64 برگردانید.",
      "بازه‌ی کلید خصوصی ۲ تا p-2 است؛ برای این تمرین یک بذر ساده از نانوثانیه‌ی ساعت سیستم کافی است، هرچند کد واقعی از crate ی rand استفاده می‌کند.",
    ],
    solution: `use std::time::{SystemTime, UNIX_EPOCH};

/// توان‌رسانی پیمانه‌ای: (base^exp) mod modulus با مربع‌سازی متوالی
/// پیچیدگی برابر log(exp) است و هیچ سرریزی رخ نمی‌دهد
pub fn pow_mod(mut base: u64, mut exp: u64, modulus: u64) -> u64 {
    assert!(modulus > 1, "modulus must be greater than 1");
    let mut result: u64 = 1;
    base %= modulus;
    while exp > 0 {
        // بیت جاری توان ۱ است: نتیجه در پایه‌ی جاری ضرب می‌شود
        if exp % 2 == 1 {
            // ضرب در u128 تا حاصل قبل از کاهش پیمانه‌ای جا شود
            result = ((result as u128 * base as u128) % modulus as u128) as u64;
        }
        // پایه برای بیت بعدی مربع می‌شود
        base = ((base as u128 * base as u128) % modulus as u128) as u64;
        exp /= 2;
    }
    result
}

/// کلید خصوصی: عددی تصادفی در بازه‌ی ۲ تا p-2
/// اینجا از نانوثانیه‌ی ساعت سیستم به‌عنوان بذر استفاده می‌کنیم؛
/// در کد تولیدی بهتر است از crate ی rand استفاده شود.
pub fn private_key(p: u64) -> u64 {
    assert!(p > 3, "p must be a prime greater than 3");
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .expect("system clock before unix epoch")
        .subsec_nanos() as u64;
    2 + nanos % (p - 3)
}

/// کلید عمومی: A = g^a mod p
pub fn public_key(p: u64, g: u64, a: u64) -> u64 {
    pow_mod(g, a, p)
}

/// رمز مشترک از دید یک طرف: s = کلید عمومی طرف مقابل به توان کلید خصوصی من
pub fn secret(p: u64, private: u64, other_public: u64) -> u64 {
    pow_mod(other_public, private, p)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{pow_mod, private_key, public_key, secret};

    const P: u64 = 23;
    const G: u64 = 5;

    #[test]
    fn pow_mod_basics() {
        assert_eq!(pow_mod(2, 10, 1000), 24); // 1024 mod 1000
        assert_eq!(pow_mod(7, 0, 13), 1); // هر عددی به توان صفر = ۱
        assert_eq!(pow_mod(7, 3, 5), 3); // 343 mod 5
    }

    #[test]
    fn public_key_of_a_is_8() {
        assert_eq!(public_key(P, G, 6), 8);
    }

    #[test]
    fn public_key_of_b_is_19() {
        assert_eq!(public_key(P, G, 15), 19);
    }

    #[test]
    fn both_sides_agree_on_the_shared_secret() {
        let a = 6;
        let b = 15;
        let key_a = public_key(P, G, a); // ۸
        let key_b = public_key(P, G, b); // ۱۹
        assert_eq!(secret(P, a, key_b), 2);
        assert_eq!(secret(P, b, key_a), 2);
    }

    #[test]
    fn private_key_is_in_valid_range() {
        let key = private_key(P);
        assert!((2..=P - 2).contains(&key));
    }
}`,
    explanation: [
      "هسته‌ی تمرین تابع pow_mod است. مربع‌سازی متوالی توان را دودویی می‌بیند: هر بیت ۱ یعنی نتیجه‌ی جاری در پایه ضرب می‌شود و در هر گام پایه مربع می‌شود. چون بعد از هر ضرب به پیمانه‌ی p کاهش می‌دهیم، عددها هرگز از p بزرگ نمی‌شوند و پیچیدگی از O(a) به O(log a) می‌رسد. تنها خطر باقی‌مانده سرریز حاصل‌ضرب پیش از گرفتن پیمانه است که با محاسبه‌ی واسطه در u128 کاملاً حل می‌شود.",
      "از نظر مفاهیم راست، این تمرین کار با انواع عددی با عرض مختلف (u64 و u128)، عملگر پیمانه، assert و چرخه‌ی while را تمرین می‌کند. تبدیل صریح as بین انواع صحیح اینجا امن است چون مقادیر همیشه در بازه‌اند؛ در کد حساس‌تر می‌توانید از try_into یا arithmetic با بررسی سرریز استفاده کنید.",
      "حالت‌های مرزی: توان صفر باید ۱ برگرداند (چرخه اصلاً اجرا نمی‌شود) و پیمانه باید از ۱ بزرگ‌تر باشد وگرنه جواب بی‌معنا یا چرخه‌ی بی‌پایان می‌شود. تابع private_key تصادفی‌سازی ساده دارد و فقط برای تمرین کافی است؛ نکته‌ی ظریف این است که nanos % (p - 3) عددی در بازه‌ی ۰ تا p-4 می‌دهد که با افزودن ۲ دقیقاً بازه‌ی مجاز ۲ تا p-2 را می‌سازد.",
    ],
  },
  {
    slug: "variable-length-quantity",
    title: "رمزگذاری اعداد با طول متغیر",
    en: "Variable Length Quantity",
    difficulty: "hard",
    concepts: ["bitwise", "result"],
    statement: [
      "رمزگذاری طول متغیر (VLQ) راهی است برای ذخیره‌ی عددهای صحیح در تعداد متغیری از بایت‌ها. هر بایت ۸ بیت دارد: هفت بیت پایین، بخشی از داده‌ی عدد است و بیت پرارزش (MSB) نقش پرچم ادامه دارد. اگر این بیت ۱ باشد یعنی این عدد در بایت بعدی ادامه دارد و اگر ۰ باشد یعنی این بایت، بایت آخر عدد است. به این ترتیب اعداد کوچک‌تر از ۱۲۸ در یک بایت جا می‌شوند و عددهای بزرگ‌تر بسته به اندازه ۲ تا ۵ بایت می‌برند.",
      "ترتیب بایت‌ها از گروه پرارزش به کم‌ارزش است. مثلاً عدد ۱۲۸ به دودویی «۱ سپس هفت صفر» است: گروه پرارزش آن 0000001 و گروه کم‌ارزش 0000000 است؛ پس به دو بایت 0x81 (بیت ادامه روشن به‌همراه گروه پرارزش) و 0x00 (پایان عدد) رمزگذاری می‌شود. در مقابل عدد ۱۲۷ با همه‌ی هفت بیتِ پایینِ بایت اول پر می‌شود و بایت اول همان 0x7F می‌ماند.",
      "دو تابع بنویسید: encode که برشی از u32 می‌گیرد و جریان بایت‌های VLQ آن را برمی‌گرداند (عددها پشت هم کدگذاری می‌شوند)، و decode که برشی از بایت‌ها را می‌گیرد و Result ای از فهرست اعداد می‌دهد. اگر جریان وسط یک عدد قطع شده باشد — یعنی بایت آخر هنوز بیت ادامه‌ی روشن داشته باشد — decode باید خطا برگرداند، چون آن عدد نیمه‌کاره بی‌معناست.",
      "بیت ادامه دقیقاً همان چیزی است که رمزگشا با آن مرز میان عددهای پشت‌سرهم را پیدا می‌کند؛ بدون آن نمی‌شد فهمید بایت 0x7F پایان یک عدد است یا وسط عدد دیگری.",
    ],
    example: [
      {
        input: `encode(&[0])`,
        output: `[0]`,
        note: "اعداد کوچک‌تر از ۱۲۸ در همان بایت اول جا می‌شوند.",
      },
      {
        input: `encode(&[128])`,
        output: `[129, 0]`,
        note: "بایت اول 0x81 یعنی گروه پرارزش 0000001 با پرچم ادامه و بایت دوم 0x00 پایان عدد است.",
      },
      {
        input: `decode(&[255, 255, 127])`,
        output: `Ok(vec![2097151])`,
        note: "سه بایت با گروه‌های هفت‌بیتی 1111111 و 1111111 و 1111111 عدد 0x1FFFFF را می‌سازند.",
      },
    ],
    hints: [
      "با ماسک 0x7F هفت بیت کم‌ارزش را جدا کنید و با شیفت ۷تایی به راست سراغ گروه بعدی بروید؛ تا وقتی باقیمانده صفر نشده گروه تازه‌ای دارید.",
      "گروه‌ها را طبیعتاً از کم‌ارزش به پرارزش می‌سازید؛ ولی بایت‌ها باید برعکس نوشته شوند. پیمایش وارونه روی فهرست گروه‌ها ساده‌ترین راه است.",
      "در رمزگشایی عدد فقط وقتی کامل می‌شود که بیت ادامه خاموش باشد؛ یک پرچم برای «عدد نیمه‌کاره» نگه دارید و در پایان چرخه آن را بررسی کنید.",
      "یادتان باشد عدد صفر هم یک گروه دارد؛ پس encode(&[0]) باید دقیقاً یک بایت 0 بدهد، نه هیچ بایتی.",
    ],
    solution: `/// کدگذاری VLQ: هر بایت هفت بیت از عدد را حمل می‌کند و
/// بیت پرارزش آن (MSB) یعنی «بایت دیگری از همین عدد در راه است».
pub fn encode(numbers: &[u32]) -> Vec<u8> {
    let mut out = Vec::new();
    for &number in numbers {
        // گروه‌های هفت‌بیتی از کم‌ارزش‌ترین بیت به بالا جدا می‌شوند
        let mut groups: Vec<u8> = Vec::new();
        let mut n = number;
        loop {
            groups.push((n & 0x7F) as u8);
            n >>= 7;
            if n == 0 {
                break;
            }
        }
        // بایت‌ها باید از گروه پرارزش شروع شوند؛ پس وارونه می‌نویسیم
        for (i, &group) in groups.iter().enumerate().rev() {
            let mut byte = group;
            if i > 0 {
                // همه‌ی بایت‌ها به‌جز بایت پایانی، بیت ادامه دارند
                byte |= 0x80;
            }
            out.push(byte);
        }
    }
    out
}

/// رمزگشایی جریان VLQ؛ اگر جریان وسط یک عدد قطع شده باشد خطا می‌دهد
pub fn decode(bytes: &[u8]) -> Result<Vec<u32>, &'static str> {
    let mut values = Vec::new();
    let mut current: u32 = 0;
    let mut pending = false; // آیا عددی نیمه‌کاره باز است؟
    for &byte in bytes {
        pending = true;
        // هفت بیت جدید به انتهای عدد در حال ساخت چسبانده می‌شود
        current = (current << 7) | (byte & 0x7F) as u32;
        if byte & 0x80 == 0 {
            // بیت ادامه خاموش است؛ عدد کامل شد
            values.push(current);
            current = 0;
            pending = false;
        }
    }
    if pending {
        Err("incomplete VLQ sequence")
    } else {
        Ok(values)
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{decode, encode};

    #[test]
    fn encodes_small_numbers_as_single_byte() {
        assert_eq!(encode(&[0]), vec![0x00]);
        assert_eq!(encode(&[0x7F]), vec![0x7F]);
    }

    #[test]
    fn encodes_multi_byte_numbers() {
        assert_eq!(encode(&[0x80]), vec![0x81, 0x00]);
        assert_eq!(encode(&[0x20_0000]), vec![0x82, 0x80, 0x80, 0x00]);
    }

    #[test]
    fn encodes_sequences_of_numbers() {
        assert_eq!(encode(&[0x40, 0x80]), vec![0x40, 0x81, 0x00]);
    }

    #[test]
    fn decodes_back() {
        assert_eq!(decode(&[0x81, 0x00]), Ok(vec![0x80]));
        assert_eq!(decode(&[0xFF, 0xFF, 0x7F]), Ok(vec![0x1F_FFFF]));
    }

    #[test]
    fn roundtrip_preserves_values() {
        let values = vec![0, 1, 127, 128, 840_424, u32::MAX];
        assert_eq!(decode(&encode(&values)), Ok(values));
    }

    #[test]
    fn rejects_incomplete_stream() {
        assert_eq!(decode(&[0xFF]), Err("incomplete VLQ sequence"));
        assert_eq!(decode(&[0x81, 0x00, 0xFF]), Err("incomplete VLQ sequence"));
    }
}`,
    explanation: [
      "کدگذاری با جدا کردن گروه‌های هفت‌بیتی از پایین انجام می‌شود: ماسک 0x7F گروه جاری را می‌دهد و شیفت ۷تایی سراغ گروه بعدی می‌رود. چون خروجی باید از گروه پرارزش شروع شود ولی ما گروه‌ها را از پایین ساخته‌ایم، پیمایش وارونه روی فهرست گروه‌ها ترتیب درست را می‌سازد و همه‌ی بایت‌ها به‌جز آخرین، بیت 0x80 می‌گیرند. حالت عدد صفر را چرخه‌ی loop با break پس از اولین گروه به‌درستی پوشش می‌دهد.",
      "رمزگشایی آینه‌ی کدگذاری است: هر بایت هفت بیتش به انتهای عدد جاری چسبانده می‌شود و با خاموش بودن بیت ادامه، عدد بسته و در خروجی گذاشته می‌شود. اگر پس از پایان ورودی هنوز عددی نیمه‌کاره باز باشد، Result خطا برمی‌گردد؛ این همان الگوی راستی است که خرابی داده را صریح و قابل مدیریت می‌کند و caller را وادار به تصمیم می‌سازد.",
      "حالت مرزی جالب، عدد u32::MAX است: پنج بایت می‌برد و گروه پرارزشش فقط 0001111 است؛ پس حاصل شیفت‌های متوالی هرگز از ۳۲ بیت فراتر نمی‌رود و گردش رفت‌وبرگشت کاملاً بدون افت است. اگر ورودی‌های بیش از پنج بایت برای یک عدد ممکن باشد، پیاده‌سازی واقعی باید سرریز را هم خطا اعلام کند که تمرین خوبی برای گسترش این راه‌حل است.",
    ],
  },
  {
    slug: "go-counting",
    title: "قلمرو بازی گو",
    en: "Go Counting",
    difficulty: "hard",
    concepts: ["algorithms", "matrices"],
    statement: [
      "صفحه‌ی بازی گو به‌صورت برشی از رشته‌ها داده می‌شود که هر رشته یک سطر است. خانه‌ی خالی با فاصله، سنگ سیاه با B و سنگ سفید با W نمایش داده می‌شود. مختصات هر خانه شامل شماره‌ی سطر و ستون است که هر دو از صفر شروع می‌شوند.",
      "در گو، قلمرو یعنی ناحیه‌ای از خانه‌های خالی که با هم مجاورت دارند (فقط مجاورت افقی و عمودی؛ قطری نمی‌شود). مالک ناحیه تنها زمانی مشخص است که همه‌ی سنگ‌های هم‌مرز با آن ناحیه یک رنگ باشند: اگر فقط سیاه هم‌مرز بود ناحیه متعلق به سیاه است و اگر فقط سفید، متعلق به سفید. اگر هر دو رنگ به ناحیه می‌رسند، یا اصلاً سنگی هم‌مرز نیست، ناحیه بی‌صاحب است. مثلاً در صفحه‌ی خالی همه‌چیز بی‌صاحب است.",
      "تابع territory_for را بنویسید که صفحه و یک مختصات می‌گیرد و Option ای از (مالک، فهرست خانه‌های ناحیه) برمی‌گرداند. اگر مختصات خارج از صفحه باشد یا روی سنگی قرار داشته باشد، ناحیه‌ای وجود ندارد و None برمی‌گردد. در غیر این صورت کل ناحیه‌ی خالیِ شامل آن خانه به‌همراه مالکش باید برگردد.",
      "همچنین تابع territories را بنویسید که اندازه‌ی کل قلمرو سیاه، سفید و بی‌صاحب را یک‌جا به‌صورت تاپلی سه‌تایی می‌دهد. مواظب باشید ناحیه‌ها دوبار شمرده نشوند؛ خانه‌هایی که در یک ناحیه‌اند باید فقط یک‌بار دیده شوند.",
    ],
    example: [
      {
        input: `territory_for(&["BW  ", " W  "], Coord { row: 0, col: 2 })`,
        output: `Some((Owner::White, [(0,2), (0,3), (1,2), (1,3)]))`,
        note: "چهار خانه‌ی خالی به هم چسبیده‌اند و تنها سنگ‌های هم‌مرزشان سفیدند.",
      },
      {
        input: `territory_for(&["BW  ", " W  "], Coord { row: 1, col: 0 })`,
        output: `Some((Owner::None, [(1,0)]))`,
        note: "این خانه از بالا به سنگ سیاه و از راست به سنگ سفید می‌رسد؛ پس بی‌صاحب است.",
      },
      {
        input: `territories(&["BW  ", " W  "])`,
        output: `(0, 4, 1)`,
        note: "سیاه هیچ قلمرویی ندارد، سفید چهار خانه و یک خانه هم بی‌صاحب است.",
      },
    ],
    hints: [
      "برای پیدا کردن ناحیه از BFS یا DFS شروع کنید؛ فقط خانه‌های خالی را دنبال کنید و هر خانه را یک‌بار به مجموعه‌ی دیده‌شده‌ها اضافه کنید.",
      "مالکیت را بعد از کامل شدن ناحیه بسنجید: دور تا دور ناحیه را بگردید و ببینید چه رنگ‌هایی به آن می‌رسند.",
      "قبل از هر دسترسی به خانه‌ها مرزها را چک کنید؛ یک helper امن مثل cell که برای مختصات نامعتبر None می‌دهد جلوی panics را می‌گیرد.",
      "برای شمارش کل قلمروها، خانه‌های دیده‌شده را در یک BTreeSet نگه دارید تا هر ناحیه فقط یک‌بار پردازش شود.",
    ],
    solution: `use std::collections::{BTreeSet, VecDeque};

/// مالک یک ناحیه‌ی خالی؛ None اینجا یعنی بی‌صاحب، نه نبودن مقدار
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Owner {
    Black,
    White,
    None,
}

/// مختصات یک خانه؛ سطر و ستون از صفر شروع می‌شوند
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Coord {
    pub row: usize,
    pub col: usize,
}

/// چهار جهت مجاورت: بالا، پایین، چپ، راست (قطری شمرده نمی‌شود)
const NEIGHBORS: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];

/// خواندن امن یک خانه؛ خارج از مرزها None می‌دهد
fn cell(board: &[&str], row: usize, col: usize) -> Option<u8> {
    board
        .get(row)
        .and_then(|line| line.as_bytes().get(col))
        .copied()
}

/// پیمایش موجی ناحیه‌ی خالیِ شامل start و برگرداندن همه‌ی خانه‌هایش
fn flood_fill(board: &[&str], start: Coord) -> BTreeSet<Coord> {
    let mut region = BTreeSet::new();
    let mut queue = VecDeque::new();
    region.insert(start);
    queue.push_back(start);
    while let Some(c) = queue.pop_front() {
        for (dr, dc) in NEIGHBORS {
            // شیفت با عدد علامت‌دار تا از مرز صفر عبور نکنیم
            let nr = c.row as i32 + dr;
            let nc = c.col as i32 + dc;
            if nr < 0 || nc < 0 {
                continue;
            }
            let neighbor = Coord {
                row: nr as usize,
                col: nc as usize,
            };
            if cell(board, neighbor.row, neighbor.col) == Some(b' ')
                && region.insert(neighbor)
            {
                queue.push_back(neighbor);
            }
        }
    }
    region
}

/// مالکیت و خانه‌های ناحیه‌ی خالی شامل coord؛
/// اگر coord خارج از صفحه یا روی سنگ باشد None برمی‌گردد
pub fn territory_for(board: &[&str], coord: Coord) -> Option<(Owner, Vec<Coord>)> {
    // خانه‌ی شروع باید خالی و داخل صفحه باشد
    if cell(board, coord.row, coord.col) != Some(b' ') {
        return None;
    }

    let region = flood_fill(board, coord);

    // کدام رنگ‌ها هم‌مرز ناحیه هستند؟
    let mut sees_black = false;
    let mut sees_white = false;
    for c in &region {
        for (dr, dc) in NEIGHBORS {
            let nr = c.row as i32 + dr;
            let nc = c.col as i32 + dc;
            if nr < 0 || nc < 0 {
                continue;
            }
            match cell(board, nr as usize, nc as usize) {
                Some(b'B') => sees_black = true,
                Some(b'W') => sees_white = true,
                _ => {}
            }
        }
    }

    let owner = match (sees_black, sees_white) {
        (true, false) => Owner::Black,
        (false, true) => Owner::White,
        _ => Owner::None,
    };
    Some((owner, region.into_iter().collect()))
}

/// اندازه‌ی قلمرو سیاه، سفید و بی‌صاحب را یک‌جا می‌دهد
pub fn territories(board: &[&str]) -> (usize, usize, usize) {
    let mut counted: BTreeSet<Coord> = BTreeSet::new();
    let (mut black, mut white, mut neutral) = (0, 0, 0);
    for row in 0..board.len() {
        for col in 0..board[row].len() {
            let coord = Coord { row, col };
            if cell(board, row, col) == Some(b' ') && !counted.contains(&coord) {
                if let Some((owner, region)) = territory_for(board, coord) {
                    counted.extend(region.iter().copied());
                    match owner {
                        Owner::Black => black += region.len(),
                        Owner::White => white += region.len(),
                        Owner::None => neutral += region.len(),
                    }
                }
            }
        }
    }
    (black, white, neutral)
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{territories, territory_for, Coord, Owner};

    // صفحه‌ی آزمایشی دو در چهار
    const BOARD: [&str; 2] = ["BW  ", " W  "];

    #[test]
    fn corner_region_belongs_to_white() {
        let (owner, cells) = territory_for(&BOARD, Coord { row: 0, col: 2 }).unwrap();
        assert_eq!(owner, Owner::White);
        assert_eq!(cells.len(), 4);
        assert!(cells.contains(&Coord { row: 0, col: 2 }));
        assert!(cells.contains(&Coord { row: 1, col: 3 }));
    }

    #[test]
    fn neutral_territory_borders_both_colors() {
        let (owner, cells) = territory_for(&BOARD, Coord { row: 1, col: 0 }).unwrap();
        assert_eq!(owner, Owner::None);
        assert_eq!(cells, vec![Coord { row: 1, col: 0 }]);
    }

    #[test]
    fn occupied_cell_has_no_territory() {
        assert!(territory_for(&BOARD, Coord { row: 0, col: 0 }).is_none());
        assert!(territory_for(&BOARD, Coord { row: 0, col: 1 }).is_none());
    }

    #[test]
    fn out_of_bounds_returns_none() {
        assert!(territory_for(&BOARD, Coord { row: 2, col: 0 }).is_none());
        assert!(territory_for(&BOARD, Coord { row: 0, col: 4 }).is_none());
    }

    #[test]
    fn territory_counts_per_owner() {
        assert_eq!(territories(&BOARD), (0, 4, 1));
    }
}`,
    explanation: [
      "هسته‌ی راه‌حل یک پیمایش موجی (BFS) است که از خانه‌ی شروع، همه‌ی خانه‌های خالیِ متصل را جمع می‌کند. استفاده از BTreeSet دو مزیت دارد: جلوگیری از بازدید تکراری خانه‌ها و خروجی مرتب و تکرارپذیر. برای مالکیت، بعد از کامل شدن ناحیه، همسایه‌های همه‌ی خانه‌هایش بررسی می‌شوند تا معلوم شود کدام رنگ‌ها به ناحیه می‌رسند.",
      "از نظر مفاهیم راست، این تمرین کار با enum (تعریف Owner و مقایسه‌ی آن)، helper امن با Option و ترکیب iterator ها (get و and_then و copied) را نشان می‌دهد. خواندن امن خانه‌ها با تابع cell الگوی مهمی است: به‌جای ایندکس مستقیم که می‌تواند panic بدهد، همه‌ی مسیرها از Option عبور می‌کنند.",
      "حالت‌های مرزی: مختصات روی سنگ یا خارج از صفحه باید None بدهد نه panic؛ ناحیه‌ای که هیچ سنگی دور آن نیست (مثل صفحه‌ی خالی) بی‌صاحب است؛ و در شمارش کل قلمروها، مجموعه‌ی counted مانع می‌شود یک ناحیه از دو خانه‌ی مختلف دوبار شمرده شود. جداسازی شیفت مختصات با i32 هم از خطای رایج زیرریز در مختصات صفر جلوگیری می‌کند.",
    ],
  },
  {
    slug: "zipper",
    title: "زیپر درخت دودویی",
    en: "Zipper",
    difficulty: "hard",
    concepts: ["trees", "option"],
    statement: [
      "زیپر ساختار داده‌ای است که یک درخت را به‌همراه یک «مکان‌نما» روی یکی از گره‌هایش نشان می‌دهد. ایده‌ی کلیدی این است که برای حرکت روی درخت لازم نیست کل ساختار را دوباره بسازید: وقتی به سمت پایین می‌روید، گره‌ی والد و زیردرختی که رها می‌کنید در یک «خزانه» (مسیر برگشت) ذخیره می‌شوند تا بعداً بتوانید مسیر را بازسازی کنید.",
      "درخت دودویی ما یا برگ خالی است یا گره‌ای با یک مقدار و دو زیردرخت چپ و راست. حرکت به چپ یعنی تمرکز روی فرزند چپ؛ در این حالت مقدار والد و زیردرخت راست به خزانه اضافه می‌شود. حرکت به راست مشابه است. حرکت به بالا آخرین عنصر خزانه را برمی‌دارد و گره‌ی والد را از مقدار ذخیره‌شده، زیردرخت خواهر و تمرکز جاری دوباره می‌سازد.",
      "هر حرکت باید Option برگرداند: رفتن به چپ یا راست وقتی فرزندِ مربوطه برگ خالی است ناممکن است و رفتن به بالا در ریشه هم بی‌معناست. تابع value روی برگ None می‌دهد و روی گره‌ها مقدار را می‌دهد. تابع set_value مقدار گره‌ی تحت تمرکز را عوض می‌کند و تابع to_tree با بازگرداندن کل خزانه به عقب، درخت کامل و به‌روز را می‌سازد.",
      "همه‌ی عملیات مالکیت زیپر را مصرف می‌کنند و زیپر تازه‌ای برمی‌گردانند؛ این سبک ساختن ساختارهای غیرقابل‌تغییر با حرکت روی آن‌هاست و دقیقاً همان‌جایی است که ownership در راست می‌درشد.",
    ],
    example: [
      {
        input: `Zipper::from_tree(tree).left().unwrap().value()`,
        output: `Some(&2)`,
        note: "درخت نمونه ریشه‌ی ۱ دارد، فرزند چپ ۲ (با فرزندان ۳ و ۴) و فرزند راست ۵.",
      },
      {
        input: `Zipper::from_tree(tree).right().unwrap().value()`,
        output: `Some(&5)`,
      },
      {
        input: `Zipper::from_tree(tree).right().unwrap().set_value(10).to_tree()`,
        output: `همان درخت با مقدار ۱۰ در گره‌ی راست`,
        note: "تغییر فقط روی گره‌ی تحت تمرکز اعمال می‌شود و بقیه‌ی درخت دست‌نخورده می‌ماند.",
      },
    ],
    hints: [
      "خزانه را به‌صورت Vec از enum ی Crumb نگه دارید؛ پایین رفتن با push و بالا رفتن با pop انجام می‌شود.",
      "هر Crumb باید مقدار والد و زیردرخت خواهر را نگه دارد تا up بتواند گره‌ی والد را دقیقاً بازسازی کند.",
      "همه‌ی حرکت‌ها self را مصرف می‌کنند و Option<Self> برمی‌گردانند؛ با الگوی تجزیه‌ی struct در let، فیلدهای focus و crumbs را باز کنید و درخت تمرکز را با match بررسی کنید.",
      "to_tree فقط کافی‌است Crumb ها را وارونه روی تمرکز جاری فولد کند؛ همان کاری که up می‌کند اما برای همه‌ی مسیر.",
    ],
    solution: `/// درخت دودویی با برگ‌های خالی
#[derive(Debug, PartialEq)]
pub enum Tree<T> {
    Leaf,
    Node {
        value: T,
        left: Box<Tree<T>>,
        right: Box<Tree<T>>,
    },
}

/// سازنده‌ی کمکی برای خواناتر شدن ساخت درخت
pub fn node<T>(value: T, left: Tree<T>, right: Tree<T>) -> Tree<T> {
    Tree::Node {
        value,
        left: Box::new(left),
        right: Box::new(right),
    }
}

/// خزانه‌ی حرکت: هنگام پایین رفتن، مقدار والد و زیردرخت خواهر ذخیره می‌شود
#[derive(Debug)]
enum Crumb<T> {
    /// از والد به سمت چپ رفتیم؛ خواهر، زیردرخت راست است
    FromLeft { parent_value: T, sibling: Tree<T> },
    /// از والد به سمت راست رفتیم؛ خواهر، زیردرخت چپ است
    FromRight { parent_value: T, sibling: Tree<T> },
}

/// مکان‌نما روی درخت: تمرکز روی یک گره به‌همراه مسیر برگشت
#[derive(Debug)]
pub struct Zipper<T> {
    focus: Tree<T>,
    crumbs: Vec<Crumb<T>>,
}

impl<T> Zipper<T> {
    pub fn from_tree(tree: Tree<T>) -> Self {
        Zipper {
            focus: tree,
            crumbs: Vec::new(),
        }
    }

    /// مقدار گره‌ی تحت تمرکز؛ روی برگ None
    pub fn value(&self) -> Option<&T> {
        match &self.focus {
            Tree::Leaf => None,
            Tree::Node { value, .. } => Some(value),
        }
    }

    /// تغییر مقدار گره‌ی تحت تمرکز؛ روی برگ بی‌اثر است
    pub fn set_value(mut self, value: T) -> Self {
        if let Tree::Node { value: v, .. } = &mut self.focus {
            *v = value;
        }
        self
    }

    /// یک قدم به سمت فرزند چپ؛ اگر فرزند چپ نداریم None
    pub fn left(self) -> Option<Self> {
        let Zipper { focus, mut crumbs } = self;
        match focus {
            Tree::Node { value, left, right } => {
                crumbs.push(Crumb::FromLeft {
                    parent_value: value,
                    sibling: *right,
                });
                Some(Zipper {
                    focus: *left,
                    crumbs,
                })
            }
            Tree::Leaf => None,
        }
    }

    /// یک قدم به سمت فرزند راست؛ اگر فرزند راست نداریم None
    pub fn right(self) -> Option<Self> {
        let Zipper { focus, mut crumbs } = self;
        match focus {
            Tree::Node { value, left, right } => {
                crumbs.push(Crumb::FromRight {
                    parent_value: value,
                    sibling: *left,
                });
                Some(Zipper {
                    focus: *right,
                    crumbs,
                })
            }
            Tree::Leaf => None,
        }
    }

    /// یک قدم به بالا با بازسازی گره‌ی والد؛ در ریشه None
    pub fn up(self) -> Option<Self> {
        let Zipper { focus, mut crumbs } = self;
        match crumbs.pop() {
            Some(Crumb::FromLeft { parent_value, sibling }) => Some(Zipper {
                focus: node(parent_value, focus, sibling),
                crumbs,
            }),
            Some(Crumb::FromRight { parent_value, sibling }) => Some(Zipper {
                focus: node(parent_value, sibling, focus),
                crumbs,
            }),
            None => None,
        }
    }

    /// بازسازی کل درخت با برگرداندن همه‌ی خزانه به عقب
    pub fn to_tree(self) -> Tree<T> {
        let Zipper { focus, crumbs } = self;
        crumbs.into_iter().rev().fold(focus, |tree, crumb| match crumb {
            Crumb::FromLeft { parent_value, sibling } => node(parent_value, tree, sibling),
            Crumb::FromRight { parent_value, sibling } => node(parent_value, sibling, tree),
        })
    }
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::{node, Tree, Zipper};
    use super::Tree::Leaf;

    fn sample() -> Tree<i32> {
        //        ۱
        //       / \\
        //      ۲   ۵
        //     / \\
        //    ۳   ۴
        node(
            1,
            node(2, node(3, Leaf, Leaf), node(4, Leaf, Leaf)),
            node(5, Leaf, Leaf),
        )
    }

    #[test]
    fn value_at_focus() {
        let z = Zipper::from_tree(sample());
        assert_eq!(z.value(), Some(&1));
    }

    #[test]
    fn walk_down_and_back_up() {
        let z = Zipper::from_tree(sample()).left().unwrap();
        assert_eq!(z.value(), Some(&2));
        let z = z.left().unwrap();
        assert_eq!(z.value(), Some(&3));
        let z = z.up().unwrap();
        assert_eq!(z.value(), Some(&2));
        let z = z.up().unwrap().right().unwrap();
        assert_eq!(z.value(), Some(&5));
    }

    #[test]
    fn missing_children_return_none() {
        let z = Zipper::from_tree(sample()).right().unwrap(); // گره‌ی ۵
        assert!(z.left().is_none());
        assert!(z.right().is_none());
    }

    #[test]
    fn root_has_no_parent() {
        let z = Zipper::from_tree(sample());
        assert!(z.up().is_none());
    }

    #[test]
    fn set_value_then_rebuild_whole_tree() {
        let tree = Zipper::from_tree(sample())
            .right()
            .unwrap()
            .set_value(10)
            .to_tree();
        assert_eq!(
            tree,
            node(
                1,
                node(2, node(3, Leaf, Leaf), node(4, Leaf, Leaf)),
                node(10, Leaf, Leaf)
            )
        );
    }
}`,
    explanation: [
      "زیپر در واقع دو ساختار در یک است: زیردرختی که تمرکز روی آن است و لیستی از گام‌های طی‌شده تا ریشه. هر Crumb فقط دو چیز را لازم دارد: مقدار والد و زیردرخت خواهر؛ چون تمرکز جاری خودش همان زیردرختی است که از والد جدا شده. با این دو، up یک گره‌ی کامل می‌سازد و to_tree همین کار را برای کل مسیر با یک fold معکوس انجام می‌دهد.",
      "از نظر مفاهیم راست، این تمرین نمایش‌دهنده‌ی الگوی مصرف مالکیت است: هر حرکت self را می‌گیرد و Self تازه می‌دهد، پس هیچ clone و هیچ borrow پیچیده‌ای لازم نیست. تجزیه‌ی struct با الگوی let و match، کار با Box و deref-move روی آن، و برگرداندن Option برای حرکت‌های ناممکن، همه جزء مفاهیم اصلی این تمرین‌اند.",
      "حالت‌های مرزی: حرکت به پایین روی برگ ناممکن است و None می‌دهد؛ up در ریشه None می‌دهد چون خزانه خالی است؛ set_value روی برگ بی‌اثر می‌ماند تا برگ خالی محترم شمرده شود. تست آخر نشان می‌دهد که بعد از یک حرکت به راست و تغییر مقدار، to_tree دقیقاً همان درخت را با آن تغییر می‌سازد و PartialEq مشتق‌شده روی Tree این راستی را ساده می‌کند.",
    ],
  },
  {
    slug: "book-store",
    title: "تخفیف گروهی کتاب‌فروشی",
    en: "Book Store",
    difficulty: "hard",
    concepts: ["dp", "optimization"],
    statement: [
      "کتاب‌فروشی ما مجموعه‌ای پنج‌جلدی را می‌فروشد و هر کتاب ۸۰۰ سنت قیمت دارد. تخفیف فقط برای گروه‌هایی از کتاب‌های «متمایز» داده می‌شود: گروهی از کتاب‌ها که هیچ دو نسخه‌ی تکراری از یک مجلد در آن نباشد. جدول تخفیف چنین است: گروه تک‌نفره بدون تخفیف، گروه دوتایی ۵ درصد، گروه سه‌تایی ۱۰ درصد، گروه چهارتایی ۲۰ درصد و گروه پنج‌تایی ۲۵ درصد.",
      "سبد خرید را می‌توان به گروه‌های دلخواه تقسیم کرد و هدف، کمینه کردن جمع کل است. مثلاً سبد [1, 2, 3] یک گروه سه‌تایی می‌سازد: ۳ ضربدر ۸۰۰ با ۱۰ درصد تخفیف می‌شود ۲۱۶۰ سنت. سبد [1, 1, 3, 3] را در نظر بگیرید: چون هر گروه فقط مجلدهای متمایز دارد، نمی‌شود یک گروه چهارتایی ساخت؛ بهترین تقسیم دو گروه دوتایی است که هرکدام ۲ ضربدر ۸۰۰ با ۵ درصد تخفیف یعنی ۱۵۲۰ سنت می‌شوند و جمع کل ۳۰۴۰ سنت است.",
      "حالت فریبنده هم وجود دارد: سبد [1, 1, 2, 2, 3, 3, 4, 5]. اگر حریصانه بزرگ‌ترین گروه ممکن را بردارید (یک گروه پنج‌تایی به‌اضافه‌ی یک گروه سه‌تایی) قیمت ۵۱۶۰ سنت می‌شود؛ اما تقسیم به دو گروه چهارتایی که هرکدام ۲۵۶۰ سنت‌اند، جمعاً ۵۱۲۰ سنت است و بهتر. پس حریص بودنِ خالص کافی نیست و باید ترکیب‌های مختلف اندازه‌ی گروه‌ها را بررسی کنیم.",
      "تابع lowest_price را بنویسید که برشی از شناسه‌های کتاب (اعداد ۱ تا ۵) می‌گیرد و کمترین قیمت ممکن سبد را به سنت برمی‌گرداند. سبد خالی قیمت صفر دارد.",
    ],
    example: [
      {
        input: `lowest_price(&[1, 2, 3])`,
        output: `2160`,
        note: "یک گروه سه‌تایی: ۳ ضربدر ۸۰۰ با ۱۰ درصد تخفیف.",
      },
      {
        input: `lowest_price(&[1, 1, 1])`,
        output: `2400`,
        note: "هر سه نسخه از یک مجلدند؛ هیچ گروهی بزرگ‌تر از یکی ساخته نمی‌شود، پس تخفیفی در کار نیست.",
      },
      {
        input: `lowest_price(&[1, 1, 2, 2, 3, 3, 4, 5])`,
        output: `5120`,
        note: "دو گروه چهارتایی (۲ ضربدر ۲۵۶۰) از یک گروه پنج‌تایی به‌اضافه‌ی یک‌تایی (۳۸۰۰) بهتر است.",
      },
    ],
    hints: [
      "اول تعداد نسخه‌ی هر مجلد را بشمارید؛ از این به بعد فقط همین شمارش‌ها اهمیت دارند و ترتیب کتاب‌ها در سبد بی‌معناست.",
      "شمارش‌ها را همیشه مرتب نزولی نگه دارید؛ در بهترین راه‌حل می‌توان فرض کرد هر گروه، یک نسخه از هر یک از بزرگ‌ترین مجلدهای باقی‌مانده را برمی‌دارد.",
      "در هر حالت، همه‌ی اندازه‌های گروه از ۱ تا تعداد مجلدهای متمایزِ باقی‌مانده را امتحان کنید و بهترین را نگه دارید؛ حریص بودن یعنی فقط بزرگ‌ترین را برداشتن که گاهی گمراه‌کننده است.",
      "حالت‌ها زیاد تکرار می‌شوند؛ با یک HashMap به‌عنوان حافظه‌ی نتیجه (memoization) همان شمارش‌های مرتب‌شده را کلید کنید تا هر حالت فقط یک‌بار حل شود.",
    ],
    solution: `use std::collections::HashMap;

/// قیمت پایه‌ی هر کتاب به سنت
const BOOK_PRICE: u32 = 800;

/// درصد تخفیف بر اساس اندازه‌ی گروه؛ اندازه‌های ۰ و ۱ بدون تخفیف
const DISCOUNT_PCT: [u32; 6] = [0, 0, 5, 10, 20, 25];

/// قیمت یک گروه هم‌اندازه با توجه به تخفیف
/// مثلاً سه کتاب: ۳ × ۸۰۰ × ۹۰ ÷ ۱۰۰ = ۲۱۶۰
fn group_price(size: usize) -> u32 {
    size as u32 * BOOK_PRICE * (100 - DISCOUNT_PCT[size]) / 100
}

/// کمترین قیمت سبد؛ ورودی فهرست شناسه‌های کتاب از ۱ تا ۵ است
pub fn lowest_price(books: &[u32]) -> u32 {
    // شمارش نسخه‌های هر مجلد
    let mut counts = [0u16; 5];
    for &book in books {
        assert!((1..=5).contains(&book), "book id must be between 1 and 5");
        counts[(book - 1) as usize] += 1;
    }
    let mut memo = HashMap::new();
    best_price(counts, &mut memo)
}

/// بهترین قیمت برای شمارش‌های باقی‌مانده؛ همیشه مرتب نزولی و به‌یادماندنی
fn best_price(mut counts: [u16; 5], memo: &mut HashMap<[u16; 5], u32>) -> u32 {
    // مرتب‌سازی نزولی: مجلدهای پرنسخه‌تر اول
    counts.sort_unstable_by(|a, b| b.cmp(a));
    if counts[0] == 0 {
        return 0; // سبد خالی شد
    }
    if let Some(&cached) = memo.get(&counts) {
        return cached;
    }

    // چند مجلد متمایز هنوز باقی مانده؟ اندازه‌ی گروه نمی‌تواند از این بیشتر شود
    let distinct = counts.iter().filter(|&&c| c > 0).count();
    let mut best = u32::MAX;

    // همه‌ی اندازه‌های ممکن گروه را امتحان می‌کنیم:
    // از هر یک از size مجلدِ پرتکرارتر، یک نسخه برمی‌داریم
    for size in 1..=distinct {
        let mut next = counts;
        for c in next.iter_mut().take(size) {
            *c -= 1;
        }
        let candidate = group_price(size) + best_price(next, memo);
        best = best.min(candidate);
    }

    memo.insert(counts, best);
    best
}`,
    tests: `#[cfg(test)]
mod tests {
    use super::lowest_price;

    #[test]
    fn empty_basket_costs_nothing() {
        assert_eq!(lowest_price(&[]), 0);
    }

    #[test]
    fn single_book_has_no_discount() {
        assert_eq!(lowest_price(&[1]), 800);
    }

    #[test]
    fn three_distinct_books_get_ten_percent() {
        assert_eq!(lowest_price(&[1, 2, 3]), 2160);
    }

    #[test]
    fn duplicates_alone_get_no_discount() {
        assert_eq!(lowest_price(&[1, 1, 1]), 2400);
    }

    #[test]
    fn two_groups_of_two_beat_one_group_of_four() {
        // فقط دو مجلد متمایز وجود دارد؛ پس هر گروه حداکثر دوتایی است
        assert_eq!(lowest_price(&[1, 1, 3, 3]), 3040);
    }

    #[test]
    fn two_groups_of_four_beat_five_plus_three() {
        // حریص بودنِ ساده اینجا ۵۱۶۰ می‌دهد؛ جواب درست ۵۱۲۰ است
        assert_eq!(lowest_price(&[1, 1, 2, 2, 3, 3, 4, 5]), 5120);
    }
}`,
    explanation: [
      "کلید حل این مسئله دو نرمال‌سازی است: اول، فقط شمارش نسخه‌های هر مجلد مهم است نه ترتیب سبد؛ دوم، شمارش‌ها را مرتب نزولی نگه می‌داریم. با این دو می‌توان ثابت کرد که یک راه‌حل بهینه وجود دارد که در آن هر گروه، یک نسخه از هر یک از بزرگ‌ترین مجلدهای باقی‌مانده را برمی‌دارد. پس برنامه‌ریزی پویا فقط باید بین اندازه‌های ممکن گروه (۱ تا تعداد مجلدهای متمایز) انتخاب کند.",
      "حالت‌های تکراری زیادند: هر حالت با تاپل پنج‌تایی شمارش‌های مرتب‌شده مشخص می‌شود و همان حالت از مسیرهای مختلف گروه‌بندی به دست می‌آید. نگه‌داشتن نتایج در HashMap با کلید [u16; 5] (آرایه‌ها به‌طور خودکار Hash و Eq دارند) هزینه را از نمایی به چندجمله‌ای می‌رساند. محاسبه‌ی قیمت گروه هم کاملاً با عددهای صحیح انجام می‌شود: چون قیمت پایه ۸۰۰ است و همه‌ی درصد تخفیف‌ها مضرب ۵، تقسیم بر ۱۰۰ همیشه بی‌باقیمانده است.",
      "حالت‌های مرزی: سبد خالی صفر است؛ سبدی که فقط از نسخه‌های تکراری یک مجلد پر شده هیچ گروه بزرگ‌تر از یکی نمی‌سازد پس بدون تخفیف است؛ و سبد [1, 1, 2, 2, 3, 3, 4, 5] دقیقاً همان جایی است که حریص بودنِ فقط بزرگ‌ترین گروه، جواب ۵۱۶۰ می‌دهد ولی جست‌وجوی همه‌ی اندازه‌ها ۵۱۲۰ را پیدا می‌کند. این تمرین در عمل نشان می‌دهد چرا حریص بودن باید با اثبات درستی همراه باشد یا با جست‌وجوی کامل جایگزین شود.",
    ],
  },
];
