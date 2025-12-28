import { useState, useEffect } from "react";
import BaseNode from "./BaseNode";

export default function InputNode({ data }) {
  const [name, setName] = useState(data?.name || "input");
  const [type, setType] = useState(data?.inputType || "Text");
  const [value, setValue] = useState(data?.value || "");

  useEffect(() => {
    if (data) {
      data.name = name;
      data.inputType = type;
      data.value = value;
    }
  }, [name, type, value, data]);

  return (
    <BaseNode title="Input" outputs={[{ id: "value" }]}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
        <input
          placeholder="Enter value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </BaseNode>
  );
}
