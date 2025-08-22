-- CreateTable
CREATE TABLE "Content" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "content" TEXT,
    "imageUrl" TEXT,
    "link" TEXT,
    "category" TEXT,
    "source" TEXT,
    "publishedAt" DATETIME
);
