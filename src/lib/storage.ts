/**
 * Storage abstraction — defaults to local filesystem.
 * Swap STORAGE_PROVIDER=s3 to route to an S3-compatible bucket.
 */

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export interface UploadResult {
  url: string;
  key: string;
}

export async function uploadFile(
  buffer: Buffer,
  filename: string,
  folder = "uploads"
): Promise<UploadResult> {
  const provider = process.env.STORAGE_PROVIDER ?? "local";

  if (provider === "local") {
    return uploadLocal(buffer, filename, folder);
  }

  if (provider === "s3") {
    return uploadS3(buffer, filename, folder);
  }

  throw new Error(`Unknown STORAGE_PROVIDER: ${provider}`);
}

async function uploadLocal(
  buffer: Buffer,
  filename: string,
  folder: string
): Promise<UploadResult> {
  const uploadDir = join(process.cwd(), "public", folder);
  await mkdir(uploadDir, { recursive: true });

  const safeName = `${Date.now()}-${filename.replace(/[^a-z0-9.-]/gi, "_")}`;
  const filePath = join(uploadDir, safeName);
  await writeFile(filePath, buffer);

  return {
    url: `/${folder}/${safeName}`,
    key: `${folder}/${safeName}`,
  };
}

async function uploadS3(
  buffer: Buffer,
  filename: string,
  folder: string
): Promise<UploadResult> {
  // TODO: Install @aws-sdk/client-s3 and implement S3 upload
  // import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
  // const s3 = new S3Client({ region: process.env.AWS_REGION });
  // ...
  throw new Error("S3 upload not yet implemented. Set STORAGE_PROVIDER=local or implement S3 client.");
}
