import Link from "next/link";

type BackToHomeLinkProps = {
  className: string;
  href?: string;
  label?: string;
};

export default function BackToHomeLink({
  className,
  href = "/",
  label = "Back to Home",
}: BackToHomeLinkProps) {
  return (
    <Link
      href={href}
      className={"back-home-link " + className}
    >
      <span aria-hidden="true">&lt;</span>
      {label}
    </Link>
  );
}
