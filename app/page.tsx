import fs from "fs";
import path from "path";
import Image from "next/image";
import Navbar from "@/components/Navbar";

type Article = {
  title: string;
  href: string;
  date: Date | null;
};

const fallbackWriting = [
  {
    title: "从混沌到系统：我的技术成长框架",
    href: "/writing/system-thinking-for-engineers",
    meta: "2026 · 长期主义 · 心智",
  },
  {
    title: "作为工程师，如何与 AI 合作",
    href: "/writing/working-with-ai",
    meta: "2026 · AI · 工程实践",
  },
];

function safeParseDate(value: string | undefined): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function readFrontMatter(
  content: string,
): { title?: string; date?: Date | null } {
  if (!content.startsWith("---")) return {};
  const lines = content.split("\n");
  const closingIndex = lines.indexOf("---", 1);
  if (closingIndex === -1) return {};

  const frontMatterLines = lines.slice(1, closingIndex);
  let title: string | undefined;
  let date: Date | null | undefined;

  for (const line of frontMatterLines) {
    const [rawKey, ...rest] = line.split(":");
    if (!rawKey || rest.length === 0) continue;
    const key = rawKey.trim().toLowerCase();
    const rawValue = rest.join(":").trim().replace(/^"|"$/g, "");

    if (key === "title") {
      title = rawValue;
    } else if (key === "date") {
      date = safeParseDate(rawValue);
    }
  }

  return { title, date };
}

function getRecentArticles(limit = 2): Article[] {
  const baseDir = path.join(process.cwd(), "content");
  if (!fs.existsSync(baseDir)) {
    return [];
  }

  const markdownFiles: string[] = [];

  function walk(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) {
          markdownFiles.push(fullPath);
        }
      }
    }
  }

  walk(baseDir);

  const articles: Article[] = markdownFiles.map((fullPath) => {
    const relative = fullPath
      .replace(baseDir, "")
      .replace(/\\/g, "/")
      .replace(/^\/+/, "");

    const href = "/" + relative.replace(/\.mdx?$/, "");

    let title: string;
    let date: Date | null = null;

    try {
      const raw = fs.readFileSync(fullPath, "utf8");
      const fm = readFrontMatter(raw);
      if (fm.title) {
        title = fm.title;
      } else {
        const slug = relative.replace(/\.mdx?$/, "");
        title = slug.split("/").pop() ?? slug;
      }
      date = fm.date ?? null;
    } catch {
      const slug = relative.replace(/\.mdx?$/, "");
      title = slug.split("/").pop() ?? slug;
    }

    const stats = fs.statSync(fullPath);
    const effectiveDate = date ?? stats.mtime;

    return {
      title,
      href,
      date: effectiveDate,
    };
  });

  const sorted = articles.sort((a, b) => {
    const aTime = a.date ? a.date.getTime() : 0;
    const bTime = b.date ? b.date.getTime() : 0;
    return bTime - aTime;
  });

  return sorted.slice(0, limit);
}

const learningSamples = [
  {
    title: "设计自己的计算机科学学习路径",
    href: "/learning/self-designed-cs-path",
  },
  {
    title: "如何搭建一套长期可迭代的学习系统",
    href: "/learning/long-term-learning-system",
  },
];

const readingSamples = [
  {
    title: "从《Hackers & Painters》学到的三件事",
    href: "/reading/hackers-and-painters-notes",
  },
  {
    title: "用阅读重新校准自己的世界观",
    href: "/reading/recalibrate-worldview",
  },
];

const travelSamples = [
  {
    title: "在陌生城市建立自己的坐标系",
    href: "/travel/city-coordinate-system",
  },
  {
    title: "为什么旅行更像一次系统重启",
    href: "/travel/travel-as-reboot",
  },
];

const lifeSamples = [
  {
    title: "在日常里做一点点长期有用的事",
    href: "/life/long-term-in-daily-life",
  },
  {
    title: "把生活也当作一个可以迭代的系统",
    href: "/life/life-as-system",
  },
];

export default function Home() {
  const recentArticles = getRecentArticles(2);
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Navbar />

      {/* Full-width hero with image taking upper half */}
      <section className="relative h-[60vh] w-full">
        <Image
          src="/labixiaoxin.jpg"
          alt="Flower"
          fill
          className="object-cover object-[center_50%] contrast-110 saturate-110"
          priority
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/60 to-transparent" />

        <div className="absolute inset-x-0 bottom-16 md:bottom-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="max-w-xl text-left md:max-w-2xl">
              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
                F-Jane
              </h1>
              <p className="inline-block rounded-md bg-white/55 px-3 py-1.5 text-sm leading-relaxed text-neutral-700 backdrop-blur-[2px] md:text-base">
                记录我在这个世界的脚印，构建属于自己的长期主义空间。
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-20 pt-0 md:pb-24 md:pt-4">
        {/* 关于我 */}
        <section id="about" className="mb-10 md:mb-12">
          <div className="mb-4 text-left">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              关于我
            </h2>
          </div>

          <div className="border-t border-neutral-200 pt-4 text-left">
            <p className="mb-3 text-sm leading-relaxed text-neutral-700 md:text-base">
              我是一名偏长期主义的工程师，喜欢把复杂问题拆解成可以被实现的系统：
              从代码架构，到学习路径，再到日常生活的节奏。
            </p>
            <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
              这个网站是我的一个小实验室：记录所学、所读、所行，
              也用来不断迭代属于自己的技术与生活操作系统。
            </p>
          </div>
        </section>

        {/* 最近文章 */}
        <section id="recent" className="mb-12 md:mb-16">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              最近文章
            </h2>
            <a
              href="/writing"
              className="text-xs text-neutral-400 underline-offset-4 hover:text-neutral-700 hover:underline"
            >
              View all
            </a>
          </div>

          <div className="space-y-4 border-t border-neutral-200 pt-4">
            {(recentArticles.length > 0
              ? recentArticles
              : fallbackWriting
            ).map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="block rounded-md px-1 py-2 transition-colors hover:bg-neutral-50"
              >
                <div className="flex flex-col gap-1 text-left">
                  <div className="text-sm font-medium text-neutral-900">
                    {item.title}
                  </div>
                  {"meta" in item && item.meta ? (
                    <div className="text-xs text-neutral-500">
                      {item.meta}
                    </div>
                  ) : null}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 学习 */}
        <section id="learning" className="mb-10 md:mb-12">
          <div className="mb-3 text-left">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              学习 · Learning
            </h2>
          </div>

          <div className="border-t border-neutral-200 pt-4 text-left">
            <p className="mb-3 text-xs leading-relaxed text-neutral-500 md:text-sm">
              我的学习路径：把知识变成可以反复调用的能力，而不是一次性的信息摄入。
            </p>

            <div className="space-y-2">
              {learningSamples.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-1 py-1 text-sm text-neutral-800 underline-offset-4 transition-colors hover:bg-neutral-50 hover:text-neutral-900 hover:underline"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 阅读 */}
        <section id="reading" className="mb-10 md:mb-12">
          <div className="mb-3 text-left">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              阅读 · Reading
            </h2>
          </div>

          <div className="border-t border-neutral-200 pt-4 text-left">
            <p className="mb-3 text-xs leading-relaxed text-neutral-500 md:text-sm">
              记录阅读、观影与思考：用外部世界的故事，校准自己的内在坐标。
            </p>

            <div className="space-y-2">
              {readingSamples.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-1 py-1 text-sm text-neutral-800 underline-offset-4 transition-colors hover:bg-neutral-50 hover:text-neutral-900 hover:underline"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 旅行 */}
        <section id="travel" className="mb-10 md:mb-12">
          <div className="mb-3 text-left">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              旅行 · Travel
            </h2>
          </div>

          <div className="border-t border-neutral-200 pt-4 text-left">
            <p className="mb-3 text-xs leading-relaxed text-neutral-500 md:text-sm">
              世界与自我探索：在不同的空间里，测试自己的边界与可能性。
            </p>

            <div className="space-y-2">
              {travelSamples.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-1 py-1 text-sm text-neutral-800 underline-offset-4 transition-colors hover:bg-neutral-50 hover:text-neutral-900 hover:underline"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 生活 */}
        <section id="life" className="mb-14 md:mb-16">
          <div className="mb-3 text-left">
            <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">
              生活 · Life
            </h2>
          </div>

          <div className="border-t border-neutral-200 pt-4 text-left">
            <p className="mb-3 text-xs leading-relaxed text-neutral-500 md:text-sm">
              我的每一天：在琐碎里留出一点空间，给真正重要的事情。
            </p>

            <div className="space-y-2">
              {lifeSamples.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-1 py-1 text-sm text-neutral-800 underline-offset-4 transition-colors hover:bg-neutral-50 hover:text-neutral-900 hover:underline"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-neutral-200 pt-6 text-xs text-neutral-400">
          <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
            <span>© {new Date().getFullYear()} F-Jane.</span>
            <span className="text-[11px] tracking-[0.18em] uppercase">
              long-term · systems · craft
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}