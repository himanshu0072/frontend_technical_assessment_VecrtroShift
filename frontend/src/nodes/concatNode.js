import BaseNode from "./BaseNode";

export default function ConcatNode() {
  return (
    <BaseNode
      title="Concat"
      inputs={[{ id: "a" }, { id: "b" }]}
      outputs={[{ id: "result" }]}
    >
      <div>Concatenates two inputs</div>
    </BaseNode>
  );
}
