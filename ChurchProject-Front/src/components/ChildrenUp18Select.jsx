import { useState } from "react";
import CustomSelect from "./custom/CustomSelect";

export default function ChildrenUp18Select({
  value,        // array
  options,
  onAdd,
  onRemove
}) {
  const [selected, setSelected] = useState("");

  const availableOptions = options.filter(
    (opt) => !value.includes(opt.value)
  );

  return (
    <div className="border rounded-lg p-3 space-y-2">
      <label className="font-medium">Hijos mayores de 18 (Convivientes)</label>

      <div className="flex gap-2">
        <CustomSelect
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          options={availableOptions}
        />

        <button
          type="button"
          onClick={() => {
            if (!selected) return;
            onAdd([...value, selected]);
            setSelected("");
          }}
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
        >
          Agregar
        </button>
      </div>

      {/* LISTADO */}
      {value.length > 0 && (
        <ul className="space-y-1">
          {value.map((id) => {
            const label = options.find(o => o.value === id)?.label;
            return (
              <li
                key={id}
                className="flex justify-between items-center bg-gray-100 px-2 py-1 rounded"
              >
                <span>{label}</span>
                <button
                  type="button"
                  onClick={() =>
                    onAdd(value.filter(v => v !== id))
                  }
                  className="text-red-500 text-sm"
                >
                  Quitar
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        onClick={onRemove}
        className="text-sm text-red-500"
      >
        Quitar hijos mayores
      </button>
    </div>
  );
}

