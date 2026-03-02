import Link from "next/link";

const navItems = [
  { label: "关于我", href: "#about" },
  { label: "学习", href: "#learning" },
  { label: "阅读", href: "#reading" },
  { label: "旅行", href: "#travel" },
  { label: "生活", href: "#life" },
];

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 md:py-4">
        <div className="text-xs font-medium uppercase tracking-[0.26em] text-neutral-500">
          FJ
        </div>

        <nav className="flex gap-8 text-sm text-neutral-600 md:text-base">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              scroll
              className="transition-colors hover:text-neutral-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

