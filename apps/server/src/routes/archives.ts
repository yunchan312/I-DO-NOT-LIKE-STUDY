import { Router, type Request, type Response } from "express";
import mysql from "mysql2/promise";

const router = Router();

let pool: mysql.Pool | null = null;

export function setPool(p: mysql.Pool) {
  pool = p;
}

interface ArchiveRow {
  id: number;
  name: string;
  created_at: Date;
  word_count?: number;
}

// GET /api/archives - 모든 아카이브 리스트 반환
router.get("/", async (_req: Request, res: Response): Promise<void> => {
  if (!pool) {
    res.status(500).json({ error: "Database connection not initialized" });
    return;
  }

  try {
    // archive 리스트 조회 (각 archive의 단어 개수도 함께)
    const query = `
      SELECT 
        a.id,
        a.name,
        a.created_at,
        COUNT(w.id) as word_count
      FROM archive a
      LEFT JOIN words w ON a.id = w.archive_id
      GROUP BY a.id, a.name, a.created_at
      ORDER BY a.created_at DESC
    `;

    const [rows] = await pool.query<mysql.RowDataPacket[]>(query);

    res.json({
      success: true,
      data: rows as ArchiveRow[],
      count: rows.length,
    });
  } catch (error) {
    console.error("Error fetching archives:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    const errorDetails = error instanceof Error ? error.stack : String(error);
    console.error("Error details:", errorDetails);
    res.status(500).json({
      error: "Failed to fetch archives",
      message: errorMessage,
      details:
        process.env.NODE_ENV === "development" ? errorDetails : undefined,
    });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  if (!pool) {
    res.status(500).json({ error: "Database connection not initialized" });
    return;
  }

  try {
    const { id } = req.params;

    // 숫자 변환 및 유효성 검사
    const archiveId = Number(id);
    if (isNaN(archiveId)) {
      res.status(400).json({ error: "Invalid archive ID" });
      return;
    }

    const query = "DELETE FROM archive WHERE id = ?";
    const [result] = await pool.query(query, [archiveId]);

    res.json({
      success: true,
      message: "Successfully deleted",
      affectedRows: (result as any).affectedRows,
    });
  } catch (error) {
    console.error("Error deleting archive:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    const errorDetails = error instanceof Error ? error.stack : String(error);
    res.status(500).json({
      error: "Failed to delete archive",
      message: errorMessage,
      details:
        process.env.NODE_ENV === "development" ? errorDetails : undefined,
    });
  }
});

export default router;
