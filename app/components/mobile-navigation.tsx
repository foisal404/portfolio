"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: "M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9" },
  { href: "/projects", label: "Projects", icon: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" },
  { href: "/about-me", label: "About", icon: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 20v-1a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1" },
  { href: "/experience", label: "Experience", icon: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm-2 6h18m-10 0v2m2-2v2" },
  { href: "/contact", label: "Contact", icon: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 9 6 9-6" },
];

export default function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {tabs.map(({ href, label, icon }) => (
        <Link
          key={href}
          href={href}
          className="mobile-nav-tab"
          aria-current={pathname === href ? "page" : undefined}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={icon} />
          </svg>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
