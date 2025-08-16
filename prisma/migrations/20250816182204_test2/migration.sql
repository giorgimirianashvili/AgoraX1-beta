/*
  Warnings:

  - The `dislike_id` column on the `user` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."user" DROP COLUMN "dislike_id",
ADD COLUMN     "dislike_id" TEXT[];
