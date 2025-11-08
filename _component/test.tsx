import { prisma } from "@/lib/db";

export const Test = async () => {
  const users = await prisma.user.findMany({});
  return (
    <div>
      {users.map((user) => {
        return <div key={user.id}>{user.email}</div>;
      })}
    </div>
  );
};
