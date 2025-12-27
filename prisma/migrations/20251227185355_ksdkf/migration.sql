-- CreateTable
CREATE TABLE "user" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "surname" TEXT NOT NULL,
    "dob" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "reposts" TEXT[],
    "password" TEXT NOT NULL,
    "post_id" TEXT[],
    "like_id" TEXT[],
    "comments" JSONB[],
    "dislike_id" TEXT[],

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "likes" JSONB[],
    "dislikes" JSONB[],
    "comments" JSONB[],
    "author" TEXT NOT NULL,
    "hasMultipleAuthors" BOOLEAN NOT NULL DEFAULT false,
    "authors" TEXT[],
    "isAnonymous" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
);
