import React from 'react';
import styled from 'styled-components';
import { NodeTemplate } from '../types/flow';

const PaletteContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 16px;
  min-width: 200px;
  z-index: 1000;
`;

const PaletteTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  text-align: center;
`;

const NodeItem = styled.div<{ color: string }>`
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s ease;
  background: ${props => props.color || '#6b7280'}15;
  border: 1px solid ${props => props.color || '#6b7280'}30;

  &:hover {
    background: ${props => props.color || '#6b7280'}25;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &:active {
    cursor: grabbing;
  }
`;

const NodeIcon = styled.div`
  font-size: 20px;
  margin-right: 12px;
  width: 24px;
  text-align: center;
`;

const NodeInfo = styled.div`
  flex: 1;
`;

const NodeLabel = styled.div`
  font-weight: 500;
  font-size: 14px;
  color: #374151;
  margin-bottom: 2px;
`;

const NodeDescription = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const nodeTemplates: NodeTemplate[] = [
  {
    type: 'text',
    label: 'Text Message',
    icon: '💬',
    color: '#3b82f6',
    description: 'Send a text message to user'
  }
];

interface NodePaletteProps {
  onNodeSelect: (nodeType: NodeTemplate['type']) => void;
}

export const NodePalette: React.FC<NodePaletteProps> = ({ onNodeSelect }) => {
  const handleDragStart = (e: React.DragEvent, nodeType: NodeTemplate['type']) => {
    e.dataTransfer.setData('application/reactflow', JSON.stringify({ type: nodeType }));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <PaletteContainer>
      <PaletteTitle>Node Types</PaletteTitle>
      {nodeTemplates.map((template) => (
        <NodeItem
          key={template.type}
          color={template.color}
          draggable
          onDragStart={(e) => handleDragStart(e, template.type)}
          onClick={() => onNodeSelect(template.type)}
        >
          <NodeIcon>{template.icon}</NodeIcon>
          <NodeInfo>
            <NodeLabel>{template.label}</NodeLabel>
            <NodeDescription>{template.description}</NodeDescription>
          </NodeInfo>
        </NodeItem>
      ))}
    </PaletteContainer>
  );
};
