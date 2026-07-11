export type skill = {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  editedAt: string;
};

export let skills: skill[] = [
  {
    id: "1",
    name: "Skill 1",
    description: "Description 1",
    category: "Category 1",
    createdAt: "2027-01-01",
    editedAt: "2027-01-01",
  },
  {
    id: "2",
    name: "Skill 2",
    description: "Description 2",
    category: "Category 2",
    createdAt: "2027-01-02",
    editedAt: "2027-01-02",
  },
];

export function getSkills() {
  return [...skills];
}

export function addSkill(skill: skill) {
  skills.push(skill);
}
