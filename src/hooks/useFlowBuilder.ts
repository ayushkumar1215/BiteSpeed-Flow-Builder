import { useState, useCallback } from 'react';
import { FlowNode, FlowEdge, FlowBuilderState } from '../types/flow';

const initialFlowState: FlowBuilderState = {
  nodes: [],
  edges: [],
  selectedNode: null,
  selectedEdge: null,
  isDragging: false,
  zoom: 1,
  pan: { x: 0, y: 0 }
};

export const useFlowBuilder = () => {
  const [flowState, setFlowState] = useState<FlowBuilderState>(initialFlowState);

  const addNode = useCallback((node: FlowNode) => {
    setFlowState(prev => ({
      ...prev,
      nodes: [...prev.nodes, node]
    }));
  }, []);

  const updateNode = useCallback((nodeId: string, updates: Partial<FlowNode>) => {
    setFlowState(prev => ({
      ...prev,
      nodes: prev.nodes.map(node => 
        node.id === nodeId ? { ...node, ...updates } : node
      )
    }));
  }, []);

  const deleteNode = useCallback((nodeId: string) => {
    setFlowState(prev => ({
      ...prev,
      nodes: prev.nodes.filter(node => node.id !== nodeId),
      edges: prev.edges.filter(edge => 
        edge.source !== nodeId && edge.target !== nodeId
      )
    }));
  }, []);

  const addEdge = useCallback((edge: FlowEdge) => {
    setFlowState(prev => ({
      ...prev,
      edges: [...prev.edges, edge]
    }));
  }, []);

  const updateEdge = useCallback((edgeId: string, updates: Partial<FlowEdge>) => {
    setFlowState(prev => ({
      ...prev,
      edges: prev.edges.map(edge => 
        edge.id === edgeId ? { ...edge, ...updates } : edge
      )
    }));
  }, []);

  const deleteEdge = useCallback((edgeId: string) => {
    setFlowState(prev => ({
      ...prev,
      edges: prev.edges.filter(edge => edge.id !== edgeId)
    }));
  }, []);

  const selectNode = useCallback((nodeId: string | null) => {
    setFlowState(prev => ({
      ...prev,
      selectedNode: nodeId,
      selectedEdge: null
    }));
  }, []);

  const selectEdge = useCallback((edgeId: string | null) => {
    setFlowState(prev => ({
      ...prev,
      selectedEdge: edgeId,
      selectedNode: null
    }));
  }, []);

  const setZoom = useCallback((zoom: number) => {
    setFlowState(prev => ({
      ...prev,
      zoom
    }));
  }, []);

  const setPan = useCallback((pan: { x: number; y: number }) => {
    setFlowState(prev => ({
      ...prev,
      pan
    }));
  }, []);

  const resetFlow = useCallback(() => {
    setFlowState(initialFlowState);
  }, []);

  return {
    flowState,
    addNode,
    updateNode,
    deleteNode,
    addEdge,
    updateEdge,
    deleteEdge,
    selectNode,
    selectEdge,
    setZoom,
    setPan,
    resetFlow
  };
};
