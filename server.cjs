"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const host = "127.0.0.1";
const port = Number(process.argv[2] || 8000);
const root = fs.realpathSync(__dirname);
const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav"
};

function sendStatus(response, code) {
    response.writeHead(code, {"Content-Type": "text/plain; charset=utf-8"});
    response.end(String(code));
}

const server = http.createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
        sendStatus(response, 405);
        return;
    }

    let route;
    try {
        route = decodeURIComponent(new URL(request.url, "http://" + host).pathname);
    } catch {
        sendStatus(response, 400);
        return;
    }
    if (route === "/") route = "/index.html";

    try {
        const file = await fs.promises.realpath(path.resolve(root, "." + route));
        const type = contentTypes[path.extname(file).toLowerCase()];
        if (!file.startsWith(root + path.sep) || !type) {
            sendStatus(response, 404);
            return;
        }
        const info = await fs.promises.stat(file);
        if (!info.isFile()) {
            sendStatus(response, 404);
            return;
        }
        response.writeHead(200, {
            "Content-Type": type,
            "Content-Length": info.size,
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        });

        if (request.method === "HEAD") {
            response.end();
            return;
        }
        const stream = fs.createReadStream(file);
        stream.on("error", () => response.destroy());
        response.on("close", () => stream.destroy());
        stream.pipe(response);
    } catch {
        if (response.headersSent) response.destroy();
        else sendStatus(response, 404);
    }
});

server.on("error", error => {
    console.error("Server gagal dijalankan: " + error.message);
    if (error.code === "EADDRINUSE") console.error("Coba jalankan node server.cjs 8001");
    process.exitCode = 1;
});
server.listen(port, host, () => {
    console.log("Candi Jago VR Tour: http://" + host + ":" + server.address().port);
});
