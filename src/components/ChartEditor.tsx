import { useState } from "react";

interface ChartEditorProps {
  data: { name: string; calls: number }[];
  onSave: (newData: { name: string; calls: number }[]) => void;
}

export const ChartEditor: React.FC<ChartEditorProps> = ({ data, onSave }) => {
  const [editable, setEditable] = useState([...data]);

  const updateValue = (index: number, value: number) => {
    const updated = [...editable];
    updated[index].calls = value;
    setEditable(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Edit Call Data
      </h2>
      {editable.map((item, i) => (
        <div key={i} className="flex items-center justify-between mb-2">
          <span className="font-medium">{item.name}</span>
          <input
            type="number"
            value={item.calls}
            onChange={(e) => updateValue(i, Number(e.target.value))}
            className="border rounded px-2 py-1 w-24 text-center"
          />
        </div>
      ))}
      <button
        onClick={() => onSave(editable)}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      >
        Save Changes
      </button>
    </div>
  );
};
