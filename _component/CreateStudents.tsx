import { CreateStudent } from "@/actions/create-student";
import { prisma } from "@/lib/db";

export const CreateStudents = async () => {
  const classes = await prisma.class.findMany();
  return (
    <form action={CreateStudent}>
      <input placeholder="StudentsName..." name="StudentsName" />
      <input placeholder="StudentsCode..." name="StudentsCode" />
      <select name="class">
        {classes.map((item) => {
          return (
            <option value={item.id} key={item.id}>
              {item.name}
            </option>
          );
        })}
      </select>
      <button>Create student</button>
    </form>
  );
};
