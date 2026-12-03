/*
  Warnings:

  - You are about to drop the `vehicle` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `dateDebut` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dateFin` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `vehicleId` to the `Reservation` table without a default value. This is not possible if the table is not empty.

*/
-- Add reservation date range and vehicle relation
ALTER TABLE `Reservation` ADD COLUMN `dateDebut` DATETIME(3) NOT NULL,
    ADD COLUMN `dateFin` DATETIME(3) NOT NULL,
    ADD COLUMN `vehicleId` INTEGER NOT NULL;

-- DropTable
DROP TABLE `vehicle`;

-- CreateTable
CREATE TABLE `Vehicle` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `immatriculation` VARCHAR(191) NOT NULL,
    `marque` VARCHAR(191) NOT NULL,
    `modele` VARCHAR(191) NOT NULL,
    `prixJournalier` INTEGER NOT NULL,
    `disponible` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Reservation` ADD CONSTRAINT `Reservation_vehicleId_fkey` FOREIGN KEY (`vehicleId`) REFERENCES `Vehicle`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
