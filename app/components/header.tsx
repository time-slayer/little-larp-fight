import Link from "next/link";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Play", href: "/play" },
  { name: "Card Library", href: "/cards" }
] as const satisfies { name: string; href: string }[];

export default function Header() {
  return (
    <header className="w-full px-4 py-2 border-b">
      <nav className="flex gap-4">
        {NAV_LINKS.map((link) => (
          <Link key={link.name} href={link.href}>
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
