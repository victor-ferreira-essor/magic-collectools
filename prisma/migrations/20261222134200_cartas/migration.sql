-- Busca por parte do nome.
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- CreateTable
CREATE TABLE "card" (
    "id" UUID NOT NULL,
    "oracleId" UUID NOT NULL,
    "lang" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "printedName" TEXT,
    "setCode" TEXT NOT NULL,
    "setName" TEXT NOT NULL,
    "collectorNumber" TEXT NOT NULL,
    "releasedAt" DATE NOT NULL,
    "rarity" TEXT NOT NULL,
    "typeLine" TEXT,
    "finishes" TEXT[],
    "imageStatus" TEXT NOT NULL,
    "imageUrl" TEXT,
    "imageBackUrl" TEXT,
    "search" TEXT NOT NULL,
    "faces" JSONB,
    "replaced" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "card_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "card_sync" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "fileUpdatedAt" TIMESTAMPTZ(3),
    "loadedAt" TIMESTAMPTZ(3),
    "fieldsVersion" INTEGER,
    "lockedBy" TEXT,
    "lockedUntil" TIMESTAMPTZ(3),

    CONSTRAINT "card_sync_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "card_oracleId_idx" ON "card"("oracleId");

-- CreateIndex
CREATE INDEX "card_search_idx" ON "card" USING GIN ("search" gin_trgm_ops);

-- Escrito à mão: o Prisma não descreve índice único parcial.
CREATE UNIQUE INDEX "card_setCode_collectorNumber_lang_key" ON "card"("setCode", "collectorNumber", "lang") WHERE NOT "replaced";
