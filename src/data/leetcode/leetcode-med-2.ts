import type { LeetCodeProblem } from "@/data/types";

/** مسأله‌های متوسط (بخش ۲) — راه‌حل‌ها با کامپایلر Rust تست شده‌اند */
export const lcMedium2: LeetCodeProblem[] = [
  {
    slug: "coin-change",
    number: 322,
    title: "Coin Change",
    fa: "خرده‌پول سکه‌ای",
    difficulty: "medium",
    topics: ["برنامه‌نویسی پویا"],
    statement: [
      "آرایه‌ای از ارزش سکه‌های متمایز و یک عدد هدف داده شده. کمترین تعداد سکه‌ای که جمعش دقیقاً هدف می‌شود را برگرانید؛ اگر ممکن نیست ‎-1‎ بدهید. از هر سکه می‌توان بی‌نهایت بار استفاده کرد.",
    ],
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", note: "۵+۵+۱" },
      { input: "coins = [2], amount = 3", output: "-1" },
      { input: "coins = [1], amount = 0", output: "0" },
    ],
    signature: "fn coin_change(coins: Vec<i32>, amount: i32) -> i32",
    solution: `pub fn coin_change(coins: Vec<i32>, amount: i32) -> i32 {
    let max = amount as usize + 1;
    let mut dp = vec![max as i32; max];
    dp[0] = 0;
    for a in 1..=amount as usize {
        for &c in &coins {
            let c = c as usize;
            if c <= a && dp[a - c] + 1 < dp[a] {
                dp[a] = dp[a - c] + 1;
            }
        }
    }
    if dp[amount as usize] > amount {
        -1
    } else {
        dp[amount as usize]
    }
}`,
    explanation: [
      "dp[a] یعنی کمترین تعداد سکه برای ساختن مبلغ a؛ گذار معروف dp یک‌سکه‌ای: یا از dp[a-c] یک سکه اضافه می‌کنیم یا نمی‌رسیم.",
      "مقدار اولیه amount+1 به‌جای بی‌نهایت انتخاب شده تا هم در مقایسه‌ها نقش بی‌نهایت را داشته باشد و هم بعداً با یک شرط ساده قابل‌دست‌یابی‌بودن را نشان دهد.",
    ],
    timeComplexity: "O(amount × تعداد سکه‌ها)",
    spaceComplexity: "O(amount)",
  },
  {
    slug: "longest-increasing-subsequence",
    number: 300,
    title: "Longest Increasing Subsequence",
    fa: "بلندترین زیردنباله صعودی",
    difficulty: "medium",
    topics: ["برنامه‌نویسی پویا"],
    statement: [
      "طول بلندترین زیردنباله اکیداً صعودی آرایه را برگردانید. زیردنباله لازم نیست پیوسته باشد و می‌توان ترتیب عناصر را بدون تغییر نگه داشت.",
    ],
    examples: [
      { input: "nums = [10,9,2,5,3,7,101,18]", output: "4", note: "[2,3,7,101] یا [2,5,7,101]" },
      { input: "nums = [7,7,7,7]", output: "1" },
    ],
    signature: "fn length_of_lis(nums: Vec<i32>) -> i32",
    solution: `pub fn length_of_lis(nums: Vec<i32>) -> i32 {
    let n = nums.len();
    let mut dp = vec![1; n];
    let mut best = 0;
    for i in 0..n {
        for j in 0..i {
            if nums[j] < nums[i] && dp[j] + 1 > dp[i] {
                dp[i] = dp[j] + 1;
            }
        }
        best = best.max(dp[i]);
    }
    best
}`,
    explanation: [
      "dp[i] طول بلندترین زیردنباله صعودی که دقیقاً با عنصر i تمام می‌شود؛ از همه jهای قبلیِ کوچک‌تر بهترین را یک قدم ادامه می‌دهیم.",
      "نسخه O(n log n) هم با جست‌وجوی دودویی روی یک بردار «کوچک‌ترین پایانه‌ها» ممکن است، اما نسخه O(n²) برای یادگیری مفهوم dp ساده‌تر و برای محدوده این مسئله کافی است.",
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "unique-paths",
    number: 62,
    title: "Unique Paths",
    fa: "مسیرهای یکتا",
    difficulty: "medium",
    topics: ["برنامه‌نویسی پویا"],
    statement: [
      "رباتی در گوشه بالا-چپ جدول m×n است و می‌خواهد به گوشه پایین-راست برسد؛ در هر گام فقط می‌تواند یک خانه راست یا پایین برود. تعداد مسیرهای متمایز را بشمارید.",
    ],
    examples: [
      { input: "m = 3, n = 7", output: "28" },
      { input: "m = 3, n = 2", output: "3" },
    ],
    signature: "fn unique_paths(m: i32, n: i32) -> i32",
    solution: `pub fn unique_paths(m: i32, n: i32) -> i32 {
    let n = n as usize;
    let mut row = vec![1; n];
    for _ in 1..m {
        for j in 1..n {
            row[j] += row[j - 1];
        }
    }
    row[n - 1]
}`,
    explanation: [
      "تعداد مسیرها به هر خانه = مسیرهای خانه بالای آن + خانه چپش؛ سطر اول همه ۱ است چون فقط یک راه مستقیم وجود دارد.",
      "به‌جای جدول کامل m×n، یک سطر متحرک کافی است: row[j] هنوز مقدار بالای خانه است و row[j-1] مقدار چپ آن — همین جمع، بهینه‌سازی حافظه به O(n) است.",
    ],
    timeComplexity: "O(m·n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "word-break",
    number: 139,
    title: "Word Break",
    fa: "شکستن واژه",
    difficulty: "medium",
    topics: ["رشته", "برنامه‌نویسی پویا"],
    statement: [
      "رشته‌ای از حروف انگلیسی و فهرستی از واژه‌های مجاز داده شده. بگویید آیا می‌توان رشته را به‌طور کامل با چسباندن واژه‌های فهرست (با تکرار آزاد) ساخت.",
    ],
    examples: [
      { input: 's = "leetcode", dict = ["leet","code"]', output: "true" },
      { input: 's = "catsandog", dict = ["cats","dog","sand","and","cat"]', output: "false" },
    ],
    signature: "fn word_break(s: String, word_dict: Vec<String>) -> bool",
    solution: `pub fn word_break(s: String, word_dict: Vec<String>) -> bool {
    let n = s.len();
    let mut dp = vec![false; n + 1];
    dp[0] = true;
    for i in 1..=n {
        for j in 0..i {
            if dp[j] && word_dict.iter().any(|w| w == &s[j..i]) {
                dp[i] = true;
                break;
            }
        }
    }
    dp[n]
}`,
    explanation: [
      "dp[i] یعنی «پیشوند i کاراکتری رشته قابل ساخت است»؛ برای هر i از همه مرزهای j که خودشان قابل ساخت‌اند، یک واژه s[j..i] را امتحان می‌کنیم.",
      "dp[0]=true پایه استدلال است (رشته خالی همیشه ساخته می‌شود) و برش رشته با ایندکس بایتی در راست درست همان s[j..i] است؛ چون اینجا هم مرزها و هم واژه‌ها ASCII‌اند، برش به‌صورتی بی‌خطر روی مرز کاراکترها انجام می‌شود.",
    ],
    timeComplexity: "O(n² · k)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "longest-palindromic-substring",
    number: 5,
    title: "Longest Palindromic Substring",
    fa: "بلندترین زیررشته متقارن",
    difficulty: "medium",
    topics: ["رشته", "دو اشاره‌گر"],
    statement: [
      "بلندترین زیررشته پیوسته متقارن رشته داده‌شده را برگردانید. اگر چند جواب با طول برابر هست، هر کدام کافی است.",
    ],
    examples: [
      { input: 's = "babad"', output: '"bab"', note: '"aba" هم درست است' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    signature: "fn longest_palindrome(s: String) -> String",
    solution: `fn expand(b: &[u8], mut l: i32, mut r: i32) -> (usize, usize) {
    let n = b.len() as i32;
    while l >= 0 && r < n && b[l as usize] == b[r as usize] {
        l -= 1;
        r += 1;
    }
    (l as usize + 1, (r - l - 1) as usize)
}

pub fn longest_palindrome(s: String) -> String {
    let b = s.as_bytes();
    let n = b.len();
    let (mut start, mut best) = (0usize, 0usize);
    for i in 0..n {
        let (s1, l1) = expand(b, i as i32, i as i32);
        let (s2, l2) = expand(b, i as i32, i as i32 + 1);
        if l1 > best {
            best = l1;
            start = s1;
        }
        if l2 > best {
            best = l2;
            start = s2;
        }
    }
    String::from_utf8_lossy(&b[start..start + best]).into_owned()
}`,
    explanation: [
      "برای هر مرکز، متقارن‌ترین پالینروم را به دو سو می‌گسترانیم؛ هر خانه دو مرکز دارد: تک‌حرفی (طول فرد) و فاصله بین دو حرف (طول زوج) — پس 2n-1 مرکز داریم.",
      "با expand روی i32 حرکت می‌کنیم تا l-1 در مرز صفر ایمن باشد و مرزهای بازگشتی همیشه بازه معتبر [l, l+len) را بدهند.",
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "merge-intervals",
    number: 56,
    title: "Merge Intervals",
    fa: "ادغام بازه‌ها",
    difficulty: "medium",
    topics: ["آرایه", "مرتب‌سازی"],
    statement: [
      "آرایه‌ای از بازه‌ها داده شده؛ همه بازه‌های هم‌پوشان را با هم ادغام کنید و بازه‌های غیرهم‌پوشان پوشش‌دهنده ورودی را برگردانید.",
    ],
    examples: [
      { input: "[[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", note: "بازه‌های ۱-۳ و ۲-۶ هم‌پوشان‌اند" },
      { input: "[[1,4],[4,5]]", output: "[[1,5]]", note: "تماس در نقطه ۴ هم ادغام می‌شود" },
    ],
    signature: "fn merge(intervals: Vec<Vec<i32>>) -> Vec<Vec<i32>>",
    solution: `pub fn merge(mut intervals: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
    intervals.sort_by_key(|v| v[0]);
    let mut res: Vec<Vec<i32>> = Vec::new();
    for it in intervals {
        match res.last_mut() {
            Some(last) if last[1] >= it[0] => last[1] = last[1].max(it[1]),
            _ => res.push(it),
        }
    }
    res
}`,
    explanation: [
      "بعد از مرتب‌سازی بر اساس شروع، هر بازه یا با آخرین بازه خروجی هم‌پوشان است یا رابطه‌ای با آن ندارد؛ پس فقط انتها را کش می‌دهیم یا بازه جدید push می‌کنیم.",
      "تطبیق الگو با گارد Some(last) if last[1] >= it[0] در راست شرط هم‌پوشانی را داخل خود الگو می‌گذارد و کد را بدون if/else تودرتو خوانا نگه می‌دارد.",
    ],
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "rotate-array",
    number: 189,
    title: "Rotate Array",
    fa: "چرخش آرایه",
    difficulty: "medium",
    topics: ["آرایه", "ریاضی"],
    statement: [
      "آرایه را k گام به راست بچرخانید، درجا و با حافظه O(1). مثلاً با k=3 آرایه [1,2,3,4,5,6,7] به [5,6,7,1,2,3,4] تبدیل می‌شود.",
    ],
    examples: [
      { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]" },
      { input: "nums = [-1,-100,3,99], k = 2", output: "[3,99,-1,-100]" },
    ],
    signature: "fn rotate(nums: &mut Vec<i32>, k: i32)",
    solution: `pub fn rotate(nums: &mut Vec<i32>, k: i32) {
    let n = nums.len();
    if n == 0 {
        return;
    }
    let k = (k as usize) % n;
    nums.reverse();
    nums[..k].reverse();
    nums[k..].reverse();
}`,
    explanation: [
      "ترفند سه‌وارونه: کل آرایه را وارونه کنید، k عضو اول را وارونه کنید و k عضو آخر را هم وارونه کنید؛ نتیجه دقیقاً چرخش k گامی است.",
      "دو برش nums[..k] و nums[k..] بدون کپی روی همان حافظه عمل می‌کنند و reverse هر برش درجاست — کل راه‌حل بدون هیچ بردار کمکی.",
      "k را با طول آرایه باقیمانده می‌گیریم تا k بزرگ‌تر از n هم درست کار کند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "set-matrix-zeroes",
    number: 73,
    title: "Set Matrix Zeroes",
    fa: "صفرکردن سطر و ستون",
    difficulty: "medium",
    topics: ["ماتریس"],
    statement: [
      "اگر عضوی از ماتریس صفر بود، کل سطر و ستون آن را صفر کنید — درجا و بدون حافظه اضافه.",
    ],
    examples: [
      { input: "[[1,1,1],[1,0,1],[1,1,1]]", output: "[[1,0,1],[0,0,0],[1,0,1]]" },
      { input: "[[0,1,2,0],[3,4,5,2],[1,3,1,5]]", output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]" },
    ],
    signature: "fn set_zeroes(matrix: &mut Vec<Vec<i32>>)",
    solution: `pub fn set_zeroes(matrix: &mut Vec<Vec<i32>>) {
    let (m, n) = (matrix.len(), matrix[0].len());
    let mut first_col = false;
    for i in 0..m {
        if matrix[i][0] == 0 {
            first_col = true;
        }
        for j in 1..n {
            if matrix[i][j] == 0 {
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }
    for i in (0..m).rev() {
        for j in (1..n).rev() {
            if matrix[i][0] == 0 || matrix[0][j] == 0 {
                matrix[i][j] = 0;
            }
        }
        if first_col {
            matrix[i][0] = 0;
        }
    }
}`,
    explanation: [
      "به‌جای مجموعه‌ای از سطرها و ستون‌های صفرشونده، از خود ماتریس دفتر یادداشت می‌سازیم: ستون صفرِ هر سطر و سطر صفرِ هر ستون نقش نشانگر دارد.",
      "خانه [0][0] هم نشانگر سطر صفر است هم ستون صفر؛ پس وضعیت ستون صفر را جداگانه در first_col نگه می‌داریم.",
      "پاک‌سازی از پایین به بالا انجام می‌شود تا نشانگرهای سطر صفر پیش از مصرف‌شدن توسط سطرهای بعدی از بین نروند — ترتیب پیمایش اینجا حیاتی است.",
    ],
    timeComplexity: "O(m·n)",
    spaceComplexity: "O(1)",
  },
];
