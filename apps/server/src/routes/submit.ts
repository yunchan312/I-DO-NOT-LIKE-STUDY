import { Router, type Request, type Response } from "express";
import mysql from "mysql2/promise";

const router = Router();

// pool을 외부에서 주입받도록 수정할 수 있지만, 일단 간단하게 import
// 실제로는 index.ts에서 pool을 export하고 여기서 import하는 것이 좋습니다
let pool: mysql.Pool | null = null;

export function setPool(p: mysql.Pool) {
  pool = p;
}

interface WordsInterface {
  korean: string;
  english: string;
}

interface SubmitRequest {
  archiveName: string;
  words: WordsInterface[];
}

// POST /api/submit - archiveName과 WordsInterface[]를 받아서 archive 생성 후 WORDS 테이블에 저장
router.post("/", async (req: Request, res: Response): Promise<void> => {
  if (!pool) {
    res.status(500).json({ error: "Database connection not initialized" });
    return;
  }

  try {
    const { archiveName, words }: SubmitRequest = req.body;

    // 유효성 검사
    if (
      !archiveName ||
      typeof archiveName !== "string" ||
      archiveName.trim() === ""
    ) {
      res.status(400).json({
        error: "archiveName is required and must be a non-empty string",
      });
      return;
    }

    if (!Array.isArray(words) || words.length === 0) {
      res.status(400).json({ error: "words must be a non-empty array" });
      return;
    }

    // 각 단어의 유효성 검사
    for (const word of words) {
      if (!word.english || !word.korean) {
        res
          .status(400)
          .json({ error: "Each word must have both english and korean" });
        return;
      }
    }

    // 트랜잭션 시작
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // archive 생성
      const [archiveResult] = await connection.execute<mysql.ResultSetHeader>(
        "INSERT INTO archive (name) VALUES (?)",
        [archiveName.trim()]
      );
      const archiveId = archiveResult.insertId;

      // WORDS 테이블에 저장 (bulk insert)
      // 컬럼명이 대문자로 시작: English, Korean
      const insertQuery =
        "INSERT INTO words (English, Korean, archive_id) VALUES ?";
      const values = words.map((word) => [
        word.english,
        word.korean,
        archiveId,
      ]);

      // mysql2에서 bulk insert는 query 메서드를 사용해야 함
      const [result] = await connection.query<mysql.ResultSetHeader>(
        insertQuery,
        [values]
      );

      // 트랜잭션 커밋
      await connection.commit();
      connection.release();

      res.json({
        success: true,
        message: `${words.length} words saved successfully to archive "${archiveName}"`,
        archiveId,
        archiveName: archiveName.trim(),
        insertedId: result.insertId,
        affectedRows: result.affectedRows,
      });
    } catch (error) {
      // 트랜잭션 롤백
      await connection.rollback();
      connection.release();
      throw error;
    }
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

export default router;
