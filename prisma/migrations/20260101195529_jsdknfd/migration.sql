/*
  Warnings:

  - You are about to drop the column `isAnonymous` on the `post` table. All the data in the column will be lost.
  - Changed the type of `likes` on the `post` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `dislikes` on the `post` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "post" DROP COLUMN "isAnonymous",
DROP COLUMN "likes",
ADD COLUMN     "likes" INTEGER NOT NULL,
DROP COLUMN "dislikes",
ADD COLUMN     "dislikes" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "news" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "posts" TEXT[],
    "mods" TEXT[],
    "followers" TEXT[],
    "likes" INTEGER NOT NULL,
    "dislikes" INTEGER NOT NULL,
    "trust" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "news_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "party" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "mods" TEXT[],
    "posts" TEXT[],
    "followers" TEXT[],
    "likes" INTEGER NOT NULL,
    "dislikes" INTEGER NOT NULL,
    "trust" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "party_pkey" PRIMARY KEY ("id")
);
