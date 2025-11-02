import { apiClient } from "@/axios";
import { type WordItem } from "@/types";
import { useEffect, useState } from "react";
import Card from "./Card";

const Random = () => {
  const [data, setData] = useState<WordItem[]>([]);
  const getRandomList = async () => {
    const data = await apiClient.get("/api/test");

    setData(data.data.result);
  };

  useEffect(() => {
    getRandomList();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {data.map((d) => (
        <div key={d.id}>
          <Card wordData={d} />
        </div>
      ))}
    </div>
  );
};

export default Random;
