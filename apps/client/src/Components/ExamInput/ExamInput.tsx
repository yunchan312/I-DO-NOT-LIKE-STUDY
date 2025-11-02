import {
  useEffect,
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";
import cn from "classnames";
import { IoMdEye } from "react-icons/io";

const ExamInput = ({
  ans,
  a,
  setIsHint,
}: {
  ans: string[];
  a: string;
  setIsHint: Dispatch<SetStateAction<boolean>>;
}) => {
  const [isRight, setIsRight] = useState(false);
  const [bucket, setBucket] = useState(ans);
  const [hint, setHint] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "");
    if (bucket.includes(value)) {
      setBucket(ans.filter((an) => an !== value));
      setIsRight(true);
    }
  };

  useEffect(() => {
    if (hint) setIsHint(true);
  }, [hint]);

  return (
    <>
      <div
        className={cn(
          isRight ? "border-green-300" : "border-neutral-300",
          "flex border-b-2"
        )}
      >
        <input
          key={a}
          autoComplete="off"
          className="focus:outline-0 text-center"
          onChange={onChange}
          disabled={isRight}
        />
        <IoMdEye size={22} onClick={() => setHint(true)} />
      </div>
      <div>{hint && a}</div>
    </>
  );
};

export default ExamInput;
