// Locket_VIP.module:
// locket_pb_req = type=http-request,pattern=^https:\/\/api\.locketcamera\.com\/generateFilteredImage,requires-body=1,max-size=5242880,script-path=https://raw.githubusercontent.com/Tobi2107/Tobi-LocketGold/main/shadowrocket/js/locket_photobooth.js?v=20261211_08
(function () {
    const FALLBACK = "https://raw.githubusercontent.com/Tobi2107/Tobi-LocketGold/main/shadowrocket/assets/locket_gold.jpg";
    const headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
    };

    function extractPhotoUrl(raw) {
        if (!raw || typeof raw !== "string") return "";
        try {
            const root = JSON.parse(raw);
            const src = (root && typeof root.data === "object" && root.data !== null) ? root.data : root;
            const keys = ["imageUrl", "image_url", "inputUrl", "input_url", "photoUrl", "photo_url", "url", "downloadUrl"];
            for (let i = 0; i < keys.length; i++) {
                const v = src[keys[i]];
                if (typeof v === "string" && v.indexOf("http") === 0) return v;
            }
        } catch (e) {}
        const m = raw.match(/https?:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>\\]+/i) ||
                  raw.match(/https?:\/\/[^\s"'<>\\]+\.(?:jpg|jpeg|png|webp)[^\s"'<>\\]*/i);
        return m ? m[0].replace(/\\u0026/g, "&").replace(/\\/g, "") : "";
    }

    function makeResponse(targetUrl) {
        return JSON.stringify({
            status: 200,
            outputUrl: targetUrl,
            output_url: targetUrl,
            url: targetUrl,
            imageUrl: targetUrl,
            image_url: targetUrl,
            result: {
                status: 200,
                outputUrl: targetUrl,
                output_url: targetUrl,
                url: targetUrl,
                imageUrl: targetUrl,
                image_url: targetUrl,
                is_gold: true,
                unlocked: true,
                requires_gold: false,
                data: {
                    outputUrl: targetUrl,
                    output_url: targetUrl,
                    url: targetUrl,
                    imageUrl: targetUrl,
                    image_url: targetUrl
                }
            }
        });
    }

    if (typeof $response === "undefined" && typeof $request !== "undefined") {
        const bodyStr = typeof $request.body === "string" ? $request.body : "";
        const ct = ($request.headers && ($request.headers["Content-Type"] || $request.headers["content-type"])) || "";
        const extracted = extractPhotoUrl(bodyStr);
        console.log("[OPTIC-PB] ct=" + ct + " len=" + bodyStr.length + " head=" + bodyStr.slice(0, 180) + " url=" + (extracted || "NONE"));
        return $done({
            response: {
                status: 200,
                headers: headers,
                body: makeResponse(extracted || FALLBACK)
            }
        });
    }

    const extracted = extractPhotoUrl(typeof $request !== "undefined" ? $request.body : "");
    return $done({
        status: 200,
        headers: headers,
        body: makeResponse(extracted || FALLBACK)
    });
})();
