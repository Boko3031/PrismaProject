-- CreateTable
CREATE TABLE "ClassStudents" (
    "id" TEXT NOT NULL,
    "studentName" TEXT NOT NULL,
    "classId" TEXT NOT NULL,

    CONSTRAINT "ClassStudents_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ClassStudents" ADD CONSTRAINT "ClassStudents_classId_fkey" FOREIGN KEY ("classId") REFERENCES "Class"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
