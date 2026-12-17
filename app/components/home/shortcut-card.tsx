import { Arrow, CardLink } from "./card-link";

type ShortcutCardProps = { slug: "problem-solving" | "blog"; title: string };

export default function ShortcutCard({ slug, title }: ShortcutCardProps) {
  return (
    <CardLink href={"/" + slug} className={"shortcut " + slug}>
      <h2>{title}</h2>
      <Arrow className="circle" />
    </CardLink>
  );
}
