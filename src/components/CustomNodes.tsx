import React from 'react';
import { Handle, Position } from '@xyflow/react';
import styled from 'styled-components';
import { FlowNode } from '../types/flow';

const NodeContainer = styled.div<{ selected: boolean }>`
  padding: 12px;
  border-radius: 8px;
  border: 2px solid ${props => props.selected ? '#3b82f6' : '#e5e7eb'};
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  min-width: 150px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    transform: translateY(-1px);
  }
`;

const NodeTitle = styled.div`
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
  text-align: center;
`;

const NodeContent = styled.div`
  font-size: 12px;
  opacity: 0.9;
  text-align: center;
  word-break: break-word;
`;

const NodeIcon = styled.div`
  text-align: center;
  font-size: 20px;
  margin-bottom: 8px;
`;

interface CustomNodeProps {
  data: FlowNode['data'];
  selected: boolean;
}

export const TextNode: React.FC<CustomNodeProps> = ({ data, selected }) => (
  <NodeContainer selected={selected}>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <NodeIcon>💬</NodeIcon>
    <NodeTitle>{data.label}</NodeTitle>
    {data.content && <NodeContent>{data.content}</NodeContent>}
  </NodeContainer>
);
