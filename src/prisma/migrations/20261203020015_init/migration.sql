/*
  Warnings:

  - You are about to drop the column `customerId` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Reservation` table. All the data in the column will be lost.
  - The values [RESPONSABLE_STOCK] on the enum `User_role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to alter the column `prixJournalier` on the `Vehicle` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(10,2)`.
  - You are about to drop the `Customer` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[immatriculation]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `clientId` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `prixTotal` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `agenceId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `annee` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categorie` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Vehicle` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Reservation` DROP FOREIGN KEY `Reservation_customerId_fkey`;

-- DropIndex
DROP INDEX `Reservation_customerId_idx` ON `Reservation`;

-- AlterTable
ALTER TABLE `Reservation` DROP COLUMN `customerId`,
    DROP COLUMN `status`,
    DROP COLUMN `updatedAt`,
    ADD COLUMN `clientId` INTEGER NOT NULL,
    ADD COLUMN `prixTotal` DECIMAL(10, 2) NOT NULL,
    ADD COLUMN `statut` ENUM('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `User` MODIFY `role` ENUM('ADMIN', 'AGENT', 'AGENT_CENTRE', 'CUSTOMER') NOT NULL DEFAULT 'AGENT_CENTRE';

-- AlterTable
ALTER TABLE `Vehicle` ADD COLUMN `agenceId` INTEGER NOT NULL,
    ADD COLUMN `annee` INTEGER NOT NULL,
    ADD COLUMN `categorie` ENUM('ECONOMY', 'COMPACT', 'SUV', 'LUXURY') NOT NULL,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `prixJournalier` DECIMAL(10, 2) NOT NULL;

-- DropTable
DROP TABLE `Customer`;

-- CreateTable
CREATE TABLE `Agency` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `Nom` VARCHAR(191) NOT NULL,
    `Adresse` VARCHAR(191) NOT NULL,
    `Ville` VARCHAR(191) NOT NULL,
    `telephone` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Agency_Adresse_key`(`Adresse`),
    UNIQUE INDEX `Agency_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Client` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `prenom` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `telephone` VARCHAR(191) NOT NULL,
    `numeroPermis` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `userId` INTEGER NOT NULL,

    UNIQUE INDEX `Client_email_key`(`email`),
    UNIQUE INDEX `Client_numeroPermis_key`(`numeroPermis`),
    UNIQUE INDEX `Client_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RefreshToken` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `token` VARCHAR(191) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `revokedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `userId` INTEGER NOT NULL,

    UNIQUE INDEX `RefreshToken_token_key`(`token`),
    INDEX `RefreshToken_userId_idx`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Reservation_clientId_idx` ON `Reservation`(`clientId`);

-- CreateIndex
CREATE INDEX `Reservation_vehicleId_dateDebut_dateFin_idx` ON `Reservation`(`vehicleId`, `dateDebut`, `dateFin`);

-- CreateIndex
CREATE UNIQUE INDEX `Vehicle_immatriculation_key` ON `Vehicle`(`immatriculation`);

-- CreateIndex
CREATE INDEX `Vehicle_agenceId_idx` ON `Vehicle`(`agenceId`);

-- AddForeignKey
ALTER TABLE `Vehicle` ADD CONSTRAINT `Vehicle_agenceId_fkey` FOREIGN KEY (`agenceId`) REFERENCES `Agency`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Client` ADD CONSTRAINT `Client_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Reservation` ADD CONSTRAINT `Reservation_clientId_fkey` FOREIGN KEY (`clientId`) REFERENCES `Client`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RefreshToken` ADD CONSTRAINT `RefreshToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
