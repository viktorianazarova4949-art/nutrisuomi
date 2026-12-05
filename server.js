const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");
const recipesController = require("./src/controllers/recipesController");

function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  let contents;

  try {
    contents = fs.readFileSync(envPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  for (const line of contents.split(/\r?\n/)) {
    const match = line.trim().match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match || process.env[match[1]] !== undefined) continue;

    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "").trim();
    }

    process.env[match[1]] = value;
  }
}

loadEnvFile();

const port = Number(process.env.PORT) || 3000;
const viewsDirectory = path.join(__dirname, "src", "views");
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 16_384) {
        reject(new Error("Тело запроса слишком большое."));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Некорректный JSON в запросе."));
      }
    });
    request.on("error", reject);
  });
}

function serveView(urlPath, response) {
  const requestedFile = urlPath === "/" ? "index.html" : urlPath.slice(1);
  const filePath = path.resolve(viewsDirectory, requestedFile);
  if (!filePath.startsWith(`${viewsDirectory}${path.sep}`)) {
    sendJson(response, 404, { error: "Страница не найдена." });
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendJson(response, 404, { error: "Страница не найдена." });
      return;
    }
    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream"
    });
    response.end(content);
  });
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  try {
    if (request.method === "GET" && url.pathname === "/api/stores") {
      sendJson(response, 200, recipesController.getStores());
    } else if (request.method === "GET" && url.pathname === "/api/products") {
      sendJson(response, 200, recipesController.getProducts(url.searchParams.get("store")));
    } else if (request.method === "GET" && url.pathname === "/api/recipes") {
      sendJson(response, 200, recipesController.getRecipes(url.searchParams.get("store")));
    } else if (request.method === "POST" && url.pathname === "/api/grok/recipes") {
      const body = await readJson(request);
      const result = await recipesController.generateRecipes(body);
      sendJson(response, 200, result);
    } else if (request.method === "GET" && !url.pathname.startsWith("/api/")) {
      serveView(decodeURIComponent(url.pathname), response);
    } else {
      sendJson(response, 404, { error: "Маршрут не найден." });
    }
  } catch (error) {
    const statusCode = error.statusCode || 500;
    sendJson(response, statusCode, {
      error: statusCode === 500 ? "Не удалось выполнить запрос. Попробуйте ещё раз." : error.message
    });
  }
});

server.listen(port, () => {
  console.log(`NutriSuomi running at http://localhost:${port}`);
});
