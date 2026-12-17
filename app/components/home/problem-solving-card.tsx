import data from "../../../data/problem-solving.json";
import ShortcutCard from "./shortcut-card";

export default function ProblemSolvingCard() {
  return <ShortcutCard slug="problem-solving" title={data.title} />;
}
