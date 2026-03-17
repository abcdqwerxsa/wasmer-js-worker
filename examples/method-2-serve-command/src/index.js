// Hello World Edge JS Worker
async function handler(request) {
    const response = {
        message: "Hello World from Wasmer Edge!",
        method: request.method,
        url: request.url,
        timestamp: new Date().toISOString()
    };

    return new Response(JSON.stringify(response, null, 2), {
        headers: {
            "content-type": "application/json",
            "access-control-allow-origin": "*"
        }
    });
}

addEventListener("fetch", (fetchEvent) => {
    fetchEvent.respondWith(handler(fetchEvent.request));
});
