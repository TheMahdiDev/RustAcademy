import type { LeetCodeProblem } from "@/data/types";

/** مسأله‌های آسان به سبک LeetCode — راه‌حل‌ها با کامپایلر Rust تست شده‌اند */
export const lcEasy: LeetCodeProblem[] = [
  {
    slug: "two-sum",
    number: 1,
    title: "Two Sum",
    fa: "جمع دو عدد",
    difficulty: "easy",
    topics: ["آرایه", "جدول هش"],
    statement: [
      "آرایه‌ای از اعداد صحیح و یک عدد هدف داده شده است. باید ایندکس‌های دو عددی را پیدا کنید که جمعشان دقیقاً برابر هدف باشد.",
      "تضمین شده که دقیقاً یک پاسخ معتبر وجود دارد و نمی‌توانید یک عنصر را دو بار مصرف کنید. ترتیب ایندکس‌ها در خروجی اهمیت ندارد.",
    ],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", note: "چون nums[0] + nums[1] = 9" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
      { input: "nums = [3,3], target = 6", output: "[0,1]" },
    ],
    signature: "fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32>",
    solution: `use std::collections::HashMap;

pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
    let mut seen: HashMap<i32, usize> = HashMap::new();
    for (i, &x) in nums.iter().enumerate() {
        if let Some(&j) = seen.get(&(target - x)) {
            return vec![j as i32, i as i32];
        }
        seen.insert(x, i);
    }
    vec![]
}`,
    explanation: [
      "به‌جای جست‌وجوی دوحلقه‌ای O(n²)، برای هر عنصر فقط می‌پرسیم: «مکملش (هدف منهای این عدد) قبلاً دیده‌ام؟». جدول هش این پرسش را در O(1) جواب می‌دهد.",
      "عنصر را بعد از بررسی مکملش در جدول می‌گذاریم تا از استفاده دوباره همان عنصر جلوگیری شود؛ به این ترتیب اولین پاسخ پیدا‌شده همان پاسخ یکتای مسئله است.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "valid-parentheses",
    number: 20,
    title: "Valid Parentheses",
    fa: "پرانتزهای معتبر",
    difficulty: "easy",
    topics: ["رشته", "پشته"],
    statement: [
      "رشته‌ای فقط از کاراکترهای '(', ')', '{', '}', '[' و ']' داده شده است. باید بگویید ترتیب بسته‌شدن پرانتزها درست است یا نه.",
      "رشته معتبر است وقتی هر پرانتز باز با همان نوع پرانتزِ بسته شده و به‌ترتیب درست بسته شود.",
    ],
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "([)]"', output: "false", note: "ترتیب بسته‌شدن رعایت نشده" },
      { input: 's = "{[]}"', output: "true" },
    ],
    signature: "fn is_valid(s: String) -> bool",
    solution: `pub fn is_valid(s: String) -> bool {
    let mut stack = Vec::new();
    for c in s.chars() {
        match c {
            '(' => stack.push(')'),
            '[' => stack.push(']'),
            '{' => stack.push('}'),
            ')' | ']' | '}' => {
                if stack.pop() != Some(c) {
                    return false;
                }
            }
            _ => return false,
        }
    }
    stack.is_empty()
}`,
    explanation: [
      "الگوی کلاسیک پشته: هر پرانتز باز، انتظارِ بسته‌شدن همان نوع را روی پشته می‌گذارد. هر پرانتز بسته باید دقیقاً بالای پشته را مطابق انتظارش بردارد.",
      "اگر pop روی پشته خالی None برگرداند یا نوعش نخواند، رشته نامعتبر است. در انتها هم پشته باید خالی باشد تا پرانتزِ بی‌جفت نمانده باشد.",
      "خوش‌اقبال‌تر از آن، در راست نتیجه pop خودش Option<char> است و با Some(c) مقایسه می‌شود؛ همان مقایسه‌ای که در C باید دو حالت «خالی» و «نابرابر» را جدا می‌نوشت.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "contains-duplicate",
    number: 217,
    title: "Contains Duplicate",
    fa: "وجود مقدار تکراری",
    difficulty: "easy",
    topics: ["آرایه", "جدول هش"],
    statement: [
      "آرایه‌ای از اعداد صحیح داده شده؛ اگر هر مقداری دست‌کم دو بار دیده شود true و در غیر این صورت false برگردانید.",
    ],
    examples: [
      { input: "nums = [1,2,3,1]", output: "true" },
      { input: "nums = [1,2,3]", output: "false" },
    ],
    signature: "fn contains_duplicate(nums: Vec<i32>) -> bool",
    solution: `use std::collections::HashSet;

pub fn contains_duplicate(nums: Vec<i32>) -> bool {
    let mut seen = HashSet::new();
    for &x in &nums {
        if !seen.insert(x) {
            return true;
        }
    }
    false
}`,
    explanation: [
      "متد insert روی HashSet یک bool برمی‌گرداند که نشان می‌دهد مقدار جدید بود یا قبلاً موجود. پس تنها کافی است اولین insert ناموفق را ببینیم.",
      "راه‌حل یک‌خطی دیگر هم تبدیل آرایه به HashSet و مقایسه طول‌ها است، اما این نسخه به‌محض دیدن تکرار متوقف می‌شود و معمولاً کار کمتری می‌کند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  {
    slug: "valid-anagram",
    number: 242,
    title: "Valid Anagram",
    fa: "واگرد معتبر",
    difficulty: "easy",
    topics: ["رشته", "شمارش"],
    statement: [
      "دو رشته از حروف کوچک انگلیسی داده شده؛ بگویید آیا می‌توان با جابه‌جایی حروفِ رشته اول، رشته دوم را ساخت.",
    ],
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true" },
      { input: 's = "rat", t = "car"', output: "false" },
    ],
    signature: "fn is_anagram(s: String, t: String) -> bool",
    solution: `pub fn is_anagram(s: String, t: String) -> bool {
    let mut cnt = [0i32; 26];
    for b in s.bytes() {
        cnt[(b - b'a') as usize] += 1;
    }
    for b in t.bytes() {
        cnt[(b - b'a') as usize] -= 1;
    }
    cnt.iter().all(|&c| c == 0)
}`,
    explanation: [
      "چون فقط ۲۶ حرف کوچک داریم، یک آرایه ثابت ۲۶تایی شمارنده کافی است و نیازی به HashMap نیست — حافظه ثابت و سریع‌تر.",
      "حروف رشته اول شمرده و از رشته دوم کم می‌شود؛ اگر در پایان همه شمارنده‌ها صفر باشند، دو رشته واگرد یکدیگرند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "best-time-buy-sell-stock",
    number: 121,
    title: "Best Time to Buy and Sell Stock",
    fa: "بهترین زمان خرید و فروش سهام",
    difficulty: "easy",
    topics: ["آرایه", "یک‌بوردی"],
    statement: [
      "آرایه‌ای که عضو iاُم آن قیمت سهم در روز i است داده شده. می‌خواهید یک روز بخرید و در روزی بعدی بفروشید تا بیشترین سود را ببرید.",
      "اگر هیچ ترتیبی سود نداد، صفر برگردانید (یعنی اصلاً معامله نکنید).",
    ],
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", note: "خرید در ۱ و فروش در ۶" },
      { input: "prices = [7,6,4,3,1]", output: "0" },
    ],
    signature: "fn max_profit(prices: Vec<i32>) -> i32",
    solution: `pub fn max_profit(prices: Vec<i32>) -> i32 {
    let mut min = i32::MAX;
    let mut best = 0;
    for &p in &prices {
        min = min.min(p);
        best = best.max(p - min);
    }
    best
}`,
    explanation: [
      "برای هر روز، بهترین خرید ممکن کمترین قیمت قبل از آن روز است. پس در یک پیمایش، کمترین قیمت دیده‌شده (min) را نگه می‌داریم و سود فروش در روزِ امروز را با آن می‌سنجیم.",
      "متدهای min و max در راست به‌جای بلوک‌های if خواناترند و کد را به یک فرم ریاضیِ تمیز تبدیل می‌کنند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "merge-two-sorted-lists",
    number: 21,
    title: "Merge Two Sorted Lists",
    fa: "ادغام دو لیست مرتب",
    difficulty: "easy",
    topics: ["لیست پیوندی", "بازگشت"],
    statement: [
      "دو لیست پیوندی مرتب صعودی داده شده. آن‌ها را با به‌هم‌چسباندن گره‌های موجود به یک لیست مرتب واحد ادغام کنید.",
    ],
    examples: [
      { input: "[1,2,4] و [1,3,4]", output: "[1,1,2,3,4,4]" },
      { input: "[] و []", output: "[]" },
    ],
    signature: "fn merge_two_lists(l1: Option<Box<ListNode>>, l2: Option<Box<ListNode>>) -> Option<Box<ListNode>>",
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

pub fn merge_two_lists(
    l1: Option<Box<ListNode>>,
    l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    match (l1, l2) {
        (None, None) => None,
        (Some(n), None) => Some(n),
        (None, Some(n)) => Some(n),
        (Some(mut a), Some(mut b)) => {
            if a.val <= b.val {
                a.next = merge_two_lists(a.next, Some(b));
                Some(a)
            } else {
                b.next = merge_two_lists(Some(a), b.next);
                Some(b)
            }
        }
    }
}`,
    explanation: [
      "در راست، Option<Box<ListNode>> دقیقاً معادل «اشاره‌گر nullable» است و کامپایلر خالی‌بودن را از ما نمی‌گذارد نادیده بگیریم.",
      "تطبیق الگو روی چهار حالتِ دو لیست کد را خودمستند می‌کند: اگر یکی خالی بود دیگری جواب است؛ در غیر این صورت گره کوچک‌تر را برمی‌داریم و ادامه‌اش را با بازگشت ادغام می‌کنیم.",
      "کمکی‌های to_list و from_list فقط برای ساخت و خواندن لیست در تست‌ها هستند و بخشی از الگوریتم نیستند.",
    ],
    timeComplexity: "O(n + m)",
    spaceComplexity: "O(n + m) به‌خاطر پشته بازگشت",
  },
  {
    slug: "reverse-linked-list",
    number: 206,
    title: "Reverse Linked List",
    fa: "برعکس‌کردن لیست پیوندی",
    difficulty: "easy",
    topics: ["لیست پیوندی", "دو اشاره‌گر"],
    statement: [
      "سرِ یک لیست پیوندی یک‌طرفه داده شده؛ لیست را با تغییر جهت گره‌ها برعکس کنید و سر جدید را برگردانید.",
    ],
    examples: [
      { input: "[1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "[]", output: "[]" },
    ],
    signature: "fn reverse_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>>",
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

pub fn reverse_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    let mut prev: Option<Box<ListNode>> = None;
    let mut cur = head;
    while let Some(mut node) = cur {
        cur = node.next.take();
        node.next = prev;
        prev = Some(node);
    }
    prev
}`,
    explanation: [
      "سه اشاره‌گر کلاسیک prev و cur و گره فعلی: هر بار next گره فعلی را با take برمی‌داریم (و گره را از لیست قدیمی جدا می‌کنیم)، جهت را معکوس و گره را به لیست جدید می‌چسبانیم.",
      "متد take روی Option مقدار داخل را برمی‌دارد و جای آن None می‌گذارد؛ همین چیزی است که جابه‌جایی مالکیت Box را بدون خطای قرض‌گیری ممکن می‌کند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "binary-search",
    number: 704,
    title: "Binary Search",
    fa: "جست‌وجوی دودویی",
    difficulty: "easy",
    topics: ["آرایه", "جست‌وجو"],
    statement: [
      "آرایه مرتب صعودی از اعداد صحیح متمایز و عدد هدف داده شده. ایندکس هدف را برگردانید؛ اگر نبود ‎-1‎ بدهید.",
      "الگوریتم باید در زمان O(log n) اجرا شود.",
    ],
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" },
    ],
    signature: "fn search(nums: Vec<i32>, target: i32) -> i32",
    solution: `pub fn search(nums: Vec<i32>, target: i32) -> i32 {
    let (mut lo, mut hi) = (0i32, nums.len() as i32 - 1);
    while lo <= hi {
        let mid = lo + (hi - lo) / 2;
        let m = mid as usize;
        if nums[m] == target {
            return mid;
        }
        if nums[m] < target {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    -1
}`,
    explanation: [
      "محاسبه میانه به‌صورت lo + (hi - lo) / 2 به‌جای (lo + hi) / 2 از سرریز عددی وقتی دو مرز بزرگ‌اند جلوگیری می‌کند — نکته‌ای که در C و جاوا کلاسیک است و در راست هم عادت درستی است.",
      "چون ایندکس‌ها در i32 نگه داشته شده‌اند، هنگام ایندکس‌کردن آرایه باید به usize تبدیل شوند؛ دقیقاً همان جایی که راست تفاوت نوع‌ها را جدی می‌گیرد.",
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "climbing-stairs",
    number: 70,
    title: "Climbing Stairs",
    fa: " بالا رفتن از پله‌ها",
    difficulty: "easy",
    topics: ["برنامه‌نویسی پویا"],
    statement: [
      "برای بالا رفتن از n پله، هر بار می‌توانید ۱ یا ۲ پله بردارید. چند راه متمایز برای رسیدن به بالا وجود دارد؟",
    ],
    examples: [
      { input: "n = 2", output: "2", note: "۱+۱ و ۲" },
      { input: "n = 3", output: "3" },
      { input: "n = 5", output: "8" },
    ],
    signature: "fn climb_stairs(n: i32) -> i32",
    solution: `pub fn climb_stairs(n: i32) -> i32 {
    let (mut a, mut b) = (1, 1);
    for _ in 2..=n {
        let c = a + b;
        a = b;
        b = c;
    }
    b
}`,
    explanation: [
      "راه‌های رسیدن به پله n جمعِ راه‌های پله n-1 (قدم آخر ۱تایی) و پله n-2 (قدم آخر ۲تایی) است؛ یعنی دنباله فیبوناچی با شروع ۱ و ۱.",
      "چون به دو حالت قبل نیاز داریم، دو متغیر کافی است و آرایه dp لازم نیست — همان الگوی «بهینه‌سازی حافظه» که در همه مسأله‌های dp خطی دیده می‌شود.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "maximum-subarray",
    number: 53,
    title: "Maximum Subarray",
    fa: "بزرگ‌ترین زیرآرایه",
    difficulty: "easy",
    topics: ["آرایه", "برنامه‌نویسی پویا"],
    statement: [
      "زیرآرایه پیوسته‌ای با بزرگ‌ترین جمع را در آرایه اعداد صحیح (مثبت و منفی) پیدا کنید و جمع آن را برگردانید.",
    ],
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", note: "زیرآرایه [4,-1,2,1]" },
      { input: "nums = [1]", output: "1" },
      { input: "nums = [-1]", output: "-1" },
    ],
    signature: "fn max_sub_array(nums: Vec<i32>) -> i32",
    solution: `pub fn max_sub_array(nums: Vec<i32>) -> i32 {
    let mut best = nums[0];
    let mut cur = nums[0];
    for &x in nums.iter().skip(1) {
        cur = cur.max(0) + x;
        best = best.max(cur);
    }
    best
}`,
    explanation: [
      "الگوریتم کِین: در هر گام می‌پرسیم «جمعی که تا دیروز انباشته شده اگر منفی است، بهتر است دورش بریزم؟». پس cur.max(0) + x یعنی یا ادامه زیرآرایه قبلی یا شروع تازه از همین عدد.",
      "مقدار cur همیشه بهترین زیرآرایه‌ای است که دقیقاً در همین خانه تمام می‌شود و best از میان آن‌ها بیشینه را نگه می‌دارد؛ شروع مقداردهی از nums[0] حالت همه‌منفی را هم درست می‌کند.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "palindrome-number",
    number: 9,
    title: "Palindrome Number",
    fa: "عدد متقارن",
    difficulty: "easy",
    topics: ["ریاضی"],
    statement: [
      "بدون تبدیل به رشته، بگویید عدد صحیح داده‌شده از هر دو سو یکسان خوانده می‌شود یا نه. اعداد منفی متقارن نیستند.",
    ],
    examples: [
      { input: "x = 121", output: "true" },
      { input: "x = -121", output: "false", note: "برعکسش 121- می‌شود" },
      { input: "x = 10", output: "false" },
    ],
    signature: "fn is_palindrome(x: i32) -> bool",
    solution: `pub fn is_palindrome(x: i32) -> bool {
    if x < 0 || (x % 10 == 0 && x != 0) {
        return false;
    }
    let mut n = x;
    let mut rev = 0;
    while n > rev {
        rev = rev * 10 + n % 10;
        n /= 10;
    }
    n == rev || n == rev / 10
}`,
    explanation: [
      "ترفند نیم‌وارونه: فقط نیمه دوم عدد را وارونه می‌سازیم و حلقه وقتی متوقف می‌شود که بخش ساخته‌شده از باقی‌مانده بزرگ‌تر شود — بدون ریسک سرریزِ وارونه‌سازی کامل.",
      "برای طول زوج باید دو نیم برابر باشند و برای طول فرد، رقم میانی در rev اضافه است و با rev / 10 حذفش می‌کنیم.",
      "رد کردن مضارب ۱۰ (به‌جز خود صفر) لازم است چون وارونه‌شان رقم ابتدایی صفر دارد و نمی‌توانند متقارن باشند.",
    ],
    timeComplexity: "O(log₁₀ x)",
    spaceComplexity: "O(1)",
  },
  {
    slug: "longest-common-prefix",
    number: 14,
    title: "Longest Common Prefix",
    fa: "بلندترین پیشوند مشترک",
    difficulty: "easy",
    topics: ["رشته"],
    statement: [
      "آرایه‌ای از رشته‌ها داده شده؛ بلندترین پیشوندی که در همه رشته‌ها مشترک است را برگردانید. اگر پیشوند مشترکی نیست، رشته خالی بدهید.",
    ],
    examples: [
      { input: '["flower","flow","flight"]', output: '"fl"' },
      { input: '["dog","racecar","car"]', output: '""' },
    ],
    signature: "fn longest_common_prefix(strs: Vec<String>) -> String",
    solution: `pub fn longest_common_prefix(strs: Vec<String>) -> String {
    let mut res = String::new();
    let first = &strs[0];
    for (i, c) in first.chars().enumerate() {
        for s in &strs {
            if s.chars().nth(i) != Some(c) {
                return res;
            }
        }
        res.push(c);
    }
    res
}`,
    explanation: [
      "پیمایش عمودی: کاراکتر iاُم رشته اول را با همه رشته‌ها می‌سنجیم؛ اولین ناهماهنگی، جواب تا همان‌جا است.",
      "chars().nth(i) در راست پیمایشگر را از صفر می‌شمارد؛ برای رشته‌های طولانی بهتر است هر رشته را یک‌بار به بردار کاراکتر تبدیل کنید، اما برای این مسئله با داده‌های کوچک همین نسخه روشن‌تر است.",
    ],
    timeComplexity: "O(S) که S مجموع طول رشته‌هاست",
    spaceComplexity: "O(1) بدون احتساب خروجی",
  },
];
