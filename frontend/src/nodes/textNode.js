import { useState, useEffect, useMemo, useRef } from "react";
import BaseNode from "./BaseNode";
import { useUpdateNodeInternals } from "reactflow";

/**
 * Extract valid JS variable names inside {{ }}
 */
function extractVariables(text) {
  const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
  const vars = new Set();
  let match;

  while ((match = regex.exec(text)) !== null) {
    vars.add(match[1]);
  }

  return Array.from(vars);
}

export default function TextNode({ id, data }) {
  const updateNodeInternals = useUpdateNodeInternals();

  const [text, setText] = useState(data?.text || "");
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(text), [text]);

  // Auto resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

  // Sync data
  useEffect(() => {
    if (data) {
      data.text = text;
      data.variables = variables;
    }
  }, [text, variables, data]);

  const inputHandles = variables.map((variable) => ({
    id: variable, // e.g. "value"
  }));

  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  return (
    <BaseNode title="Text" inputs={inputHandles} outputs={[{ id: "value" }]}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text... Use {{value}} to create inputs"
        style={{
          width: "100%",
          resize: "none",
          overflow: "hidden",
          padding: "6px",
          boxSizing: "border-box",
          fontFamily: "inherit",
          border: "1px solid #d1d5db",
          borderRadius: "4px",
        }}
      />
    </BaseNode>
  );
}
