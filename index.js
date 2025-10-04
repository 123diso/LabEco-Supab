require("dotenv").config();

const express = require("express");
const path = require("path");
const { createServer } = require("http");

const productsRouter = require("./server/routes/products.router");
const usersRouter = require("./server/routes/users.router");
const ordersRouter = require("./server/routes/orders.router");
const postsRouter = require("./server/routes/posts.router");

const app = express();
const httpServer = createServer(app);
const PORT = process.env.PORT || 5050;

app.use(express.json());

app.use(express.static(path.join(__dirname, "app")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "app", "index.html"));
});

app.get("/health", (_req, res) => {
  res.status(200).send({ ok: true });
});

app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/posts", postsRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

httpServer.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`→ App:    http://localhost:${PORT}/`);
  console.log(`→ Health: http://localhost:${PORT}/health`);
  console.log(`\n Para configurar la base de datos ejecuta:`);
  console.log(`   node setup-database.js`);
});
