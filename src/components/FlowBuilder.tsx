import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  NodeTypes
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import styled from 'styled-components';
import { useFlowBuilder } from '../hooks/useFlowBuilder';
import { NodePalette } from './NodePalette';
import { SettingsPanel } from './SettingsPanel';
import { Toolbar } from './Toolbar';
import { TextNode } from './CustomNodes';
import { FlowNode, FlowEdge } from '../types/flow';

const FlowContainer = styled.div`
  width: 100vw;
  height: 100vh;
  position: relative;
`;

const nodeTypes: NodeTypes = {
  text: TextNode,
};

export const FlowBuilder: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<any>(null);
  const [selectedNode, setSelectedNode] = React.useState<Node | null>(null);
  const [selectedEdge, setSelectedEdge] = React.useState<Edge | null>(null);

  const {
    addNode,
    addEdge,
    selectNode,
    selectEdge,
    resetFlow
  } = useFlowBuilder();

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge: Edge = {
        id: `edge-${Date.now()}`,
        source: params.source!,
        target: params.target!,
        type: 'default'
      };
      addEdge(newEdge as FlowEdge);
      setEdges((eds) => [...eds, newEdge]);
    },
    [addEdge, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const data = event.dataTransfer.getData('application/reactflow');

      if (typeof data === 'undefined' || !reactFlowBounds || !reactFlowInstance) {
        return;
      }

      const { type } = JSON.parse(data);
      
      // Convert screen coordinates to flow coordinates
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode: FlowNode = {
        id: `${type}-${Date.now()}`,
        type: type as FlowNode['type'],
        position,
        data: { 
          label: type.charAt(0).toUpperCase() + type.slice(1),
          content: ''
        }
      };

      addNode(newNode);
      setNodes((nds) => [...nds, newNode as Node]);
    },
    [reactFlowInstance, addNode, setNodes]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
    setSelectedEdge(null);
    selectNode(node.id);
  }, [selectNode]);

  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    setSelectedEdge(edge);
    setSelectedNode(null);
    selectEdge(edge.id);
  }, [selectEdge]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
    selectNode(null);
    selectEdge(null);
  }, [selectNode, selectEdge]);

  const onInit = useCallback((instance: any) => {
    setReactFlowInstance(instance);
  }, []);

  const handleSave = () => {
    // Validation: Check if there are more than one nodes and more than one node has empty target handles
    if (nodes.length > 1) {
      const nodesWithEmptyTargets = nodes.filter(node => {
        const incomingEdges = edges.filter(edge => edge.target === node.id);
        return incomingEdges.length === 0;
      });
      
      if (nodesWithEmptyTargets.length > 1) {
        alert('Error: More than one node has empty target handles. Please connect all nodes properly.');
        return;
      }
    }
    
    const flowData = { nodes, edges };
    localStorage.setItem('flowData', JSON.stringify(flowData));
    alert('Flow saved successfully!');
  };

  const handleLoad = () => {
    const savedData = localStorage.getItem('flowData');
    if (savedData) {
      const flowData = JSON.parse(savedData);
      setNodes(flowData.nodes);
      setEdges(flowData.edges);
      alert('Flow loaded successfully!');
    } else {
      alert('No saved flow found!');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the flow?')) {
      setNodes([]);
      setEdges([]);
      resetFlow();
    }
  };

  const handleExport = () => {
    const flowData = { nodes, edges };
    const dataStr = JSON.stringify(flowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flow-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <FlowContainer ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <Background />
        <MiniMap />
      </ReactFlow>
      <NodePalette onNodeSelect={(type) => {
        // Handle node selection from palette
        console.log('Selected node type:', type);
      }} />
      <Toolbar
        onSave={handleSave}
        onLoad={handleLoad}
        onReset={handleReset}
        onExport={handleExport}
      />
      {selectedNode ? (
        <SettingsPanel
          selectedNode={selectedNode as FlowNode}
          onNodeUpdate={(nodeId, updates) => {
            setNodes(nds => nds.map(node => 
              node.id === nodeId ? { ...node, ...updates } : node
            ));
          }}
          onNodeDelete={(nodeId) => {
            setNodes(nds => nds.filter(node => node.id !== nodeId));
            setEdges(eds => eds.filter(edge => 
              edge.source !== nodeId && edge.target !== nodeId
            ));
            setSelectedNode(null);
          }}
          onClose={() => setSelectedNode(null)}
        />
      ) : (
        <NodePalette onNodeSelect={(type) => {
          console.log('Selected node type:', type);
        }} />
      )}
    </FlowContainer>
  );
};
