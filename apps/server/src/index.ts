import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql, { type PoolConnection } from "mysql2/promise";
import submitRouter, { setPool as setSubmitPool } from "./routes/submit.js";
import archivesRouter, {
  setPool as setArchivesPool,
} from "./routes/archives.js";
import wordListRouter, {
  setPool as setWordListPool,
} from "./routes/wordList.js";
import testRouter, { setPool as setTestListPool } from "./routes/test.js";

const app = express();
const PORT = process.env.PORT || 4000;

// MySQL 연결 설정
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// MySQL 연결 풀 생성
const pool = mysql.createPool(dbConfig);

// 라우터에 pool 전달
setSubmitPool(pool);
setArchivesPool(pool);
setWordListPool(pool);
setTestListPool(pool);

// 연결 테스트
pool
  .getConnection()
  .then((connection: PoolConnection) => {
    console.log("✅ MySQL connected successfully");
    connection.release();
  })
  .catch((error: unknown) => {
    console.error("❌ MySQL connection error:", error);
  });

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// DB 연결 상태 확인
app.get("/api/db/health", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 as connected");
    res.json({ status: "ok", message: "Database connected", data: rows });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "Database connection failed", error });
  }
});

// Routes
app.use("/api/submit", submitRouter);
app.use("/api/archives", archivesRouter);
app.use("/api/wordList", wordListRouter);
app.use("/api/test", testRouter);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
