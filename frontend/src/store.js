// store.js

import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

export const useStore = create((set, get) => ({
  /* -------------------- STATE -------------------- */
  nodeIDs: {},
  nodes: [],
  edges: [],

  /* -------------------- NODE ID -------------------- */
  getNodeID: (type) => {
    const nodeIDs = { ...get().nodeIDs };
    nodeIDs[type] = (nodeIDs[type] || 0) + 1;

    set({ nodeIDs });

    return `${type}-${nodeIDs[type]}`;
  },

  /* -------------------- ADD NODE -------------------- */
  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  /* -------------------- NODE CHANGES -------------------- */
  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    })),

  /* -------------------- EDGE CHANGES -------------------- */
  onEdgesChange: (changes) =>
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    })),

  /* -------------------- CONNECT (CRITICAL FIX) -------------------- */
  onConnect: (connection) =>
    set((state) => ({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          markerEnd: {
            type: MarkerType.Arrow,
            height: 20,
            width: 20,
          },
        },
        state.edges
      ),
    })),

  /* -------------------- UPDATE NODE DATA -------------------- */
  updateNodeField: (nodeId, fieldName, fieldValue) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, [fieldName]: fieldValue } }
          : node
      ),
    })),
}));
