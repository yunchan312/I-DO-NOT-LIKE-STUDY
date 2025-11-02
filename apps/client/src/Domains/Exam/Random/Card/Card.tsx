import { apiClient } from "@/axios";
import type { ExamFormData, WordItem } from "@/types";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { IoMdBulb } from "react-icons/io";
import cn from "classnames";

const Card = ({ wordData }: { wordData: WordItem }) => {
  const { English: eng, Korean: kor } = wordData;
  const [ans, setAns] = useState<string[]>([]);
  const [bucket, setBucket] = useState<string[]>([]);
  const [hint, setHint] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [right, setRight] = useState(false);

  const { register, handleSubmit } = useForm<ExamFormData>();

  useEffect(() => {
    const data = kor.split(",").map((d) => d.replace(/\s/g, ""));
    setAns(data);
  }, [kor]);

  useEffect(() => {
    setBucket(ans);
  }, [ans]);

  const onClickHint = async () => {
    setHint(true);
    setWrong(true);
    await apiClient.post("/api/test/wrong", {
      words_id: wordData.id,
    });
  };

  const onSubmit = (data: ExamFormData) => {
    const submitted = Object.values(data);
    const notMatched = submitted.filter((sub) => !ans.includes(sub));

    if (notMatched.length > 0) onClickHint();
    else setRight(true);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border border-neutral-200 relative rounded-xl flex flex-col items-center py-10 gap-3"
    >
      {right || (
        <IoMdBulb
          size={27}
          className="absolute top-3 right-3 cursor-pointer"
          color="#FFE797"
          onClick={onClickHint}
        />
      )}
      <div
        className={cn(
          wrong && "text-red-500",
          right && "text-green-500",
          "text-3xl font-paper-700"
        )}
      >
        {eng}
      </div>
      <div className="flex flex-col gap-1">
        {bucket.map((a, i) => (
          <div key={i}>
            <div className={"border-neutral-300 flex border-b-2"}>
              <input
                disabled={right}
                key={a}
                autoComplete="off"
                className="focus:outline-0 text-center"
                {...register(`kor${i}`, { required: true })}
              />
            </div>
            <div>{hint && a}</div>
          </div>
        ))}

        {!hint && (
          <input
            type="submit"
            value={right ? "That is the Answer!" : "Submit"}
            className={cn(
              "btn mt-2 h-fit py-1",
              right ? "btn-ghost" : "btn-info"
            )}
          />
        )}
      </div>
    </form>
  );
};

export default Card;
