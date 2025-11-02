import cn from "classnames";
import { useState } from "react";
import type { MouseEvent } from "react";
import Study from "@/assets/study_kychann.png";
import Exam from "@/assets/test_kychann.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [cardHover, setCardHover] = useState<string | null>(null);
  const nav = useNavigate();

  const onHover = (e: MouseEvent<HTMLElement>) => {
    setCardHover(e.currentTarget.id);
  };
  const onLeave = () => {
    setCardHover(null);
  };

  return (
    <div className="mt-10">
      <div className="gap-3 flex">
        <section
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
          key="card1"
          id="card1"
          className={cn(
            "homeCard bg-green-300",
            cardHover === "card1" ? "w-4/5" : cardHover ? "w-1/5" : "w-1/2"
          )}
          style={{
            backgroundImage: `url(${Study})`,
          }}
          onClick={() => nav("/submit")}
        >
          <p className="z-50">Submit Today's Words</p>
          <div className="w-full h-full bg-black/20 absolute top-0 left-0" />
        </section>

        <section
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
          key="card2"
          id="card2"
          className={cn(
            "homeCard bg-pink-300",
            cardHover === "card2" ? "w-4/5" : cardHover ? "w-1/5" : "w-1/2"
          )}
          style={{
            backgroundImage: `url(${Exam})`,
          }}
          onClick={() => nav("/archive")}
        >
          <p className="z-50">My Words Archives</p>
          <div className="w-full h-full bg-black/20 absolute top-0 left-0" />
        </section>
      </div>

      <section className="mt-8 text-center">
        <p className="font-paper-700 text-3xl">Are You Ready for Exam?</p>
        <button className="btn btn-neutral mt-2" onClick={() => nav("/exam")}>
          Go for Exam
        </button>
      </section>
    </div>
  );
};

export default Home;

