import { useNavigate } from "react-router-dom";

const NoList = ({ btnText, nav }: { btnText?: string; nav?: string }) => {
  const navigation = useNavigate();
  return (
    <div className="w-full flex flex-col items-center justify-center py-10">
      <div className="text-3xl font-paper-800">No Data</div>
      <div className="text-sm font-paper-200">
        What don't you make new Archive?
      </div>

      {btnText && (
        <button
          className="btn btn-neutral my-2"
          onClick={() => {
            if (nav) {
              navigation(nav);
            }
          }}
        >
          {btnText}
        </button>
      )}
    </div>
  );
};

export default NoList;
