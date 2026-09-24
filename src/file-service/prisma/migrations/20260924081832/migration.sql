/*
  Warnings:

  - You are about to drop the column `path` on the `files` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[filepath]` on the table `files` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `filepath` to the `files` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "files_path_key";

-- AlterTable
ALTER TABLE "files" DROP COLUMN "path",
ADD COLUMN     "filepath" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "files_filepath_key" ON "files"("filepath");
