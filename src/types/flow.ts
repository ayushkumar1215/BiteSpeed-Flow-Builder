export interface FlowNode {
  id: string;
  type: 'text';
  position: { x: number; y: number };
  data: {
    label: string;
    content: string;
  };
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
  animated?: boolean;
}

export interface FlowData {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface NodeTemplate {
  type: FlowNode['type'];
  label: string;
  icon: string;
  color: string;
  description: string;
}

export interface FlowBuilderState {
  nodes: FlowNode[];
  edges: FlowEdge[];
  selectedNode: string | null;
  selectedEdge: string | null;
  isDragging: boolean;
  zoom: number;
  pan: { x: number; y: number };
}
