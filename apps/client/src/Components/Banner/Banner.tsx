import { useNavigate } from "react-router-dom";

const Banner = ({ text }: { text: string }) => {
  const nav = useNavigate();
  return (
    <div className="bg-center bg-cover h-[20vh] flex flex-col gap-2 items-center justify-center bg-black rounded-xl text-white mb-6 text-2xl">
      {text}
      <button className="btn btn-outline h-fit py-1" onClick={() => nav(-1)}>
        Go Back
      </button>
    </div>
  );
};

export default Banner;
