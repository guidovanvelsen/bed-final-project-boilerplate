-- CreateTable
CREATE TABLE "_HostListings" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_HostListings_AB_unique" ON "_HostListings"("A", "B");

-- CreateIndex
CREATE INDEX "_HostListings_B_index" ON "_HostListings"("B");
