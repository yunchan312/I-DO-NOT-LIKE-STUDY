import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import type { WordListResponse, WordItem } from "@/types";
import Table from "@/Domains/Submit/Table/Table";
import Banner from "@/Components/Banner";

// axios 인스턴스 생성 - 개발 환경에서 서버 포트로 직접 연결
const apiClient = axios.create({
  baseURL: import.meta.env.DEV ? "http://localhost:4000" : "",
});

const WordLists = () => {
  const { id, name } = useParams<{ id: string; name: string }>();
  const navigate = useNavigate();
  const [words, setWords] = useState<WordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWordList = async (archiveId: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<WordListResponse>(
        `/api/wordList/${archiveId}`
      );
      setWords(response.data.data);
    } catch (err) {
      console.error("Failed to fetch word list:", err);
      setError("단어 목록을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchWordList(id);
    } else {
      setError("아카이브 ID가 없습니다.");
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return (
      <div>
        <div>{error}</div>
        <button
          className="btn btn-neutral mt-4"
          onClick={() => navigate("/archive")}
        >
          아카이브로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div>
      <Banner text={`${name}`} />
      {words.length === 0 ? (
        <div>No Words</div>
      ) : (
        <div>
          <p className="mb-4 text-sm text-neutral-600">
            Total {words.length} words
          </p>
          <Table
            data={words.map((w) => ({
              english: w.English,
              korean: w.Korean,
            }))}
            dataSetter={() => {}}
          />
        </div>
      )}
    </div>
  );
};

export default WordLists;
