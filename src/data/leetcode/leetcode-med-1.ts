import type { LeetCodeProblem } from "@/data/types";

/** مسأله‌های متوسط (بخش ۱) — راه‌حل‌ها با کامپایلر Rust تست شده‌اند */
export const lcMedium1: LeetCodeProblem[] = [
  {
    slug: "group-anagrams",
    number: 49,
    title: "Group Anagrams",
    fa: "گروه‌بندی واگردها",
    difficulty: "medium",
    topics: ["رشته", "جدول هش", "مرتب‌سازی"],
    statement: [
      "آرایه‌ای از رشته‌ها داده شده؛ رشته‌هایی را که واگرد یکدیگرند (با جابه‌جایی حروف ساخته می‌شوند) در یک گروه بگذارید و همه گروه‌ها را برگردانید.",
      "ترتیب گروه‌ها و ترتیب اعضای هر گروه در خروجی مهم نیست.",
    ],
    examples: [
      { input: '["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: '[""]', output: '[[""]]' },
    ],
    signature: "fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>>",
    solution: `use std::collections::HashMap;

pub fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>> {
    let mut map: HashMap<[u8; 26], Vec<String>> = HashMap::new();
    for s in strs {
        let mut key = [0u8; 26];
        for b in s.bytes() {
            key[(b - b'a') as usize] += 1;
        }
        map.entry(key).or_default().push(s);
    }
    map.into_values().collect()
}`,
    explanation: [
      "کلیدِ هر گروه باید برای همه واگردها یکسان باشد؛ شمارش حروف در یک آرایه ۲۶تایی هم چنین کلیدی می‌دهد و هم از مرتب‌سازی هر رشته (O(k log k)) ارزان‌تر است.",
      "نکته راست این است که کلید HashMap می‌تواند آرایه ثابت باشد، چون آرایه‌ها به‌صورت خودکار ترتیب‌پذیر و هش‌پذیرند؛ با or_default هم بدون مطرح‌کردن کلید، گروه ساخته یا بازیابی می‌شود.",
    ],
    timeComplexity: "O(n·k)",
    spaceComplexity: "O(n·k)",
  },
  {
    slug: "product-except-self",
    number: 238,
    title: "Product of Array Except Self",
    fa: "ضرب عناصر به‌جز خود",
    difficulty: "medium",
    topics: ["آرایه", "پیشوند و پسوند"],
    statement: [
      "برای هر عنصر آرایه، حاصل‌ضرب همه عناصر دیگر را برگردانید. تقسیم مجاز نیست و راه‌حل باید در O(n) باشد.",
    ],
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]" },
    ],
    signature: "fn product_except_self(nums: Vec<i32>) -> Vec<i32>",
    solution: `pub fn product_except_self(nums: Vec<i32>) -> Vec<i32> {
    let n = nums.len();
    let mut res = vec![1; n];
    let mut left = 1;
    for i in 0..n {
        res[i] = left;
        left *= nums[i];
    }
    let mut right = 1;
    for i in (0..n).rev() {
        res[i] *= right;
        right *= nums[i];
    }
    res
}`,
    explanation: [
      "حاصل‌ضرب «همه به‌جز خود» حاصل‌ضرب پیشوندِ قبل از آن عنصر در پسوندِ بعدش است؛ پس دو پیمایش کافی است.",
      "پیمایش اول حاصل‌ضرب چپ‌ها را در res می‌نویسد و پیمایش دوم همان‌جا در ضرب راست‌ها ضرب می‌کند — بدون آرایه کمکی اضافه و بدون تقسیم، پس صفرها هم درست حساب می‌شوند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) بدون احتساب خروجی",
  },
  {
    slug: "longest-substring-without-repeat",
    number: 3,
    title: "Longest Substring Without Repeating Characters",
    fa: "بلندترین زیررشته بدون تکرار",
    difficulty: "medium",
    topics: ["رشته", "پنجره لغزان"],
    statement: [
      "بلندترین طول زیررشته‌ای از رشته داده‌شده را پیدا کنید که هیچ کاراکتر تکراری نداشته باشد.",
    ],
    examples: [
      { input: 's = "abcabcbb"', output: "3", note: '"abc"' },
      { input: 's = "bbbbb"', output: "1" },
      { input: 's = "pwwkew"', output: "3", note: '"wke" — زیررشته باید پیوسته باشد نه زیردنباله' },
    ],
    signature: "fn length_of_longest_substring(s: String) -> i32",
    solution: `use std::collections::HashMap;

pub fn length_of_longest_substring(s: String) -> i32 {
    let mut last: HashMap<char, usize> = HashMap::new();
    let (mut start, mut best) = (0usize, 0usize);
    for (i, c) in s.chars().enumerate() {
        if let Some(&j) = last.get(&c) {
            if j >= start {
                start = j + 1;
            }
        }
        best = best.max(i - start + 1);
        last.insert(c, i);
    }
    best as i32
}`,
    explanation: [
      "پنجره لغزان با مرز چپ start: هر کاراکتر تکراری، مرز چپ را به‌فاصله یکی‌بیشتر از آخرین حضورش می‌پراند تا تکرار از پنجره بیرون بیفتد.",
      "شرط j >= start مهم است: اگر آخرین حضور قبلی بیرون پنجره فعلی بود، نباید مرز را عقب بکشیم. ثبت آخرین ایندکس هر کاراکتر در جدول هش این جست‌وجو را O(1) می‌کند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(n, اندازه الفبا))",
  },
  {
    slug: "three-sum",
    number: 15,
    title: "3Sum",
    fa: "سه‌جمع",
    difficulty: "medium",
    topics: ["آرایه", "دو اشاره‌گر", "مرتب‌سازی"],
    statement: [
      "آرایه‌ای از اعداد صحیح داده شده؛ همه سه‌تایی‌های متمایز با ایندکس‌های متفاوت را پیدا کنید که جمعشان صفر است. هیچ سه‌تایی تکراری نباید در خروجی باشد.",
    ],
    examples: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
      { input: "nums = [0,0,0]", output: "[[0,0,0]]" },
    ],
    signature: "fn three_sum(nums: Vec<i32>) -> Vec<Vec<i32>>",
    solution: `pub fn three_sum(mut nums: Vec<i32>) -> Vec<Vec<i32>> {
    nums.sort();
    let mut res = Vec::new();
    if nums.len() < 3 {
        return res;
    }
    for i in 0..nums.len() {
        if i > 0 && nums[i] == nums[i - 1] {
            continue;
        }
        let (mut lo, mut hi) = (i + 1, nums.len() - 1);
        while lo < hi {
            let s = nums[i] + nums[lo] + nums[hi];
            if s == 0 {
                res.push(vec![nums[i], nums[lo], nums[hi]]);
                while lo < hi && nums[lo] == nums[lo + 1] {
                    lo += 1;
                }
                while lo < hi && nums[hi] == nums[hi - 1] {
                    hi -= 1;
                }
                lo += 1;
                hi -= 1;
            } else if s < 0 {
                lo += 1;
            } else {
                hi -= 1;
            }
        }
    }
    res
}`,
    explanation: [
      "بعد از مرتب‌سازی، برای هر عدد ثابتِ i، جفت مکمل را با دو اشاره‌گر از دو سر پیدا می‌کنیم: جمع کوچک‌تر شد اشاره‌گر چپ جلو، بزرگ‌تر شد راست عقب.",
      "دو حلقه حذف تکرار بعد از ثبت هر سه‌تایی، جفت‌های هم‌مقدار را می‌پرانند و شرط i > 0 && nums[i] == nums[i-1] هم تکرار عدد ثابت را حذف می‌کند — بدون این‌ها خروجی پر از سه‌تایی‌های تکراری می‌شود.",
      "حذف حلقه درونی باعث می‌شود پیچیدگی O(n²) بماند در حالی که راه‌حل ساده سه‌تایی O(n³) است.",
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(log n) برای مرتب‌سازی",
  },
  {
    slug: "container-most-water",
    number: 11,
    title: "Container With Most Water",
    fa: "ظرف با بیشترین آب",
    difficulty: "medium",
    topics: ["آرایه", "دو اشاره‌گر"],
    statement: [
      "خط عمودی‌ای در مختصات iاُم با ارتفاع height[i] دارید. دو خط را انتخاب کنید که با محور x بیشترین آب را نگه دارند؛ حجم ظرف برابر فاصله دو خط ضربدر ارتفاع کوتاه‌تر است.",
    ],
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", note: "خطوط ایندکس ۱ و ۸" },
      { input: "height = [1,1]", output: "1" },
    ],
    signature: "fn max_area(height: Vec<i32>) -> i32",
    solution: `pub fn max_area(height: Vec<i32>) -> i32 {
    let (mut lo, mut hi) = (0usize, height.len() - 1);
    let mut best = 0;
    while lo < hi {
        let area = (hi - lo) as i32 * height[lo].min(height[hi]);
        best = best.max(area);
        if height[lo] < height[hi] {
            lo += 1;
        } else {
            hi -= 1;
        }
    }
    best
}`,
    explanation: [
      "شروع از دو سر با بیشترین فاصله ممکن؛ در هر گام خطِ کوتاه‌تر را حذف می‌کنیم چون با هر خط دیگر هم فاصله کمتر و ارتفاع همان خط کوتاه‌تر می‌شود، پس هرگز بهتر نمی‌شود.",
      "استدلال «حذف امن» دلایل درستی دو اشاره‌گر است: هر حالتی که دور می‌ریزیم بدتر از وضعیتی است که قبلاً ثبت شده.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "rotate-image",
    number: 48,
    title: "Rotate Image",
    fa: "چرخش ماتریس",
    difficulty: "medium",
    topics: ["ماتریس"],
    statement: [
      "ماتریس مربعی n×n را درجا (بدون اختصاص ماتریس دوم) ۹۰ درجه در جهت ساعتگرد بچرخانید.",
    ],
    examples: [
      { input: "[[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]" },
      { input: "[[1,2],[3,4]]", output: "[[3,1],[4,2]]" },
    ],
    signature: "fn rotate(matrix: &mut Vec<Vec<i32>>)",
    solution: `pub fn rotate(matrix: &mut Vec<Vec<i32>>) {
    let n = matrix.len();
    for i in 0..n {
        for j in i + 1..n {
            let tmp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = tmp;
        }
    }
    for row in matrix.iter_mut() {
        row.reverse();
    }
}`,
    explanation: [
      "چرخش ۹۰ درجه ساعتگرد = ترانهاده ماتریس + برعکس‌کردن هر سطر؛ دو عملی که هر دو درجا انجام می‌شوند و کد را به دو حلقه کوتاه می‌رسانند.",
      "جابه‌جایی با متغیر موقت انجام می‌شود؛ اگر مستقیم std::mem::swap روی matrix[i][j] و matrix[j][i] صدا بزنید کامپایلر خطای قرض‌گیری هم‌زمان دو متغیر می‌دهد — راه تمیز دیگر split_at_mut است، اما نسخه متغیر موقتی خواناتر است.",
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "number-of-islands",
    number: 200,
    title: "Number of Islands",
    fa: "تعداد جزیره‌ها",
    difficulty: "medium",
    topics: ["ماتریس", "جست‌وجوی گراف"],
    statement: [
      "شبکه‌ای از '1' (خشکی) و '0' (آب) داده شده؛ جزیره مجموعه‌ای از خشکی‌های متصل افقی یا عمودی است. تعداد جزیره‌ها را بشمارید.",
    ],
    examples: [
      {
        input:
          'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
        output: "2",
      },
      {
        input:
          'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        output: "3",
      },
    ],
    signature: "fn num_islands(grid: Vec<Vec<char>>) -> i32",
    solution: `pub fn num_islands(mut grid: Vec<Vec<char>>) -> i32 {
    let (m, n) = (grid.len(), grid[0].len());
    let mut count = 0;
    for i in 0..m {
        for j in 0..n {
            if grid[i][j] == '1' {
                count += 1;
                let mut stack = vec![(i, j)];
                grid[i][j] = '0';
                while let Some((x, y)) = stack.pop() {
                    for (dx, dy) in [(1i32, 0), (-1, 0), (0, 1), (0, -1)] {
                        let nx = x as i32 + dx;
                        let ny = y as i32 + dy;
                        if nx >= 0 && ny >= 0 && (nx as usize) < m && (ny as usize) < n {
                            let (nx, ny) = (nx as usize, ny as usize);
                            if grid[nx][ny] == '1' {
                                grid[nx][ny] = '0';
                                stack.push((nx, ny));
                            }
                        }
                    }
                }
            }
        }
    }
    count
}`,
    explanation: [
      "هر خانه '1' که برای اولین‌بار می‌بینیم یعنی جزیره تازه‌ای کشف شده؛ کل آن جزیره را با جست‌وجوی عمقی پشته‌ای (DFS تکراری) غرق می‌کنیم تا دوباره دیده نشود.",
      "نسخه پشته‌ای به‌جای بازگشت، ریسک سرریز پشته در شبکه‌های بزرگ را از بین می‌برد؛ علامت‌گذاری خانه هنگام push (نه pop) از تکرار در پشته هم جلوگیری می‌کند.",
      "برای محاسبه همسایه‌ها با اعداد i32 حرکت می‌کنیم تا از underflow در nx-1 وقتی x صفر است در امان باشیم.",
    ],
    timeComplexity: "O(m·n)",
    spaceComplexity: "O(m·n) بدترین حالت",
  },
];
