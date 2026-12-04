/*
  Warnings:

  - You are about to drop the column `userId` on the `Consultation` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Rendezvous` table. All the data in the column will be lost.
  - You are about to drop the `TokenDoctor` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TokenPatient` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `bookedByUserId` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Consultation" DROP CONSTRAINT "Consultation_userId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_userId_fkey";

-- DropForeignKey
ALTER TABLE "TokenDoctor" DROP CONSTRAINT "TokenDoctor_doctorId_fkey";

-- DropForeignKey
ALTER TABLE "TokenPatient" DROP CONSTRAINT "TokenPatient_patientId_fkey";

-- DropForeignKey
ALTER TABLE "TokenPatient" DROP CONSTRAINT "TokenPatient_userId_fkey";

-- AlterTable
ALTER TABLE "Consultation" DROP COLUMN "userId";

-- AlterTable
ALTER TABLE "Rendezvous" DROP COLUMN "userId",
ADD COLUMN     "bookedByUserId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "TokenDoctor";

-- DropTable
DROP TABLE "TokenPatient";

-- CreateTable
CREATE TABLE "TokenUser" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "expiredAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TokenUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Message" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "senderId" INTEGER NOT NULL,
    "receiverId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TokenUser_id_key" ON "TokenUser"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Message_id_key" ON "Message"("id");

-- AddForeignKey
ALTER TABLE "TokenUser" ADD CONSTRAINT "TokenUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_bookedByUserId_fkey" FOREIGN KEY ("bookedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
