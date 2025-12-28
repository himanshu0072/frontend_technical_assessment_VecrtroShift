import { useEffect } from "react";
import BaseNode from "./BaseNode";

export default function ConstantNode({ data }) {
  useEffect(() => {
    if (data) data.value = "constant";
  }, [data]);

  return (
    <BaseNode title="Constant" inputs={[]} outputs={[{ id: "value" }]}>
      <div>Outputs a constant value</div>
    </BaseNode>
  );
}
