import { useEffect, useState, type FormEvent } from "react";
import Table from "./Table";
import { useForm } from "react-hook-form";
import cn from "classnames";
import { isEnglish, isKorean } from "@/Utils/util";

import type { WordsInterface } from "@/types";
import axios from "axios";
import Modal from "@/Components/Modal";
import Toast from "@/Components/Toast";
import Notice from "./Notice";

// axios 인스턴스 생성 - 개발 환경에서 서버 포트로 직접 연결
const apiClient = axios.create({
  baseURL: import.meta.env.DEV ? "http://localhost:4000" : "",
});

const Submit = () => {
  const [data, setData] = useState<WordsInterface[]>([]);
  const [archiveErr, setArchiveErr] = useState(false);
  const [toast, setToast] = useState(false);
  const [toastType, setToastType] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const dataSetter = (newData: WordsInterface[]) => {
    setData(newData);
  };

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<WordsInterface>();

  const onAppend = (formData: WordsInterface) => {
    setData((prev) => (prev ? [...prev, formData] : [formData]));
    setFocus("english");
    reset();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setArchiveErr(false);

    // archive input 요소 찾기
    const archiveInput = (e.currentTarget as HTMLFormElement).querySelector(
      "#archive"
    ) as HTMLInputElement | null;

    if (!archiveInput) {
      setArchiveErr(true);
      return;
    }

    const archiveName = archiveInput.value;

    if (!archiveName) {
      setArchiveErr(true);
      return;
    }

    try {
      const response = await apiClient.post("/api/submit", {
        archiveName,
        words: data,
      });
      console.log("Submit success:", response.data);
      setToastType(response.data.success);
      setToast(true);
      setSubmitted(true);
      // 성공 후 데이터 초기화 및 모달 닫기
      setData([]);
    } catch (err) {
      console.error("Submit error:", err);
      setArchiveErr(true);
    }
  };

  const remainFunc = (bool: boolean) => {
    setSubmitted(bool);
  };

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => {
      setToast(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <>
      {toast && (
        <Toast
          success={toastType}
          message={toastType ? "Successfully Submitted" : "Error Occurred"}
        />
      )}
      <form
        className="border border-neutral-200 rounded-md px-5 py-5"
        onSubmit={handleSubmit(onAppend)}
      >
        <div className="flex items-center gap-1 mt-3">
          <input
            type="text"
            placeholder="English"
            className={cn("input w-full", errors.english && "input-error")}
            autoComplete="off"
            {...register("english", {
              required: true,
              validate: {
                isEnglish: (english) => {
                  if (!isEnglish(english)) {
                    return "Not an English";
                  }
                },
              },
            })}
          />
          <input
            type="text"
            placeholder="Korean"
            className={cn("input w-full", errors.korean && "input-error")}
            autoComplete="off"
            {...register("korean", {
              required: true,
              validate: {
                isKorean: (korean) => {
                  if (!isKorean(korean)) {
                    return "Not an Korean";
                  }
                },
              },
            })}
          />
          <button type="submit" className="btn btn-neutral">
            +
          </button>
        </div>
      </form>

      <div className="mt-10">
        {submitted ? (
          <>
            <Notice remainFunc={remainFunc} />
          </>
        ) : (
          <>
            <div className="font-paper-700">
              English & Korean
              {data.length > 0 && (
                <Modal
                  title="Submit"
                  className="btn btn-neutral h-fit py-1 font-paper-300 ml-2"
                >
                  <form
                    onSubmit={onSubmit}
                    className="flex items-center justify-around flex-col"
                  >
                    <div className="text-center text-2xl">Are you sure?</div>
                    <div className="text-sm font-paper-200 text-center">
                      Please name your Word of the Day archive
                    </div>

                    <input
                      type="text"
                      id="archive"
                      placeholder="Name you archive"
                      className={cn(
                        "input w-[90%] mx-auto my-5 font-paper-300",
                        archiveErr ? "input-error" : "input-neutral"
                      )}
                      autoComplete="off"
                    />

                    <input
                      type="submit"
                      value="Submit"
                      className="btn btn-neutral self-end mr-6"
                    />
                  </form>
                </Modal>
              )}
            </div>
            <Table data={data} dataSetter={dataSetter} btn={true} />
          </>
        )}
      </div>
    </>
  );
};

export default Submit;
