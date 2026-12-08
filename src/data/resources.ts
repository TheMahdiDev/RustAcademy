import type { Resource } from "@/data/types";

/**
 * منابع منتخب اکوسیستم راست — برگرفته از فهرست‌های awesome-rust و awesome-cargo در گیت‌هاب.
 * آدرس‌ها واقعی و پایدارند؛ تعداد ستاره‌ها تقریبی است و فقط برای حس مقیاس آورده شده.
 */

export const resources: Resource[] = [

  // ── یادگیری و مرجع ──
  {
    name: "The Rust Book",
    desc: "کتاب رسمی زبان راست و نقطه شروع تقریباً همه Rustacean ها؛ مالکیت، borrowing، lifetimes، trait ها و concurrency را فصل‌به‌فصل و با مثال‌های کامپایل‌شدنی آموزش می‌دهد.",
    url: "https://doc.rust-lang.org/book", category: "یادگیری و مرجع",
    tags: ["official", "tutorial", "fundamentals"],
  },
  {
    name: "Rust by Example",
    desc: "یادگیری راست از راه مثال: برای هر مفهومی از closures و generics تا error handling یک snippet کوچک و قابل اجرا وجود دارد که می‌توانید در همین صفحه مرورگر ویرایش و اجرایش کنید.",
    url: "https://doc.rust-lang.org/rust-by-example", category: "یادگیری و مرجع",
    tags: ["official", "examples", "interactive"],
  },
  {
    name: "Rustlings",
    desc: "تمرین‌های رسمی تیم راست؛ صدها تمرین کوچک و خراب‌شده که با rustlings run در ترمینال باید درست‌شان کنید تا مفاهیم هر فصل عملاً جا بیفتد.",
    url: "https://github.com/rust-lang/rustlings", category: "یادگیری و مرجع",
    stars: "28k+", tags: ["official", "exercises", "interactive"],
  },
  {
    name: "Rust Reference",
    desc: "مرجع رسمی و دقیق خودِ زبان؛ معنای دقیق مالکیت، قواعد coercion، تعریف lifetimes و رفتار ماکروها را با جزئیات کامل مشخص می‌کند و پاسخ نهایی مناقشه‌های زبانی همین‌جاست.",
    url: "https://doc.rust-lang.org/reference", category: "یادگیری و مرجع",
    tags: ["official", "reference", "spec"],
  },
  {
    name: "The Rustonomicon",
    desc: "کتاب رسمی دنیای unsafe راست؛ درباره raw pointer ها، لایه‌بندی داده در حافظه و قواعد aliasing صحبت می‌کند و برای نوشتن FFI، allocator یا کتابخانه سطح پایین ضروری است.",
    url: "https://doc.rust-lang.org/nomicon", category: "یادگیری و مرجع",
    tags: ["official", "unsafe", "advanced"],
  },
  {
    name: "std documentation",
    desc: "مستندات رسمی کتابخانه استاندارد؛ مرجع روزمره برای Vec، HashMap، Option، Result، iterator ها و ماژول‌هایی مثل io و net — با دستور rustup doc نسخه آفلاین هم در دسترس است.",
    url: "https://doc.rust-lang.org/std", category: "یادگیری و مرجع",
    tags: ["official", "std", "api"],
  },
  {
    name: "Comprehensive Rust",
    desc: "دوره چندروزه گوگل که درون خودِ شرکت برای آماده‌سازی مهندسانش ساخته شده؛ اسلاید و تمرین کامل دارد، به ده‌ها زبان ترجمه شده و یکی از سریع‌ترین مسیرهای صفر تا کار است.",
    url: "https://github.com/google/comprehensive-rust", category: "یادگیری و مرجع",
    stars: "29k+", tags: ["course", "google", "multilingual"],
  },
  {
    name: "Rust for Rustaceans",
    desc: "کتاب Jon Gjengset برای کسانی که مبانی را بلدند؛ سیستم trait، مدل مالکیت و زیربنای async را از پشت صحنه توضیح می‌دهد و پل استاندارد رسیدن به سطح متخصص است.",
    url: "https://rust-for-rustaceans.com", category: "یادگیری و مرجع",
    tags: ["book", "intermediate", "deep-dive"],
  },
  {
    name: "Learn Rust",
    desc: "مخزن رسمی بخش Learn در سایت rust-lang.org؛ نقطه ورود به نقشه کامل منابع آموزشی رسمی، از کتاب و تمرین‌ها تا دوره‌های ویدیویی و مستندات دامنه‌محور.",
    url: "https://github.com/rust-lang/learn", category: "یادگیری و مرجع",
    tags: ["official", "portal", "resources"],
  },

  // ── وب و API ──
  {
    name: "axum",
    desc: "فریم‌ورک وب تیم tokio با روتر type-safe و extractor های ارگونومیک؛ به‌دلیل هم‌خوانی کامل با اکوسیستم tower، عملاً انتخاب پیش‌فرض سرویس‌های HTTP جدید در راست شده است.",
    url: "https://github.com/tokio-rs/axum", category: "وب و API",
    stars: "20k+", tags: ["web", "http", "rest"],
  },
  {
    name: "actix-web",
    desc: "از قدیمی‌ترین و سریع‌ترین فریم‌ورک‌های وب راست که سال‌ها صدر بنچمارک TechEmpower را در اختیار داشته؛ اکوسیستم بالغی از middleware، websocket و TLS برای سرویس‌های پرترافیک دارد.",
    url: "https://github.com/actix/actix-web", category: "وب و API",
    stars: "22k+", tags: ["web", "http", "performance"],
  },
  {
    name: "Rocket",
    desc: "فریم‌ورکی که راحتی و type safety را هم‌زمان هدف گرفته؛ با ماکروهایی مثل #[get] و #[derive(FromForm)] نوشتن روت‌ها شبیه نوشتن تابع معمولی می‌شود و خطاها در زمان کامپایل ظاهر می‌شوند.",
    url: "https://github.com/rwf2/Rocket", category: "وب و API",
    stars: "25k+", tags: ["web", "http", "ergonomic"],
  },
  {
    name: "warp",
    desc: "وب‌سرور composable ساخته‌شده روی hyper که API آن بر پایه ترکیب فیلترهاست؛ مسیردهی، احراز هویت و پاسخ‌ها را از فیلترهای کوچک و قابل استفاده مجدد می‌سازید.",
    url: "https://github.com/seanmonstar/warp", category: "وب و API",
    stars: "7k+", tags: ["web", "http", "filters"],
  },
  {
    name: "salvo",
    desc: "فریم‌ورک وب کامل با سیستم middleware منعطف و پشتیبانی داخلی از OpenAPI، HTTP/2 و WebSocket؛ مستندات تمیز و توسعه پرشتاب آن را به گزینه‌ای جدی برای پروژه‌های تازه تبدیل کرده است.",
    url: "https://github.com/salvo-rs/salvo", category: "وب و API",
    stars: "4k+", tags: ["web", "http", "openapi"],
  },
  {
    name: "tower",
    desc: "مجموعه Service و Layer های استاندارد برای ساخت middleware مثل retry، timeout، rate limit و load balancing؛ لایه مشترک axum و tonic و ستون فقرات معماری سرویس‌های شبکه در راست.",
    url: "https://github.com/tower-rs/tower", category: "وب و API",
    stars: "3k+", tags: ["middleware", "service", "abstraction"],
  },
  {
    name: "tonic",
    desc: "پیاده‌سازی gRPC برای راست روی transport خودِ hyper؛ کد کلاینت و سرور را از فایل‌های proto تولید می‌کند و با streaming دوطرفه و کارایی بالا، انتخاب استاندارد معماری microservice است.",
    url: "https://github.com/hyperium/tonic", category: "وب و API",
    stars: "10k+", tags: ["grpc", "rpc", "protobuf"],
  },
  {
    name: "reqwest",
    desc: "کلاینت HTTP استاندارد اکوسیستم؛ API ساده با پشتیبانی کامل از async، cookie، redirect و deserialize مستقیم JSON — برای هر فراخوانی سرویس خارجی اولین انتخاب است.",
    url: "https://github.com/seanmonstar/reqwest", category: "وب و API",
    stars: "10k+", tags: ["http", "client", "async"],
  },

  // ── CLI و ترمینال ──
  {
    name: "clap",
    desc: "پارسر استاندارد آرگومان‌های خط فرمان؛ با derive کردن روی struct، flag ها و subcommand ها را تعریف می‌کنید و help، اعتبارسنجی و shell completion خودکار می‌گیرید.",
    url: "https://github.com/clap-rs/clap", category: "CLI و ترمینال",
    stars: "14k+", tags: ["cli", "args", "derive"],
  },
  {
    name: "ratatui",
    desc: "فریم‌ورک ساخت رابط‌های متنی ترمینال با سیستم ویدجت، layout و مدیریت state؛ ادامه پروژه tui-rs که ابزارهایی مثل gitui و yazi با آن ساخته شده‌اند.",
    url: "https://github.com/ratatui/ratatui", category: "CLI و ترمینال",
    stars: "13k+", tags: ["tui", "terminal", "ui"],
  },
  {
    name: "crossterm",
    desc: "لایه سطح پایین و مستقل از پلتفرم برای کنترل ترمینال: رویدادهای کیبورد و ماوس، رنگ، جابه‌جایی مکانما و حالت raw؛ بک‌اند پیش‌فرض ratatui و بسیاری از ابزارهای ترمینال است.",
    url: "https://github.com/crossterm-rs/crossterm", category: "CLI و ترمینال",
    stars: "3k+", tags: ["terminal", "tui", "cross-platform"],
  },
  {
    name: "dialoguer",
    desc: "کامپوننت‌های تعاملی ترمینال مثل select، checkbox، input و confirm؛ برای پرسیدن سؤال از کاربر به سبک ابزارهای مدرن مثل npm init استفاده می‌شود.",
    url: "https://github.com/console-rs/dialoguer", category: "CLI و ترمینال",
    stars: "2k+", tags: ["cli", "prompt", "interactive"],
  },
  {
    name: "indicatif",
    desc: "کتابخانه نوار پیشرفت و spinner برای CLI ها؛ ProgressBar، MultiProgress و template های قابل‌تنظیم دارد و با iterator ها به‌سادگی یکپارچه می‌شود.",
    url: "https://github.com/console-rs/indicatif", category: "CLI و ترمینال",
    stars: "3k+", tags: ["cli", "progress", "ui"],
  },
  {
    name: "console",
    desc: "کتابخانه پایه برای کار با ترمینال: تشخیص قابلیت‌های ترمینال، رنگ، یونیکد و ورودی بدون buffer؛ هسته مشترکی که dialoguer و indicatif روی آن ساخته شده‌اند.",
    url: "https://github.com/console-rs/console", category: "CLI و ترمینال",
    stars: "2k+", tags: ["terminal", "style", "core"],
  },
  {
    name: "inquire",
    desc: "کتابخانه پرامپت تعاملی مبتنی بر crossterm؛ علاوه بر select و input، چیزهایی مثل multi-select با فیلتر زنده و date picker هم دارد.",
    url: "https://github.com/mikaelmello/inquire", category: "CLI و ترمینال",
    stars: "2k+", tags: ["cli", "prompt", "forms"],
  },

  // ── داده و سریالایزیشن ──
  {
    name: "serde",
    desc: "فریم‌ورک بنیادی سریالایزیشن در راست؛ یک بار Serialize و Deserialize را روی struct هایتان derive می‌کنید و همان داده بین JSON، YAML، TOML و ده‌ها فرمت دیگر جابه‌جا می‌شود.",
    url: "https://github.com/serde-rs/serde", category: "داده و سریالایزیشن",
    stars: "9k+", tags: ["serialization", "derive", "core"],
  },
  {
    name: "serde_json",
    desc: "پیاده‌سازی JSON روی serde و یکی از پرکاربردترین کریت‌های کل crates.io؛ پارسر سریع با پشتیبانی از Value پویا، streaming و مقاومت در برابر داده بدشکل.",
    url: "https://github.com/serde-rs/json", category: "داده و سریالایزیشن",
    stars: "5k+", tags: ["json", "serialization", "parser"],
  },
  {
    name: "ron",
    desc: "فرمت Rusty Object Notation؛ خوانایی JSON با سینتکس راست‌گونه و پشتیبانی از struct، enum و Option — برای فایل‌های تنظیمات و asset بازی‌ها (مثل Bevy) محبوب شده است.",
    url: "https://github.com/ron-rs/ron", category: "داده و سریالایزیشن",
    stars: "3k+", tags: ["serialization", "config", "format"],
  },
  {
    name: "csv",
    desc: "پارسر و رایتر CSV سریع با پشتیبانی از delimiter دلخواه، quoting و deserialize مستقیم به struct با serde؛ در برابر فایل‌های بدشکل مقاوم است و استاندارد کار با داده جدولی محسوب می‌شود.",
    url: "https://github.com/BurntSushi/rust-csv", category: "داده و سریالایزیشن",
    stars: "2k+", tags: ["csv", "data", "parsing"],
  },
  {
    name: "polars",
    desc: "کتابخانه DataFrame نوشته‌شده با راست و رقیب جدی pandas؛ با lazy evaluation، اجرای موازی روی همه هسته‌ها و پشتیبانی بومی Parquet و Arrow، تحلیل داده روی حجم‌های بزرگ ممکن می‌شود.",
    url: "https://github.com/pola-rs/polars", category: "داده و سریالایزیشن",
    stars: "30k+", tags: ["dataframe", "data-science", "performance"],
  },
  {
    name: "arrow-rs",
    desc: "پیاده‌سازی رسمی Apache Arrow در راست؛ فرمت ستونی مشترک حافظه که زبان تبادل داده میان polars، موتورهای SQL و سیستم‌های داده‌ای مدرن امروزی است.",
    url: "https://github.com/apache/arrow-rs", category: "داده و سریالایزیشن",
    stars: "2k+", tags: ["arrow", "columnar", "data"],
  },

  // ── async و ران‌تایم ──
  {
    name: "tokio",
    desc: "رن‌تایم async استاندارد راست با scheduler چندنخرفه، تایمر، IO شبکه و فایل و کانال‌های ارتباطی؛ تقریباً همه فریم‌ورک‌های وب و کلاینت‌های async اکوسیستم روی آن بنا شده‌اند.",
    url: "https://github.com/tokio-rs/tokio", category: "async و ران‌تایم",
    stars: "28k+", tags: ["async", "runtime", "core"],
  },
  {
    name: "async-std",
    desc: "رن‌تایمی که API خود را روی الگوی کتابخانه استاندارد مدل کرده؛ یعنی همان fs و net ولی به‌صورت async — گزینه تاریخی و ساده در مقابل tokio.",
    url: "https://github.com/async-rs/async-std", category: "async و ران‌تایم",
    stars: "4k+", tags: ["async", "runtime", "std"],
  },
  {
    name: "smol",
    desc: "رن‌تایم مینیمال که در چند هزار خط کد کل نیازهای async را پوشش می‌دهد؛ کامپوننت‌های مستقلش مثل async-io و async-net برای درک سازوکار رن‌تایم‌ها و پروژه‌های سبک عالی‌اند.",
    url: "https://github.com/smol-rs/smol", category: "async و ران‌تایم",
    stars: "4k+", tags: ["async", "runtime", "minimal"],
  },
  {
    name: "futures",
    desc: "کتابخانه رسمی trait های Future و Stream به‌همراه کامبیناتورها و ابزارهای کمکی؛ قرارداد مشترکی که همه رن‌تایم‌ها و کتابخانه‌های async راست روی آن توافق دارند.",
    url: "https://github.com/rust-lang/futures-rs", category: "async و ران‌تایم",
    stars: "5k+", tags: ["async", "futures", "core"],
  },
  {
    name: "hyper",
    desc: "پیاده‌سازی سطح پایین HTTP/1 و HTTP/2 با کارایی بالا؛ زیربنای reqwest، axum و tonic و یکی از پراستفاده‌ترین کامپوننت‌های HTTP در کل دنیای نرم‌افزار.",
    url: "https://github.com/hyperium/hyper", category: "async و ران‌تایم",
    stars: "15k+", tags: ["http", "server", "client"],
  },

  // ── دیتابیس و ذخیره‌سازی ──
  {
    name: "sqlx",
    desc: "درایور async مستقیم برای PostgreSQL، MySQL و SQLite با بررسی کوئری در زمان کامپایل؛ چون ORM نیست، SQL خام می‌نویسید ولی کامپایلر درستی کوئری و ستون‌ها را تضمین می‌کند.",
    url: "https://github.com/launchbadge/sqlx", category: "دیتابیس و ذخیره‌سازی",
    stars: "14k+", tags: ["database", "sql", "async"],
  },
  {
    name: "diesel",
    desc: "قدیمی‌ترین و کامل‌ترین ORM راست با mapping کاملاً type-safe؛ کوئری‌ها به زبان DSL داخل راست ساخته می‌شوند و کوچک‌ترین ناهمخوانی با اسکیما در زمان کامپایل گرفته می‌شود.",
    url: "https://github.com/diesel-rs/diesel", category: "دیتابیس و ذخیره‌سازی",
    stars: "13k+", tags: ["orm", "database", "sql"],
  },
  {
    name: "sea-orm",
    desc: "ORM پویا و async ساخته‌شده روی sqlx؛ روابط بین جدول‌ها، migration و پشتیبانی از چند دیتابیس را دارد و برای کسانی که از ActiveRecord یا TypeORM می‌آیند تجربه‌ای آشناست.",
    url: "https://github.com/SeaQL/sea-orm", category: "دیتابیس و ذخیره‌سازی",
    stars: "8k+", tags: ["orm", "database", "async"],
  },
  {
    name: "rusqlite",
    desc: "بایندینگ مستقیم و بالغ برای SQLite؛ درایور همگام و سریعی که برای برنامه‌های دسکتاپ، CLI و هر جایی که یک فایل دیتابیس محلی کافی است انتخاب اول است.",
    url: "https://github.com/rusqlite/rusqlite", category: "دیتابیس و ذخیره‌سازی",
    stars: "3k+", tags: ["sqlite", "database", "embedded"],
  },
  {
    name: "sled",
    desc: "دیتابیس embedded key-value نوشته‌شده کاملاً با راست؛ هدف بلندپروازانه آن این است که در دنیای key-value همان جایگاهی را پیدا کند که SQLite در دیتابیس‌های رابطه‌ای دارد.",
    url: "https://github.com/spacejam/sled", category: "دیتابیس و ذخیره‌سازی",
    stars: "5k+", tags: ["kv-store", "embedded", "storage"],
  },
  {
    name: "redis-rs",
    desc: "کلاینت رسمی Redis برای راست؛ نسخه همگام و async هر دو در یک مخزن نگه‌داری می‌شوند و pub/sub، pipeline، اجرای اسکریپت Lua و انواع داده را پوشش می‌دهند.",
    url: "https://github.com/redis-rs/redis-rs", category: "دیتابیس و ذخیره‌سازی",
    stars: "2k+", tags: ["redis", "client", "cache"],
  },

  // ── تست و کیفیت کد ──
  {
    name: "criterion",
    desc: "فریم‌ورک بنچمارک آماری با تشخیص رگرسیون کارایی و گزارش نموداری؛ نتیجه هر اجرا را با اجراهای قبلی به‌صورت آماری مقایسه می‌کند تا نویز CPU شما را گول نزند.",
    url: "https://github.com/bheisler/criterion.rs", category: "تست و کیفیت کد",
    stars: "6k+", tags: ["benchmark", "performance", "testing"],
  },
  {
    name: "proptest",
    desc: "property testing برای راست؛ صدها ورودی تصادفی تولید می‌کند و وقتی باگ پیدا شد، کوچک‌ترین ورودی شکست‌خورده (shrinking) را تحویل می‌دهد تا دیباگ ساده شود.",
    url: "https://github.com/proptest-rs/proptest", category: "تست و کیفیت کد",
    stars: "2k+", tags: ["testing", "property", "fuzzing"],
  },
  {
    name: "mockall",
    desc: "ساخت mock خودکار با derive کردن #[automock] روی trait ها و struct ها؛ انتظارها، پارامترها و خروجی توابع را روان و type-safe تعریف می‌کنید.",
    url: "https://github.com/asomers/mockall", category: "تست و کیفیت کد",
    stars: "2k+", tags: ["testing", "mocking", "unit-test"],
  },
  {
    name: "wiremock",
    desc: "سرور HTTP شبیه‌ساز برای تست‌های یکپارچگی؛ endpoint های سرویس‌های خارجی را با پاسخ‌های دلخواه و شرط‌های تطبیق شبیه‌سازی می‌کند بدون اینکه سرویس واقعی لازم باشد.",
    url: "https://github.com/LukeMathWalker/wiremock-rs", category: "تست و کیفیت کد",
    stars: "1k+", tags: ["testing", "http", "mock"],
  },
  {
    name: "insta",
    desc: "ابزار snapshot testing ساخته Armin Ronacher؛ خروجی‌های پیچیده مثل JSON، خروجی CLI یا AST را یک بار ثبت می‌کنید و در تغییرهای بعدی با cargo insta review تأیید یا رد می‌کنید.",
    url: "https://github.com/mitsuhiko/insta", category: "تست و کیفیت کد",
    stars: "2k+", tags: ["testing", "snapshot", "review"],
  },
  {
    name: "trybuild",
    desc: "تست‌های زمان کامپایل: کدی می‌نویسید که باید خطای کامپایل بدهد و trybuild متن دقیق خطا را با فایل مورد انتظار مقایسه می‌کند؛ برای توسعه ماکرو و DSL واجب است.",
    url: "https://github.com/dtolnay/trybuild", category: "تست و کیفیت کد",
    stars: "1k+", tags: ["testing", "macros", "compile"],
  },

  // ── ابزارهای توسعه ──
  {
    name: "Clippy",
    desc: "لینتر رسمی راست با بیش از ۷۰۰ قانون؛ بدعادت‌های رایج، الگوهای ناکارآمد و باگ‌های ظریف را پیش از کامپایل می‌گیرد — اجرای cargo clippy در CI هر پروژه باید عادت دائمی باشد.",
    url: "https://github.com/rust-lang/rust-clippy", category: "ابزارهای توسعه",
    stars: "12k+", tags: ["linter", "tooling", "ci"],
  },
  {
    name: "rustfmt",
    desc: "فرمت‌کننده رسمی کد راست؛ با cargo fmt کل کدبیس یک‌دست می‌شود و بحث‌های سبک‌نویسی در تیم برای همیشه تمام است — همان نقشی که gofmt برای Go دارد.",
    url: "https://github.com/rust-lang/rustfmt", category: "ابزارهای توسعه",
    stars: "6k+", tags: ["formatter", "style", "tooling"],
  },
  {
    name: "cargo-watch",
    desc: "دستور watch برای cargo؛ با هر ذخیره فایل به‌طور خودکار cargo check، test یا run را دوباره اجرا می‌کند و چرخه «کد بزن و امتحان کن» را چند برابر سریع‌تر می‌کند.",
    url: "https://github.com/watchexec/cargo-watch", category: "ابزارهای توسعه",
    stars: "2k+", tags: ["tooling", "watch", "workflow"],
  },
  {
    name: "bacon",
    desc: "پیش‌زمینه‌ای که خروجی check، clippy و test را زنده در ترمینال نشان می‌دهد؛ با هایلایت خطاهای جدید نسبت به اجرای قبلی، جایگزین مدرن‌تر cargo-watch است.",
    url: "https://github.com/Canop/bacon", category: "ابزارهای توسعه",
    stars: "2k+", tags: ["tooling", "watch", "workflow"],
  },
  {
    name: "cargo-audit",
    desc: "اسکنر وابستگی‌ها بر پایه RustSec Advisory Database؛ در CI اجرایش کنید تا هر کریتی که CVE شناخته‌شده دارد پیش از انتشار گزارش و مسدود شود.",
    url: "https://github.com/RustSec/rustsec", category: "ابزارهای توسعه",
    stars: "1k+", tags: ["security", "audit", "ci"],
  },
  {
    name: "cargo-deny",
    desc: "سیاست‌گذار وابستگی‌ها: لایسنس‌ها، نسخه‌های تکراری، آسیب‌پذیری‌ها و وابستگی‌های git ناشناس را با یک فایل deny.toml کنترل و مسدود می‌کند.",
    url: "https://github.com/EmbarkStudios/cargo-deny", category: "ابزارهای توسعه",
    stars: "2k+", tags: ["security", "license", "supply-chain"],
  },
  {
    name: "cargo-expand",
    desc: "کد نهایی پس از باز شدن ماکروها را نشان می‌دهد؛ یعنی همان چیزی که کامپایلر بعد از همه expansion ها می‌بیند — ابزار شماره یک برای دیباگ ماکرو.",
    url: "https://github.com/dtolnay/cargo-expand", category: "ابزارهای توسعه",
    stars: "2k+", tags: ["macros", "debug", "tooling"],
  },
  {
    name: "just",
    desc: "اجران‌کننده دستورات شبیه make ولی ساده‌تر: بدون وابستگی به timestamp فایل‌ها و با syntax ای شبیه فایل‌های env؛ جایگزین مدرن اسکریپت‌های ساخت در پروژه‌های هر زبانی.",
    url: "https://github.com/casey/just", category: "ابزارهای توسعه",
    stars: "22k+", tags: ["build", "automation", "makefile"],
  },

  // ── WebAssembly و دسکتاپ ──
  {
    name: "wasm-pack",
    desc: "ابزار رسمی ساخت پکیج‌های Rust به WebAssembly؛ فایل wasm، پوشش JavaScript و package.json را یک‌جا تولید می‌کند تا کریت شما مستقیم در npm منتشر شود.",
    url: "https://github.com/rustwasm/wasm-pack", category: "WebAssembly و دسکتاپ",
    stars: "6k+", tags: ["wasm", "npm", "tooling"],
  },
  {
    name: "wasm-bindgen",
    desc: "پل بین راست و JavaScript؛ با #[wasm_bindgen] توابع و struct های راست را مستقیم از JS صدا می‌زنید و بالعکس — بدون دست‌زدن به ABI خام wasm.",
    url: "https://github.com/rustwasm/wasm-bindgen", category: "WebAssembly و دسکتاپ",
    stars: "4k+", tags: ["wasm", "javascript", "interop"],
  },
  {
    name: "Yew",
    desc: "فریم‌ورک فرانت‌اند component-based با virtual DOM و سینتکس ماکرو html!؛ برای کسانی که از React می‌آیند آشناست و کاملاً روی WebAssembly اجرا می‌شود.",
    url: "https://github.com/yewstack/yew", category: "WebAssembly و دسکتاپ",
    stars: "31k+", tags: ["wasm", "frontend", "components"],
  },
  {
    name: "Leptos",
    desc: "فریم‌ورک reactive با signals و به‌روزرسانی fine-grained؛ سریع‌ترین گزینه فرانت‌اند راست که SSR و WASM را با یک مدل ذهنی واحد پوشش می‌دهد.",
    url: "https://github.com/leptos-rs/leptos", category: "WebAssembly و دسکتاپ",
    stars: "18k+", tags: ["wasm", "frontend", "reactive"],
  },
  {
    name: "Dioxus",
    desc: "فریم‌ورک UI با API شبیه React که یک کدبیس را برای وب، دسکتاپ و موبایل کامپایل می‌کند؛ ابزار CLI آن با هات‌ریلود و بیلد سریع تجربه‌ای به سبک Next.js می‌دهد.",
    url: "https://github.com/DioxusLabs/dioxus", category: "WebAssembly و دسکتاپ",
    stars: "25k+", tags: ["wasm", "cross-platform", "ui"],
  },
  {
    name: "Tauri",
    desc: "جایگزین مدرن Electron: بک‌اند راست و WebView بومی سیستم‌عامل به‌جای حمل کروم داخل اپ؛ خروجی چندمگابایتی و مصرف حافظه چند برابر کمتر برای اپ‌های دسکتاپ و موبایل.",
    url: "https://github.com/tauri-apps/tauri", category: "WebAssembly و دسکتاپ",
    stars: "85k+", tags: ["desktop", "mobile", "webview"],
  },
  {
    name: "egui",
    desc: "کتابخانه رابط کاربری immediate-mode نوشته‌شده خالص در راست؛ هم داخل اپ‌های native و هم از طریق WASM در مرورگر اجرا می‌شود و برای ابزارهای داخلی، دیباگر و داشبورد عالی است.",
    url: "https://github.com/emilk/egui", category: "WebAssembly و دسکتاپ",
    stars: "23k+", tags: ["gui", "immediate-mode", "wasm"],
  },

  // ── پروژه‌های الهام‌بخش ──
  {
    name: "ripgrep",
    desc: "جایگزین فوق‌سریع grep با رعایت خودکار gitignore؛ معروف‌ترین نمایش قدرت راست که معمولاً ده‌ها برابر سریع‌تر از grep کلاسیک روی کدبیس‌های بزرگ عمل می‌کند.",
    url: "https://github.com/BurntSushi/ripgrep", category: "پروژه‌های الهام‌بخش",
    stars: "48k+", tags: ["search", "cli", "performance"],
  },
  {
    name: "bat",
    desc: "جایگزین cat با syntax highlighting برای صدها زبان، شماره خط و یکپارچگی با git؛ یکی از اولین ابزارهایی که تازه‌کارها با آن سرعت و زیبایی راست را لمس می‌کنند.",
    url: "https://github.com/sharkdp/bat", category: "پروژه‌های الهام‌بخش",
    stars: "49k+", tags: ["cli", "viewer", "syntax"],
  },
  {
    name: "fd",
    desc: "جایگزین ساده‌تر و سریع‌تر find؛ سینتکس خوانا، خروجی رنگی و رعایت خودکار gitignore — همان کاری که find می‌کند، بدون حفظ‌کردن فلگ‌های پیچیده آن.",
    url: "https://github.com/sharkdp/fd", category: "پروژه‌های الهام‌بخش",
    stars: "34k+", tags: ["search", "cli", "files"],
  },
  {
    name: "alacritty",
    desc: "امولاتور ترمینال شتاب‌گرفته از GPU با تمرکز بر سرعت و سادگی؛ پروژه‌ای که رندر GPU در ترمینال را رایج کرد و مرجع خوبی برای مطالعه معماری rendering است.",
    url: "https://github.com/alacritty/alacritty", category: "پروژه‌های الهام‌بخش",
    stars: "56k+", tags: ["terminal", "gpu", "performance"],
  },
  {
    name: "Helix",
    desc: "ویرایشگر modal با الهام از Vim که LSP، tree-sitter و fuzzy finder را از ابتدا داخلی دارد؛ بدون نصب پلاگین تجربه کاملی می‌دهد و خودش با راست نوشته شده است.",
    url: "https://github.com/helix-editor/helix", category: "پروژه‌های الهام‌بخش",
    stars: "35k+", tags: ["editor", "terminal", "lsp"],
  },
  {
    name: "Deno",
    desc: "رن‌تایم مدرن JavaScript و TypeScript از خالق Node.js؛ لایه اجرا، IO و HTTP آن با راست نوشته شده و نمونه بزرگی از به‌کارگیری راست در زیرساخت زبان‌های دیگر است.",
    url: "https://github.com/denoland/deno", category: "پروژه‌های الهام‌بخش",
    stars: "100k+", tags: ["runtime", "javascript", "infrastructure"],
  },
  {
    name: "uutils/coreutils",
    desc: "بازنویسی ابزارهای کلاسیک یونیکس (ls، cp، cat و ده‌ها مورد دیگر) در راست با سازگاری رفتاری کامل؛ جدی‌ترین پروژه مهاجرت ابزارهای سیستمی لینوکس به راست.",
    url: "https://github.com/uutils/coreutils", category: "پروژه‌های الهام‌بخش",
    stars: "18k+", tags: ["unix", "cli", "rewriting"],
  },
  {
    name: "zoxide",
    desc: "جایگزین هوشمند cd که مسیرهایی را که مراجعه می‌کنید یاد می‌گیرد و با چند حرف تایپ، بهترین تطبیق را اجرا می‌کند؛ خیلی زود به ابزار همیشگی ترمینال شما تبدیل می‌شود.",
    url: "https://github.com/ajeetdsouza/zoxide", category: "پروژه‌های الهام‌بخش",
    stars: "22k+", tags: ["cli", "navigation", "productivity"],
  },
];
