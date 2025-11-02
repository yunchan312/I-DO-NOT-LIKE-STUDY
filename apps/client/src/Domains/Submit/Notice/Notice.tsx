import { useNavigate } from "react-router-dom";

const Notice = ({ remainFunc }: { remainFunc: (bool: boolean) => void }) => {
  const nav = useNavigate();
  return (
    <div className="text-center font-paper-600 flex flex-1 flex-col items-center justify-center gap-3">
      <div>
        <div className="text-2xl">
          Your submission has been successfully submitted.
        </div>
        <div className="text-sm font-paper-200">
          Would you like to check the archive?
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => nav("/archive")}
          className="btn btn-neutral w-fit"
        >
          Go to Archives
        </button>

        <button
          onClick={() => remainFunc(false)}
          className="btn btn-outline w-fit"
        >
          Add more words
        </button>
      </div>
    </div>
  );
};

export default Notice;
