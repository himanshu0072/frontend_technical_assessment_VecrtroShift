export async function submitPipeline(nodes, edges) {
  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nodes: nodes.map((n) => ({ id: n.id })),
        edges: edges.map((e) => ({
          source: e.source,
          target: e.target,
        })),
      }),
    });

    const result = await response.json();

    alert(
      `Pipeline Analysis:
      
Nodes: ${result.num_nodes}
Edges: ${result.num_edges}
Is DAG: ${result.is_dag ? "Yes" : "No"}`
    );
  } catch (error) {
    alert("Error submitting pipeline");
    console.error(error);
  }
}
