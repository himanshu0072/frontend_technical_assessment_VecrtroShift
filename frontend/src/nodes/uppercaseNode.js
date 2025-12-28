import BaseNode from "./BaseNode";

export default function UppercaseNode() {
  return (
    <BaseNode
      title="Uppercase"
      inputs={[{ id: "text" }]}
      outputs={[{ id: "result" }]}
    >
      <div>Converts text to UPPERCASE</div>
    </BaseNode>
  );
}
