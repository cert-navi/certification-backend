-- CreateTable
CREATE TABLE "UserRoadmap" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "major" TEXT,
    "targetJob" TEXT,
    "experienceLevel" TEXT,
    "availablePeriod" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserRoadmap_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserRoadmapStep" (
    "id" TEXT NOT NULL,
    "roadmapId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "expectedPeriod" TEXT,
    "certificationNames" TEXT[],
    "reasons" TEXT[],
    "warnings" TEXT[],

    CONSTRAINT "UserRoadmapStep_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserRoadmap_userId_idx" ON "UserRoadmap"("userId");

-- CreateIndex
CREATE INDEX "UserRoadmapStep_roadmapId_idx" ON "UserRoadmapStep"("roadmapId");

-- AddForeignKey
ALTER TABLE "UserRoadmap" ADD CONSTRAINT "UserRoadmap_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserRoadmapStep" ADD CONSTRAINT "UserRoadmapStep_roadmapId_fkey" FOREIGN KEY ("roadmapId") REFERENCES "UserRoadmap"("id") ON DELETE CASCADE ON UPDATE CASCADE;
