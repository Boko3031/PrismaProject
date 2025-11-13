/*
  Warnings:

  - Added the required column `studentCode` to the `ClassStudents` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ClassStudents" ADD COLUMN     "studentCode" TEXT NOT NULL;
