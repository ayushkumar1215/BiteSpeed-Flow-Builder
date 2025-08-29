import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FlowNode } from '../types/flow';

const PanelContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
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

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 4px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
  min-height: 100px;
  resize: vertical;
`;

const Button = styled.button`
  width: 100%;
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 8px;
`;

const DeleteButton = styled(Button)`
  background: #ef4444;
`;

interface SettingsPanelProps {
  selectedNode: FlowNode | null;
  onNodeUpdate: (nodeId: string, updates: Partial<FlowNode>) => void;
  onNodeDelete: (nodeId: string) => void;
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  selectedNode,
  onNodeUpdate,
  onNodeDelete,
  onClose
}) => {
  const [formData, setFormData] = useState({
    label: '',
    content: ''
  });

  useEffect(() => {
    if (selectedNode) {
      setFormData({
        label: selectedNode.data.label || '',
        content: selectedNode.data.content || ''
      });
    }
  }, [selectedNode]);

  const handleSave = () => {
    if (selectedNode) {
      const updates: Partial<FlowNode> = {
        data: {
          ...selectedNode.data,
          label: formData.label,
          content: formData.content
        }
      };
      onNodeUpdate(selectedNode.id, updates);
    }
  };

  const handleDelete = () => {
    if (selectedNode && window.confirm('Are you sure you want to delete this node?')) {
      onNodeDelete(selectedNode.id);
      onClose();
    }
  };

  if (!selectedNode) {
    return null;
  }

  return (
    <PanelContainer>
      <PanelTitle>Node Settings</PanelTitle>
      
      <FormGroup>
        <Label>Node Label</Label>
        <Input
          type="text"
          value={formData.label}
          onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
          placeholder="Enter node label"
        />
      </FormGroup>

      <FormGroup>
        <Label>Message Content</Label>
        <TextArea
          value={formData.content}
          onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
          placeholder="Enter your message content here..."
        />
      </FormGroup>

      <Button onClick={handleSave}>Save Changes</Button>
      <DeleteButton onClick={handleDelete}>Delete Node</DeleteButton>
    </PanelContainer>
  );
};
