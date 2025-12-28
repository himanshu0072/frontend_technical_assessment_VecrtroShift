import BaseNode from "./BaseNode";

export default function DelayNode() {
  return (
    <BaseNode
      title="Delay"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
    >
      <div>Simulates a delay</div>
    </BaseNode>
  );
}
