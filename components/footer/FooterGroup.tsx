import Link from "next/link";

/** Footer link list, from tablet up. Phones skip it: the menu is always at the top. */
export default function FooterGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={`Footer: ${title}`}>
      <h2 className="font-wide text-lg font-medium text-vcmv-ivory">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-block py-2 text-vcmv-cream no-underline transition-colors duration-300 hover:text-vcmv-brass"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
