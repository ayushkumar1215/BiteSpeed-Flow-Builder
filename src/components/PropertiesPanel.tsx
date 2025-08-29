import React from 'react';
import styled from 'styled-components';

const PanelContainer = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 16px;
  min-width: 250px;
  z-index: 1000;
`;

const PanelTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  text-align: center;
`;

const NoSelection = styled.div`
  text-align: center;
  color: #6b7280;
  font-size: 14px;
  padding: 20px;
`;

interface PropertiesPanelProps {
  selectedNode: any;
  selectedEdge: any;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedNode,
  selectedEdge
}) => {
  if (!selectedNode && !selectedEdge) {
    return (
      <PanelContainer>
        <PanelTitle>Properties</PanelTitle>
        <NoSelection>
          Select a node or edge to edit its properties
        </NoSelection>
      </PanelContainer>
    );
  }

  return (
    <PanelContainer>
      <PanelTitle>
        {selectedNode ? 'Node Properties' : 'Edge Properties'}
      </PanelTitle>
      <div>
        {selectedNode && (
          <div>
            <p>Node ID: {selectedNode.id}</p>
            <p>Type: {selectedNode.type}</p>
            <p>Label: {selectedNode.data?.label}</p>
          </div>
        )}
        {selectedEdge && (
          <div>
            <p>Edge ID: {selectedEdge.id}</p>
            <p>From: {selectedEdge.source}</p>
            <p>To: {selectedEdge.target}</p>
          </div>
        )}
      </div>
    </PanelContainer>
  );
};
