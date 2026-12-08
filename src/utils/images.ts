export const getBaseUrl = () => {
    const publicUrl = (process.env.CLOUDFLARE_R2_PUBLIC_URL || "").trim();
    const accountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID || "";
    const bucketName = process.env.CLOUDFLARE_R2_BUCKET_NAME || "";

    let baseUrl = publicUrl
        ? publicUrl.replace(/\/$/, "")
        : `https://${bucketName}.${accountId}.r2.cloudflarestorage.com`;

    if (publicUrl && !/^https?:\/\//i.test(baseUrl)) {
        baseUrl = `https://${baseUrl}`;
    }
    return baseUrl;
};

export const resolveImageUrl = (imageUrl: string | null) => {
    if (!imageUrl) return "";
    if (/^https?:\/\//i.test(imageUrl) || imageUrl.startsWith("data:")) {
        return imageUrl;
    }
    return `${getBaseUrl()}/${imageUrl}`;
};
