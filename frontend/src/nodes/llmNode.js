import { useEffect, useState } from "react";
import BaseNode from "./BaseNode";

export default function LLMNode({ data }) {
  const [model, setModel] = useState(data?.model || "gpt-4");
  const [temperature, setTemperature] = useState(data?.temperature ?? 0.7);

  // Keep node data in sync for pipeline submission
  useEffect(() => {
    if (data) {
      data.model = model;
      data.temperature = temperature;
    }
  }, [model, temperature, data]);

  return (
    <BaseNode
      title="LLM"
      inputs={[{ id: "prompt" }]}
      outputs={[{ id: "response" }]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "12px" }}>
          Model
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            style={{ width: "100%", marginTop: "4px" }}
          >
            <option value="gpt-4">gpt-4</option>
            <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
          </select>
        </label>

        <label style={{ fontSize: "12px" }}>
          Temperature
          <input
            type="number"
            min={0}
            max={1}
            step={0.1}
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            style={{ width: "100%", marginTop: "4px" }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
