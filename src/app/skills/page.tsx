import { getSkills } from "@/Skills";
import Link from "next/link";

export default function SkillsPage() {
  const skills = getSkills();
  return (
    <ul>
      <Link href={"/skills/create"}>Create Skill</Link>
      {skills.map((ele, ind) => (
        <li key={ind}>
          <Link href={`/skills/${ele.id}`}>{ele.name}</Link>
        </li>
      ))}
    </ul>
  );
}
