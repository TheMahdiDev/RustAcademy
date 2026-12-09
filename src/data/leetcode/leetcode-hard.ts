import type { LeetCodeProblem } from "@/data/types";

/** مسأله‌های سخت — راه‌حل‌ها با کامپایلر Rust تست شده‌اند */
export const lcHard: LeetCodeProblem[] = [
  {
    slug: "median-two-sorted-arrays",
    number: 4,
    title: "Median of Two Sorted Arrays",
    fa: "میانه دو آرایه مرتب",
    difficulty: "hard",
    topics: ["آرایه", "جست‌وجوی دودویی"],
    statement: [
      "دو آرایه مرتب با طول‌های m و n داده شده؛ میانه همه عناصر را در O(log(m+n)) پیدا کنید — ادغام کامل و پیمایش مجاز نیست.",
    ],
    examples: [
      { input: "a = [1,3], b = [2]", output: "2.0" },
      { input: "a = [1,2], b = [3,4]", output: "2.5" },
      { input: "a = [], b = [1]", output: "1.0" },
    ],
    signature: "fn find_median_sorted_arrays(a: Vec<i32>, b: Vec<i32>) -> f64",
    solution: `pub fn find_median_sorted_arrays(a: Vec<i32>, b: Vec<i32>) -> f64 {
    let (a, b) = if a.len() <= b.len() { (a, b) } else { (b, a) };
    let (m, n) = (a.len(), b.len());
    if n == 0 {
        return 0.0;
    }
    let (mut lo, mut hi) = (0usize, m);
    loop {
        let i = (lo + hi) / 2;
        let j = (m + n + 1) / 2 - i;
        let al = if i == 0 { i32::MIN } else { a[i - 1] };
        let ar = if i == m { i32::MAX } else { a[i] };
        let bl = if j == 0 { i32::MIN } else { b[j - 1] };
        let br = if j == n { i32::MAX } else { b[j] };
        if al <= br && bl <= ar {
            return if (m + n) % 2 == 1 {
                al.max(bl) as f64
            } else {
                (al.max(bl) + ar.min(br)) as f64 / 2.0
            };
        }
        if al > br {
            hi = i - 1;
        } else {
            lo = i + 1;
        }
    }
}`,
    explanation: [
      "ایده تقسیم: میانه یعنی مرزی که سمت چپش نصف عناصر است. یک برش i در آرایه کوچک‌تر، برش j متناظر را در آرایه بزرگ‌تر تعیین می‌کند.",
      "برش درست است وقتی بزرگ‌ترین عنصر چپِ هر دو آرایه از کوچک‌ترین عنصر راستِ هر دو کوچک‌تر یا مساوی باشد؛ سپس با دیدنی/زوج بودن کل، از مرزهای چپ و راست میانه ساخته می‌شود.",
      "مقادیر مرزی با i32::MIN و i32::MAX جایگزین اشاره‌گر null می‌شوند تا حالت‌های برش در ابتدا یا انتهای آرایه بدون if اضافه درست باشند.",
    ],
    timeComplexity: "O(log(min(m, n)))",
    spaceComplexity: "O(1)",
  },
  {
    slug: "trapping-rain-water",
    number: 42,
    title: "Trapping Rain Water",
    fa: "آب باران محبوس",
    difficulty: "hard",
    topics: ["آرایه", "دو اشاره‌گر"],
    statement: [
      "ارتفاع خطوط نقشه ارتفاع داده شده؛ بگویید بعد از باران چند واحد آب بین خطوط محبوس می‌شود. آب روی هر ستون با کوتاه‌ترین دیوارِ بلندتر از آن در چپ و راست محدود می‌شود.",
    ],
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
      { input: "height = [4,2,0,3,2,5]", output: "9" },
    ],
    signature: "fn trap(height: Vec<i32>) -> i32",
    solution: `pub fn trap(height: Vec<i32>) -> i32 {
    if height.is_empty() {
        return 0;
    }
    let (mut lo, mut hi) = (0usize, height.len() - 1);
    let (mut lm, mut rm) = (0, 0);
    let mut water = 0;
    while lo < hi {
        if height[lo] < height[hi] {
            lm = lm.max(height[lo]);
            water += lm - height[lo];
            lo += 1;
        } else {
            rm = rm.max(height[hi]);
            water += rm - height[hi];
            hi -= 1;
        }
    }
    water
}`,
    explanation: [
      "آب بالای هر ستون = کمینه (بلندترین دیوار چپ، بلندترین دیوار راست) منهای ارتفاع خودش؛ به‌جای دو آرایه پیش‌محاسبه، دو اشاره‌گر از دو سر با بیشینه‌های در حال حرکت این را در یک پیمایش می‌سازند.",
      "سمتی که دیوار کوچک‌تری دارد محدودکننده است، پس همان سمتی که پایین‌تر است را پردازش و جلو می‌رویم؛ کلید درست‌بودن این نسخه، پردازش ستون قبل از پیشروی است.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "edit-distance",
    number: 72,
    title: "Edit Distance",
    fa: "فاصله ویرایشی",
    difficulty: "hard",
    topics: ["برنامه‌نویسی پویا", "رشته"],
    statement: [
      "کمترین تعداد عملیات (درج یک حرف، حذف یک حرف، جایگزینی یک حرف) برای تبدیل واژه اول به واژه دوم را برگردانید.",
    ],
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", note: "horse → rorse → rose → ros" },
      { input: 'word1 = "intention", word2 = "execution"', output: "5" },
    ],
    signature: "fn min_distance(word1: String, word2: String) -> i32",
    solution: `pub fn min_distance(word1: String, word2: String) -> i32 {
    let a = word1.as_bytes();
    let b = word2.as_bytes();
    let (m, n) = (a.len(), b.len());
    let mut dp: Vec<Vec<i32>> = (0..=m).map(|_| vec![0; n + 1]).collect();
    for i in 0..=m {
        dp[i][0] = i as i32;
    }
    for j in 0..=n {
        dp[0][j] = j as i32;
    }
    for i in 1..=m {
        for j in 1..=n {
            dp[i][j] = if a[i - 1] == b[j - 1] {
                dp[i - 1][j - 1]
            } else {
                1 + dp[i - 1][j - 1].min(dp[i - 1][j]).min(dp[i][j - 1])
            };
        }
    }
    dp[m][n]
}`,
    explanation: [
      "dp[i][j] فاصله ویرایشی پیشوند i حرفی واژه اول با پیشوند j حرفی واژه دوم است؛ اگر حرف‌های آخر برابرند هزینه صفر و در غیر این صورت کمینه سه عمل جایگزینی، حذف و درج به‌علاوه یک.",
      "سطر و ستون پایه تلف‌شدنِ کامل یک واژه‌اند: dp[i][0]=i و dp[0][j]=j؛ این جدول همان الگوریتم استاندارد فاصله لِون‌اشتاین است که در ابزارهای diff و جست‌وجوی فازی هم استفاده می‌شود.",
    ],
    timeComplexity: "O(m·n)",
    spaceComplexity: "O(m·n)",
  },
  {
    slug: "largest-rectangle-histogram",
    number: 84,
    title: "Largest Rectangle in Histogram",
    fa: "بزرگ‌ترین مستطیل در هیستوگرام",
    difficulty: "hard",
    topics: ["پشته"],
    statement: [
      "ارتفاع ستون‌های یک هیستوگرام داده شده؛ مستطیلی با بزرگ‌ترین مساحت که داخل هیستوگرام جا شود را پیدا کنید. عرض هر ستون یک است.",
    ],
    examples: [
      { input: "heights = [2,1,5,6,2,3]", output: "10", note: "مستطیل ۵×۲" },
      { input: "heights = [2,4]", output: "4" },
    ],
    signature: "fn largest_rectangle_area(heights: Vec<i32>) -> i32",
    solution: `pub fn largest_rectangle_area(heights: Vec<i32>) -> i32 {
    let mut stack: Vec<usize> = Vec::new();
    let mut best = 0;
    let n = heights.len();
    for i in 0..=n {
        let cur = if i == n { 0 } else { heights[i] };
        while stack.last().map_or(false, |&t| heights[t] > cur) {
            let h = heights[stack.pop().unwrap()];
            let w = stack.last().map_or(i, |&t| i - t - 1);
            best = best.max(h * w as i32);
        }
        stack.push(i);
    }
    best
}`,
    explanation: [
      "پشته ایندکس‌هایی نگه می‌دارد که ارتفاع‌هایشان صعودی است؛ هر بار که ارتفاعی کوچک‌تر از بالای پشته رسید، یعنی مستطیل با ارتفاع بالای پشته به پایان رسیده و عرضش تا قبل از ستون کوتاه‌ترِ قبلی است.",
      "ستون خیالی با ارتفاع صفر در انتهای پیمایش، همه مانده‌های پشته را می‌شوید و محاسبه عرض با «ایندکس زیرین پشته» یا (وقتی خالی است) خود i انجام می‌شود.",
      "هر ایندکس دقیقاً یک بار push و یک بار pop می‌شود؛ همین است که پیچیدگی را خطی نگه می‌دارد با وجود حلقه تو در تو.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "merge-k-sorted-lists",
    number: 23,
    title: "Merge k Sorted Lists",
    fa: "ادغام k لیست مرتب",
    difficulty: "hard",
    topics: ["لیست پیوندی", "تقسیم و حل"],
    statement: [
      "آرایه‌ای از k لیست پیوندی مرتب داده شده؛ همه را در یک لیست مرتب ادغام کنید.",
    ],
    examples: [
      { input: "[[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" },
      { input: "[]", output: "[]" },
    ],
    signature: "fn merge_k_lists(lists: Vec<Option<Box<ListNode>>>) -> Option<Box<ListNode>>",
    solution: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn to_list(v: Vec<i32>) -> Option<Box<ListNode>> {
    let mut head = None;
    for &x in v.iter().rev() {
        head = Some(Box::new(ListNode { val: x, next: head }));
    }
    head
}

pub fn from_list(head: Option<Box<ListNode>>) -> Vec<i32> {
    let mut v = Vec::new();
    let mut cur = head;
    while let Some(n) = cur {
        v.push(n.val);
        cur = n.next;
    }
    v
}

fn merge_two(
    l1: Option<Box<ListNode>>,
    l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    match (l1, l2) {
        (None, r) => r,
        (l, None) => l,
        (Some(mut a), Some(mut b)) => {
            if a.val <= b.val {
                a.next = merge_two(a.next, Some(b));
                Some(a)
            } else {
                b.next = merge_two(Some(a), b.next);
                Some(b)
            }
        }
    }
}

pub fn merge_k_lists(mut lists: Vec<Option<Box<ListNode>>>) -> Option<Box<ListNode>> {
    if lists.is_empty() {
        return None;
    }
    while lists.len() > 1 {
        let mut merged = Vec::new();
        for i in (0..lists.len()).step_by(2) {
            let a = lists[i].take();
            let b = if i + 1 < lists.len() { lists[i + 1].take() } else { None };
            merged.push(merge_two(a, b));
        }
        lists = merged;
    }
    lists.pop().unwrap()
}`,
    explanation: [
      "ادغام دوبه‌دویی لیست‌ها در هر دور تعدادشان را نصف می‌کند؛ برخلاف ادغام ترتیبی k لیست در یک لیست در حال رشد (O(Nk))، این تقسیم‌وحل O(N log k) می‌دهد.",
      "متد take گره سرِ هر لیست را برمی‌دارد و خانه را None می‌گذارد؛ لیست تکیِ آخر (وقتی k فرد است) هم با ادغام None به‌صورت امن از دست نمی‌رود.",
      "شبیه‌سازی‌های unsafe یا Rc/RefCell لازم نیست؛ مالکیت ساده Option<Box> برای همین الگوریتم کافی است.",
    ],
    timeComplexity: "O(N log k) که N تعداد کل گره‌هاست",
    spaceComplexity: "O(log k) برای پشته بازگشت",
  },
  {
    slug: "sliding-window-maximum",
    number: 239,
    title: "Sliding Window Maximum",
    fa: "بیشینه پنجره لغزان",
    difficulty: "hard",
    topics: ["آرایه", "صف دوار"],
    statement: [
      "آرایه‌ای و اندازه پنجره k داده شده؛ پنجره را یک‌بار یک‌خانه از چپ به راست لغزانده و بیشینه هر پنجره را برگردانید. راه‌حل خطی لازم است.",
    ],
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    signature: "fn max_sliding_window(nums: Vec<i32>, k: i32) -> Vec<i32>",
    solution: `use std::collections::VecDeque;

pub fn max_sliding_window(nums: Vec<i32>, k: i32) -> Vec<i32> {
    let k = k as usize;
    let mut dq: VecDeque<usize> = VecDeque::new();
    let mut res = Vec::new();
    for i in 0..nums.len() {
        if dq.front().map_or(false, |&f| i - f >= k) {
            dq.pop_front();
        }
        while dq.back().map_or(false, |&b| nums[b] <= nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
        if i >= k - 1 {
            res.push(nums[*dq.front().unwrap()]);
        }
    }
    res
}`,
    explanation: [
      "صف دوار ایندکس‌ها را با مقادیر نزولی نگه می‌دارد؛ سرِ صف همیشه بیشینه پنجره فعلی است و هر عنصر هنگام ورود همه کوچک‌ترها را از دم بیرون می‌راند چون دیگر هرگز نمی‌توانند بیشینه شوند.",
      "خروج از پنجره با مقایسه i - front >= k از سر صف پاک می‌شود؛ هر ایندکس حداکثر یک بار push و یک بار pop می‌کند پس کل کار خطی است.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(k)",
  },
  {
    slug: "first-missing-positive",
    number: 41,
    title: "First Missing Positive",
    fa: "اولین مثبتِ گم‌شده",
    difficulty: "hard",
    topics: ["آرایه"],
    statement: [
      "کوچک‌ترین عدد صحیح مثبتی که در آرایه (شامل اعداد منفی و صفر) نیست را در O(n) زمان و O(1) حافظه اضافی برگردانید.",
    ],
    examples: [
      { input: "nums = [1,2,0]", output: "3" },
      { input: "nums = [3,4,-1,1]", output: "2" },
      { input: "nums = [7,8,9,11,12]", output: "1" },
    ],
    signature: "fn first_missing_positive(nums: Vec<i32>) -> i32",
    solution: `pub fn first_missing_positive(nums: Vec<i32>) -> i32 {
    let mut nums = nums;
    let n = nums.len();
    for i in 0..n {
        while nums[i] >= 1 && (nums[i] as usize) <= n && nums[(nums[i] - 1) as usize] != nums[i] {
            let j = (nums[i] - 1) as usize;
            nums.swap(i, j);
        }
    }
    for i in 0..n {
        if nums[i] != (i + 1) as i32 {
            return (i + 1) as i32;
        }
    }
    (n + 1) as i32
}`,
    explanation: [
      "ایده کلیدی: جواب حتماً در بازه ۱ تا n+1 است؛ پس آرایه را طوری مرتب می‌کنیم که عدد v در خانه v-1 بنشیند — هر عدد درست‌جاش را با swap جایگزین می‌کنیم.",
      "حلقه while با شرط nums[j] != nums[i] می‌چرخد تا از چرخه بی‌پایان وقتی مقدار تکراری است فرار کند؛ پاسخ اولین خانه‌ای است که index+1 در آن نیست.",
      "زمان کل O(n) است چون هر swap یک عدد را در جای نهایی‌اش می‌نشاند و بیش از n swap رخ نمی‌دهد.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "minimum-window-substring",
    number: 76,
    title: "Minimum Window Substring",
    fa: "کوچک‌ترین پنجره رشته",
    difficulty: "hard",
    topics: ["رشته", "پنجره لغزان"],
    statement: [
      "دو رشته s و t داده شده؛ کوچک‌ترین زیررشته پیوسته از s که همه کاراکترهای t (با تکرار) را داشته باشد برگردانید. اگر نیست، رشته خالی بدهید.",
    ],
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "aa"', output: '""' },
    ],
    signature: "fn min_window(s: String, t: String) -> String",
    solution: `pub fn min_window(s: String, t: String) -> String {
    let sb = s.as_bytes();
    let mut need = [0i32; 128];
    for &b in t.as_bytes() {
        need[b as usize] += 1;
    }
    let mut missing = t.len() as i32;
    let mut window = [0i32; 128];
    let (mut lo, mut best, mut best_lo) = (0usize, usize::MAX, 0usize);
    for (hi, &c) in sb.iter().enumerate() {
        let c = c as usize;
        window[c] += 1;
        if window[c] <= need[c] {
            missing -= 1;
        }
        while missing == 0 {
            if hi - lo + 1 < best {
                best = hi - lo + 1;
                best_lo = lo;
            }
            let l = sb[lo] as usize;
            window[l] -= 1;
            if window[l] < need[l] {
                missing += 1;
            }
            lo += 1;
        }
    }
    if best == usize::MAX {
        String::new()
    } else {
        String::from_utf8_lossy(&sb[best_lo..best_lo + best]).into_owned()
    }
}`,
    explanation: [
      "متغیر missing شمارش کاراکترهای موردنیازی است که هنوز در پنجره نیستند؛ وقتی صفر شود پنجره معتبر است و مرز چپ تا جایی که می‌شود جمع می‌شود تا کوچک‌ترین پنجره معتبر در هر راست‌به‌چپ ثبت شود.",
      "شمارش‌ها در دو آرایه ثابت ۱۲۸تایی نگه داشته می‌شوند (الفبای بایت‌ها) و شرط تازگیِ مصرف با window[c] <= need[c] تشخیص داده می‌شود تا تکرارهای اضافی missing را خراب نکنند.",
      "پنجره هرگز عقب برنمی‌گردد؛ هر کاراکتر یک بار وارد و یک بار خارج می‌شود و همین پیچیدگی را O(n) می‌کند.",
    ],
    timeComplexity: "O(|s| + |t|)",
    spaceComplexity: "O(1) — دو آرایه ثابت",
  },
];
