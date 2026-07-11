"use server";

import { addSkill, skill } from "@/Skills";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createSkill(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;

  if (!name || !description || !category) {
    return { message: "please fill all the fields" };
  }

  const newSkill: skill = {
    id: Date.now().toString(),
    name: name,
    category: category,
    description: description,
    createdAt: new Date().toISOString(),
    editedAt: new Date().toISOString(),
  };

  addSkill(newSkill);
  revalidatePath("/skills");
  redirect("/skills");
}
