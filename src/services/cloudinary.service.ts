import type { UploadConfig } from "@/lib/types";
import { communicationProxyService } from "./communication-proxy.service";


export const cloudInaryService = {
    upload: async (image: File) => {
        const uploadConfig: UploadConfig = await communicationProxyService.get({
            url: "cloudinary/upload-signature",
        });

        const formData = new FormData();
        formData.append("file", image);
        formData.append("api_key", uploadConfig.apiKey);
        formData.append("timestamp", uploadConfig.timestamp);
        formData.append("signature", uploadConfig.signature);
        formData.append("folder", uploadConfig.folder);

        const uploadRes = await fetch(
            `https://api.cloudinary.com/v1_1/${uploadConfig.cloudName}/image/upload`,
            {
                method: "POST",
                body: formData,
            }
        );

        return (await uploadRes.json()).secure_url;
    }
}