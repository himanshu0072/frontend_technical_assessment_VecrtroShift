import BaseNode from "./BaseNode";

export default function LoggerNode() {
  return (
    <BaseNode title="Logger" inputs={[{ id: "input" }]} outputs={[]}>
      <div>Logs incoming data</div>
    </BaseNode>
  );
}
