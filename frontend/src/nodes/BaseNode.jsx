import { Handle, Position } from "reactflow";

export default function BaseNode({
  title,
  inputs = [],
  outputs = [],
  children,
}) {
  return (
    <div
      style={{
        minWidth: 200,
        padding: 10,
        border: "1px solid #d1d5db",
        borderRadius: 8,
        background: "white",
        position: "relative",
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 8 }}>{title}</div>

      {/*  INPUT HANDLES (LEFT) */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          id={input.id}
          type="target"
          position={Position.Left}
          isConnectable={true}
          style={{
            top: 40 + index * 20,
            background: "#22c55e",
            pointerEvents: "all",
          }}
        />
      ))}

      {children}

      {/* OUTPUT HANDLES (RIGHT) */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          id={output.id}
          type="source"
          position={Position.Right}
          isConnectable={true}
          style={{
            top: 40 + index * 20,
            background: "#6366f1",
            pointerEvents: "all",
          }}
        />
      ))}
    </div>
  );
}
