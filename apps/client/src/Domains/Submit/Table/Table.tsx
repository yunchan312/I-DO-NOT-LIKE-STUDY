import type { WordsInterface } from "@/types";

const Table = ({
  data,
  dataSetter,
  btn,
}: {
  data: WordsInterface[];
  dataSetter: (newData: WordsInterface[]) => void;
  btn?: boolean;
}) => {
  const onDelete = (e: any) => {
    const targetIdx = e.currentTarget.id;
    const temp = data;
    const newData = [...temp.slice(0, targetIdx), ...temp.slice(targetIdx + 1)];

    dataSetter(newData);
  };
  const fetchData = (d: WordsInterface, i: number) => (
    <tr key={i}>
      <th>{i + 1}</th>
      <td>{d.english}</td>
      <td>{d.korean}</td>
      {btn && (
        <td>
          <button
            id={`${i}`}
            className="btn btn-error size-7 text-white"
            onClick={onDelete}
          >
            X
          </button>
        </td>
      )}
    </tr>
  );

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th>English</th>
            <th>Korean</th>
          </tr>
        </thead>

        <tbody>{data.map((d, i) => fetchData(d, i))}</tbody>
      </table>
    </div>
  );
};

export default Table;
