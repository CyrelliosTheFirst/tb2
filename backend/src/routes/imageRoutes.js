import express from "express";
import archiver from "archiver";

const router = express.Router();
const PAGE_URL = new URL("https://www.memedroid.com/");
const MAX_IMAGES = 40;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_TOTAL_IMAGE_BYTES = 50 * 1024 * 1024;
const ALLOWED_HOST = /(^|\.)memedroid\.com$/i;

function getImageUrls(html) {
    const urls = new Set();
    const imageTags = html.match(/<img\b[^>]*>/gi) || [];

    for (const tag of imageTags) {
        const attributes = tag.matchAll(/\b(src|data-src|data-original|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi);

        for (const attribute of attributes) {
            const value = attribute[2] || attribute[3] || attribute[4] || "";
            const candidates = attribute[1].toLowerCase() === "srcset"
                ? value.split(",").map((candidate) => candidate.trim().split(/\s+/)[0])
                : [value];

            for (const candidate of candidates) {
                try {
                    const imageUrl = new URL(candidate, PAGE_URL);
                    if (imageUrl.protocol === "https:" && ALLOWED_HOST.test(imageUrl.hostname)) {
                        urls.add(imageUrl.href);
                    }
                } catch {
                    // Ignore malformed image URLs from the page.
                }
            }
        }
    }

    return [...urls].slice(0, MAX_IMAGES);
}

async function readImage(response, maxBytes) {
    const reader = response.body?.getReader();
    if (!reader) {
        throw new Error("Image response had no body");
    }

    const chunks = [];
    let size = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            size += value.byteLength;
            if (size > Math.min(MAX_IMAGE_BYTES, maxBytes)) {
                await reader.cancel();
                throw new Error("Image exceeded the download size limit");
            }
            chunks.push(Buffer.from(value));
        }
    } finally {
        reader.releaseLock();
    }

    return Buffer.concat(chunks, size);
}

router.get("/download", async (_req, res) => {
    try {
        const pageResponse = await fetch(PAGE_URL, {
            signal: AbortSignal.timeout(15000),
        });
        if (!pageResponse.ok) {
            return res.status(502).json({ message: `Could not fetch the page (${pageResponse.status})` });
        }
        if (!ALLOWED_HOST.test(new URL(pageResponse.url).hostname)) {
            return res.status(502).json({ message: "The page redirected to an unsupported host" });
        }

        const imageUrls = getImageUrls(await pageResponse.text());
        if (imageUrls.length === 0) {
            return res.status(404).json({ message: "No downloadable images were found on the page" });
        }

        const images = [];
        const failures = [];
        let totalBytes = 0;

        for (const [index, url] of imageUrls.entries()) {
            if (totalBytes >= MAX_TOTAL_IMAGE_BYTES) {
                failures.push("Remaining images skipped: the 50 MB total download limit was reached");
                break;
            }
            try {
                const imageResponse = await fetch(url, {
                    signal: AbortSignal.timeout(15000),
                    redirect: "manual",
                });
                if (!imageResponse.ok) {
                    throw new Error(`HTTP ${imageResponse.status}`);
                }

                const contentType = imageResponse.headers.get("content-type") || "";
                if (!contentType.startsWith("image/")) {
                    throw new Error("Response was not an image");
                }

                const extension = contentType.split("/")[1].split(";")[0].replace(/[^a-z0-9]/gi, "") || "img";
                const buffer = await readImage(imageResponse, MAX_TOTAL_IMAGE_BYTES - totalBytes);
                totalBytes += buffer.length;
                images.push({
                    name: `image_${index + 1}.${extension}`,
                    buffer,
                });
            } catch (error) {
                console.error(`Could not download page image: ${url}`, error);
                failures.push(`${url}: ${error.message}`);
            }
        }

        if (images.length === 0) {
            return res.status(502).json({ message: "The page was found, but its images could not be downloaded" });
        }

        const archive = archiver("zip", { zlib: { level: 6 } });
        archive.on("error", (error) => {
            console.error("Could not create image archive", error);
            res.destroy(error);
        });
        res.attachment("memedroid-images.zip");
        archive.pipe(res);

        for (const image of images) {
            archive.append(image.buffer, { name: image.name });
        }
        if (failures.length > 0) {
            archive.append(failures.join("\n"), { name: "download-errors.txt" });
        }
        await archive.finalize();
    } catch (error) {
        console.error("Could not download images from the page", error);
        if (!res.headersSent) {
            res.status(502).json({ message: "Could not download images from the page" });
        } else {
            res.destroy(error);
        }
    }
});

export default router;
