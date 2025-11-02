import { Router, type Request, type Response } from "express";
import mysql from "mysql2/promise";

const router = Router();

// pool을 외부에서 주입받도록 수정할 수 있지만, 일단 간단하게 import
// 실제로는 index.ts에서 pool을 export하고 여기서 import하는 것이 좋습니다
let pool: mysql.Pool | null = null;

export function setPool(p: mysql.Pool) {
  pool = p;
}

// POST /api/test
router.get("/", async (_req: Request, res: Response) => {
  if (!pool) {
    res.status(500).json({ error: "Database connection not initialized" });
    return;
  }

  try {
    const query = `
    SELECT English, Korean, id
    FROM words
    ORDER BY RAND()
    LIMIT 50;
    `;

    const [rows] = await pool.query(query);

    res.json({
      success: true,
      result: rows,
    });
  } catch (error) {
    console.error("Error saving words:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    const errorDetails = error instanceof Error ? error.stack : String(error);
    console.error("Error details:", errorDetails);
    res.status(500).json({
      error: "Failed to save words",
      message: errorMessage,
      details:
        process.env.NODE_ENV === "development" ? errorDetails : undefined,
    });
  }
});

router.post("/wrong", async (_req: Request, res: Response) => {
  if (!pool) {
    res.status(500).json({ error: "Database connection not initialized" });
    return;
  }

  try {
    const { words_id } = _req.body;

    if (!words_id) {
      res.status(400).json({ error: "Missing 'words_id' in request body" });
      return;
    }

    const query = `INSERT INTO wrong (words_id) VALUES (?);`;
    await pool.query(query, [words_id]);

    res.json({
      success: true,
      message: "Wrong word successfully added.",
    });
  } catch (error) {
    console.error("Error adding wrong word:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      error: "Failed to add wrong word",
      message: errorMessage,
    });
  }
});

export default router;
