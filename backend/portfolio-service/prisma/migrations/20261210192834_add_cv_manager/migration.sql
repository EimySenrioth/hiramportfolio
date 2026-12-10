-- CreateTable
CREATE TABLE "cv" (
    "cv_id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_key" TEXT NOT NULL,
    "file_format" TEXT NOT NULL DEFAULT 'PDF',
    "file_size" INTEGER NOT NULL,
    "version" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cv_pkey" PRIMARY KEY ("cv_id")
);

-- CreateTable
CREATE TABLE "cv_versions" (
    "version_id" TEXT NOT NULL,
    "cv_id" TEXT NOT NULL,
    "version_number" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_key" TEXT NOT NULL,
    "file_size" INTEGER NOT NULL,
    "change_description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cv_versions_pkey" PRIMARY KEY ("version_id")
);

-- CreateTable
CREATE TABLE "cv_downloads" (
    "download_id" TEXT NOT NULL,
    "cv_id" TEXT NOT NULL,
    "download_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "source" TEXT NOT NULL DEFAULT 'inicio_bio1',
    "status" TEXT NOT NULL DEFAULT 'COMPLETED',

    CONSTRAINT "cv_downloads_pkey" PRIMARY KEY ("download_id")
);

-- AddForeignKey
ALTER TABLE "cv_versions" ADD CONSTRAINT "cv_versions_cv_id_fkey" FOREIGN KEY ("cv_id") REFERENCES "cv"("cv_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cv_downloads" ADD CONSTRAINT "cv_downloads_cv_id_fkey" FOREIGN KEY ("cv_id") REFERENCES "cv"("cv_id") ON DELETE CASCADE ON UPDATE CASCADE;
