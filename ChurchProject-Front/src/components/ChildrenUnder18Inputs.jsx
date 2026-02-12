import CustomInput from "./custom/CustomInput";

export default function ChildrenUnder18Inputs({
  children,
  onAdd,
  onUpdate,
  onRemove,
  onClear
}) {
  return (
    <div className="border rounded-lg p-3 space-y-2">
      <label className="font-medium">Hijos menores de 18</label>

      {children.map((child, index) => (
        <div key={index} className="flex gap-2 items-end">
          <CustomInput
            label="Nombre"
            value={child.name}
            onChange={(value) =>
              onUpdate(index, "name", value)
            }
          />

          <CustomInput
            label="Edad"
            type="number"
            min={0}
            max={17}
            value={child.age}
            onChange={(value) =>
              onUpdate(index, "age", value)
            }
          />

          <button
            type="button"
            onClick={() => onRemove(index)}
            className="bg-red-500 text-white px-2 py-1 rounded text-sm h-9"
          >
            ✕
          </button>
        </div>
      ))}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onAdd}
          className="bg-green-600 text-white px-3 py-1 rounded text-sm"
        >
          + Agregar hijo menor
        </button>

        <button
          type="button"
          onClick={onClear}
          className="text-sm text-red-500"
        >
          Quitar hijos menores
        </button>
      </div>
    </div>
  );
}

