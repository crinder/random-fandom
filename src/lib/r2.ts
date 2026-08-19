import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const accountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID || "";
const accessKeyId = process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || "";
const secretAccessKey = process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || "";
const bucketName = process.env.CLOUDFLARE_R2_BUCKET_NAME || "";
const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || "";

// Initialize S3 client for Cloudflare R2
const s3Client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

/**
 * Uploads a buffer to Cloudflare R2 bucket.
 * @param buffer Image file buffer
 * @param key Filename/Key to save in bucket
 * @param contentType MIME type of the file
 * @returns The public URL of the uploaded file
 */
export async function uploadToR2(buffer: Buffer, key: string, contentType: string): Promise<string> {
  // If credentials are not configured, fallback to mock upload URL for testing
  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName) {
    console.warn("Cloudflare R2 credentials are not fully configured in .env. Using mock/local URL.");
    return `/mock-uploads/${key}`;
  }

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  });

  await s3Client.send(command);

  // Return public URL
  let baseUrl = publicUrl.trim() 
    ? publicUrl.replace(/\/$/, "") 
    : `https://${bucketName}.${accountId}.r2.cloudflarestorage.com`;

  if (publicUrl.trim() && !/^https?:\/\//i.test(baseUrl)) {
    baseUrl = `https://${baseUrl}`;
  }
  
  return `${baseUrl}/${key}`;
}
