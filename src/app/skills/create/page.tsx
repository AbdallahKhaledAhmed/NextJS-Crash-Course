"use client";
import { createSkill } from "@/actions/skills";
import { useActionState } from "react";

const initialMessage = { message: "" };

export default function CreateSkillPage() {
  const [state, action, isPending] = useActionState(
    createSkill,
    initialMessage,
  );
  return (
    <div>
      <form action={action} className="bg-gray-700 flex flex-col">
        <input type="text" name="name" placeholder="name" />
        <input type="text" name="description" placeholder="description" />
        <input type="text" name="category" placeholder="category" />
        <button disabled={isPending}>Submit me!</button>
      </form>
      {<h1 className="text-red-600">{state?.message}</h1>}
    </div>
  );
}
