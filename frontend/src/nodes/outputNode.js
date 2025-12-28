import { useEffect } from "react";
import BaseNode from "./BaseNode";

export default function OutputNode({ data }) {
  // check node data is present for pipeline serialization
  useEffect(() => {
    if (data) {
      data.label = "Output";
    }
  }, [data]);

  return (
    <BaseNode title="Output" inputs={[{ id: "value" }]} outputs={[]}>
      <div
        style={{
          fontSize: "14px",
          color: "#555",
        }}
      >
        Output Node
      </div>
    </BaseNode>
  );
}
