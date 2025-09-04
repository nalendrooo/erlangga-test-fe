import { FileforgeClient } from "@fileforge/client";
import { formatDateToIndonesian } from "@/core/libs/helpers/date";
import { Readable } from "stream";
import { generateHTML } from "./Compile";

const streamToBlob = async (stream: Readable): Promise<Blob> => {
    const chunks: Uint8Array[] = [];

    for await (const chunk of stream) {
        chunks.push(typeof chunk === "string" ? new TextEncoder().encode(chunk) : chunk);
    }

    return new Blob(chunks, { type: "application/pdf" });
};
const ff = new FileforgeClient({
    apiKey: 'cbb8a5d1-63fb-449a-befb-7a861350f276',
});

export const testDownload = async ({
    date,
    products,
}) => {

    const html = await generateHTML({
        date,
        products
    })
    try {
        const pdfStream = await ff.pdf.generate(
            [
                new File([html], "index.html", {
                    type: "text/html",
                }),
            ],
            {
                options: {
                    host: false, // default

                },
            },
            {
                timeoutInSeconds: 30,
            },
        );

        // Mengonversi stream menjadi Blob
        const pdfBlob = await streamToBlob(pdfStream as unknown as Readable);

        // Membuat URL untuk Blob
        const url = URL.createObjectURL(pdfBlob);

        // Membuat link untuk download dan klik secara otomatis
        const a = document.createElement('a');
        a.href = url;
        a.download = `Report-${formatDateToIndonesian(new Date())}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // Membebaskan memori URL yang telah dibuat
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error during PDF conversion:", error);
    }
};

