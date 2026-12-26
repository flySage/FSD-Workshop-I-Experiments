import http from "node:http";

const PORT = Number(process.env.PORT) || 3000;
let students = [
  { id: 1, name: "Aarav", age: 20 },
  { id: 2, name: "Kabir", age: 22 }
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request body is too large."));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON request body."));
      }
    });
    req.on("error", reject);
  });
}

function validateStudent(data, partial = false) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return "Body must be a JSON object.";
  if (!partial && (typeof data.name !== "string" || !data.name.trim())) return "Name is required.";
  if (!partial && (!Number.isInteger(Number(data.age)) || Number(data.age) < 1)) return "Age must be a positive integer.";
  if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim())) return "Name must be a non-empty string.";
  if (data.age !== undefined && (!Number.isInteger(Number(data.age)) || Number(data.age) < 1)) return "Age must be a positive integer.";
  if (partial && data.name === undefined && data.age === undefined) return "Provide name or age to update.";
  return null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/students") {
    return sendJson(res, 200, students);
  }

  const match = pathname.match(/^\/students\/([^/]+)$/);
  if (match && req.method === "GET") {
    const student = students.find((item) => String(item.id) === match[1]);
    return student ? sendJson(res, 200, student) : sendJson(res, 404, { message: "Student not found." });
  }

  if (pathname === "/students" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const error = validateStudent(body);
      if (error) return sendJson(res, 400, { message: error });
      const student = { id: Date.now(), name: body.name.trim(), age: Number(body.age) };
      students.push(student);
      return sendJson(res, 201, student);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  if (match && req.method === "PUT") {
    try {
      const body = await readJsonBody(req);
      const error = validateStudent(body, true);
      if (error) return sendJson(res, 400, { message: error });
      const index = students.findIndex((item) => String(item.id) === match[1]);
      if (index < 0) return sendJson(res, 404, { message: "Student not found." });
      students[index] = {
        ...students[index],
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.age !== undefined ? { age: Number(body.age) } : {})
      };
      return sendJson(res, 200, students[index]);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  if (match && req.method === "DELETE") {
    const index = students.findIndex((item) => String(item.id) === match[1]);
    if (index < 0) return sendJson(res, 404, { message: "Student not found." });
    students.splice(index, 1);
    return sendJson(res, 200, { message: "Student deleted" });
  }

  return sendJson(res, 404, { message: "Route not found." });
});

server.listen(PORT, () => console.log(`Student CRUD server running at http://localhost:${PORT}`));
server.on("error", (error) => {
  console.error("Server error:", error.message);
  process.exitCode = 1;
});
