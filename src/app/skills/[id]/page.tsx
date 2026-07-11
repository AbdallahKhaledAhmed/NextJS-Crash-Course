import { skills } from "@/Skills";

export default async function SkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = skills.find((ele) => ele.id == id);
  return skill ? (
    <article>
      {Object.values(skill || {}).map((val, ind) => (
        <p key={ind}>{val}</p>
      ))}
    </article>
  ) : (
    <div>Not Found</div>
  );
}
