import { CreateClass } from "@/actions/create-class";

export const CreatedClass = () => {
  return (
    <form action={CreateClass}>
      <input placeholder="Class Name..." name="ClassName" />
      <input placeholder="Teacher Name..." name="TeacherName" />
      <button>Create Class</button>
    </form>
  );
};
