import { Router, type Request, type Response } from "express";
import mysql from "mysql2/promise";

const router = Router();

let pool: mysql.Pool | null = null;

export function setPool(p: mysql.Pool) {
  pool = p;
}

interface WordRow {
  id: number;
  English: string;
  Korean: string;
  archive_id: number;
  created_at: Date;
}

interface WordResponse {
  id: number;
  english: string;
  korean: string;
}

// GET /api/wordList/:archiveId - 특정 아카이브의 단어들 반환
router.get(
  "/:archiveId",
  async (req: Request, res: Response): Promise<void> => {
    if (!pool) {
      res.status(500).json({ error: "Database connection not initialized" });
      return;
    }

    try {
      const archiveId = parseInt(req.params.archiveId, 10);

      // archiveId 유효성 검사
      if (isNaN(archiveId) || archiveId <= 0) {
        res.status(400).json({
          error: "Invalid archive ID",
          message: "archiveId must be a positive integer",
        });
        return;
      }

      // 아카이브 존재 확인
      const [archiveRows] = await pool.query<mysql.RowDataPacket[]>(
        "SELECT id FROM archive WHERE id = ?",
        [archiveId]
      );

      if (archiveRows.length === 0) {
        res.status(404).json({
          error: "Archive not found",
          message: `Archive with ID ${archiveId} does not exist`,
        });
        return;
      }

      // 해당 아카이브의 단어들 조회
      const query = `
      SELECT 
        id,
        English,
        Korean,
        archive_id,
        created_at
      FROM words
      WHERE archive_id = ?
      ORDER BY created_at ASC
    `;

      const [rows] = await pool.query<mysql.RowDataPacket[]>(query, [
        archiveId,
      ]);

      // 응답 형식 변환 (English/Korean → english/korean)
      const words: WordResponse[] = (rows as WordRow[]).map((row) => ({
        id: row.id,
        english: row.English,
        korean: row.Korean,
      }));

      res.json({
        success: true,
        data: words,
        count: words.length,
        archiveId,
      });
    } catch (error) {
      console.error("Error fetching word list:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      const errorDetails = error instanceof Error ? error.stack : String(error);
      console.error("Error details:", errorDetails);
      res.status(500).json({
        error: "Failed to fetch word list",
        message: errorMessage,
        details:
          process.env.NODE_ENV === "development" ? errorDetails : undefined,
      });
    }
  }
);

export default router;
