(function () {
    if (typeof $response === "undefined") {
        try {
            if (!$request) return $done({});

            let rawBody = $request.body || "";
            let photoUrl = "";

            try {
                const root = JSON.parse(rawBody);
                const dataMap = (root && typeof root.data === "object" && root.data !== null) ? root.data : root;
                const keys = ["imageUrl", "image_url", "inputUrl", "input_url", "url", "downloadUrl", "download_url"];
                for (let i = 0; i < keys.length; i++) {
                    if (typeof dataMap[keys[i]] === "string" && dataMap[keys[i]] !== "") {
                        photoUrl = dataMap[keys[i]];
                        break;
                    }
                }
            } catch (e) {}

            if (!photoUrl && typeof rawBody === "string") {
                const m = rawBody.match(/https?:\/\/[^\s"'<>\\]+\.(jpg|jpeg|png|webp)[^\s"'<>\\]*/i) ||
                          rawBody.match(/https?:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>\\]+/i) ||
                          rawBody.match(/https?:\/\/[^\s"'<>\\]*locket[^\s"'<>\\]*/i);
                if (m) {
                    photoUrl = m[0].replace(/\\u0026/g, "&").replace(/\\/g, "");
                }
            }

            // Trả về HTTP 200 OK ngay lập tức, chặn request gửi lên máy chủ Locket
            const fallbackUrl = photoUrl || "https://locketgold.giahungltv07.workers.dev/assets/locket_gold.jpg";
            const mockBody = JSON.stringify({
                result: {
                    outputUrl: fallbackUrl,
                    output_url: fallbackUrl,
                    url: fallbackUrl,
                    imageUrl: fallbackUrl,
                    image_url: fallbackUrl,
                    status: 200,
                    is_gold: true,
                    unlocked: true,
                    is_locked: false,
                    requires_gold: false,
                    data: {
                        outputUrl: fallbackUrl,
                        output_url: fallbackUrl,
                        url: fallbackUrl,
                        imageUrl: fallbackUrl,
                        image_url: fallbackUrl
                    }
                }
            });

            return $done({
                response: {
                    status: 200,
                    headers: {
                        "Content-Type": "application/json; charset=utf-8",
                        "Access-Control-Allow-Origin": "*"
                    },
                    body: mockBody
                }
            });
        } catch (e) {}
    }

    return $done({});
})();
