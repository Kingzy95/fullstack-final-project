/*
  Warnings:

  - Added the required column `pays` to the `Adresse` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Adresse" ADD COLUMN     "pays" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Description" (
    "id" SERIAL NOT NULL,

    CONSTRAINT "Description_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Description_id_key" ON "Description"("id");
