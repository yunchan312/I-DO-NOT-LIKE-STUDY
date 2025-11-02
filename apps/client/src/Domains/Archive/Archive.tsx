import { useEffect, useState } from "react";
import axios from "axios";
import type { ArchiveItem, ArchivesResponse } from "@/types";
import { useNavigate } from "react-router-dom";
import Banner from "@/Components/Banner";
import NoList from "@/Components/NoList";

// axios 인스턴스 생성 - 개발 환경에서 서버 포트로 직접 연결
const apiClient = axios.create({
  baseURL: import.meta.env.DEV ? "http://localhost:4000" : "",
});

const Archive = () => {
  const [archives, setArchives] = useState<ArchiveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const nav = useNavigate();

  const fetchArchives = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<ArchivesResponse>("/api/archives");
      setArchives(response.data.data);
    } catch (err) {
      console.error("Failed to fetch archives:", err);
      setError("아카이브를 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const delArchive = async (id: number) => {
    try {
      const res = await apiClient.delete(`/api/archives/${id}`);
      if (res.data.success) {
        fetchArchives();
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchArchives();
  }, []);

  if (loading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <Banner text="My Archives" />
      {archives.length === 0 ? (
        <NoList nav="/submit" btnText="Make New Archive" />
      ) : (
        <ul className="space-y-2">
          {archives.map((archive) => (
            <li
              key={archive.id}
              onClick={() => nav(`/archive/${archive.id}/${archive.name}`)}
              className="border border-neutral-200 rounded-md p-4 hover:bg-neutral-50 relative cursor-pointer"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  delArchive(archive.id);
                }}
                className="btn size-6 absolute -right-2 -top-2 text-white btn-error rounded-full"
              >
                x
              </button>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-paper-700 text-lg">{archive.name}</h3>
                  <p className="text-sm text-neutral-500">
                    {new Date(archive.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-sm text-neutral-600 flex flex-col">
                  {archive.word_count} words
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Archive;
