-- CreateTable
CREATE TABLE "location" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collection_item" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "cardId" UUID NOT NULL,
    "quantity" INTEGER NOT NULL,
    "finish" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "locationId" UUID,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "collection_item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "deck" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "deck_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allocation" (
    "deckId" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "allocation_pkey" PRIMARY KEY ("deckId","itemId")
);

-- CreateIndex
CREATE UNIQUE INDEX "location_userId_nameKey_key" ON "location"("userId", "nameKey");

-- CreateIndex
CREATE INDEX "collection_item_cardId_idx" ON "collection_item"("cardId");

-- CreateIndex
CREATE INDEX "collection_item_locationId_idx" ON "collection_item"("locationId");

-- CreateIndex
-- Escrito à mão: sem local de guarda (NULL), dois itens iguais também são o mesmo item.
CREATE UNIQUE INDEX "collection_item_identity_key" ON "collection_item"("userId", "cardId", "finish", "condition", "language", "locationId") NULLS NOT DISTINCT;

-- CreateIndex
CREATE INDEX "deck_userId_idx" ON "deck"("userId");

-- CreateIndex
CREATE INDEX "allocation_itemId_idx" ON "allocation"("itemId");

-- AddForeignKey
ALTER TABLE "location" ADD CONSTRAINT "location_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_item" ADD CONSTRAINT "collection_item_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_item" ADD CONSTRAINT "collection_item_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_item" ADD CONSTRAINT "collection_item_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deck" ADD CONSTRAINT "deck_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation" ADD CONSTRAINT "allocation_deckId_fkey" FOREIGN KEY ("deckId") REFERENCES "deck"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation" ADD CONSTRAINT "allocation_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "collection_item"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Escrito à mão: o Prisma não descreve CHECK.
ALTER TABLE "collection_item" ADD CONSTRAINT "collection_item_quantity_check" CHECK ("quantity" > 0);
ALTER TABLE "allocation" ADD CONSTRAINT "allocation_quantity_check" CHECK ("quantity" > 0);
