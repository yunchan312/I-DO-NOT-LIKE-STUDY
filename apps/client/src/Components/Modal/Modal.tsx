import { useState, type ReactNode } from "react";
import cn from "classnames";

const Modal = ({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className: string;
}) => {
  const [modal, setModal] = useState(false);
  const toggle = () => {
    setModal((prev) => !prev);
  };
  return (
    <>
      <button className={cn(className, "btn")} onClick={toggle}>
        {title}
      </button>

      {modal && (
        <div
          onClick={toggle}
          className="absolute bg-black/20 top-0 left-0 w-full h-full z-50 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[700px] w-[50vw] bg-white rounded-md px-5 pt-3 pb-10"
          >
            <div className="text-end cursor-pointer" onClick={toggle}>
              X
            </div>
            {children}
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
