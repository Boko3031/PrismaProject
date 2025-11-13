import { prisma } from "@/lib/db";

export const Test = async () => {
  const classes = await prisma.class.findMany();
  const students = await prisma.classStudents.findMany();
  return (
    <div>
      <div className="flex justify-center">Class</div>
      <div>
        {classes.map((item) => {
          return (
            <div key={item.id} className="flex flex-col ">
              <div>Teachers name {item.teacherName}</div>
              <div> {item.name}</div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center">Students</div>
      <div>
        {students.map((item) => {
          return (
            <div key={item.id}>
              {item.studentName}
              {item.studentCode}
            </div>
          );
        })}
      </div>
    </div>
  );
};
