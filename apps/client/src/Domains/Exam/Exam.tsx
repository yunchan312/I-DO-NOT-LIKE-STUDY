import Banner from "@/Components/Banner";
import Random from "@/assets/rock_kychann.jpeg";
import Archive from "@/assets/flower_kychann.jpeg";
import { useNavigate } from "react-router-dom";

const Exam = () => {
  const nav = useNavigate();
  return (
    <>
      <Banner text="Choose Exam Type" />

      <div className="flex gap-2 w-full">
        <div
          className="homeCard w-1/2 group hover:w-4/5" // group을 여기로 이동
          style={{
            backgroundImage: `url(${Random})`,
          }}
          onClick={() => nav(`/exam/random`)}
        >
          <div className="w-full h-full absolute z-40 bg-black/20 top-0 left-0" />
          <p className="z-50 group-hover:text-5xl transition-all duration-300">
            Random Test
          </p>
        </div>

        <div
          className="homeCard w-1/2 group hover:w-4/5"
          style={{
            backgroundImage: `url(${Archive})`,
          }}
          onClick={() => nav("/exam/archive")}
        >
          <div className="w-full h-full absolute z-40 bg-black/20 top-0 left-0" />
          <p className="z-50 group-hover:text-5xl transition-all duration-300">
            Archive Test
          </p>
        </div>
      </div>
    </>
  );
};

export default Exam;
