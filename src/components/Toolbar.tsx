import React from 'react';
import styled from 'styled-components';

const ToolbarContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 12px;
  display: flex;
  gap: 8px;
  z-index: 1000;
`;

const Button = styled.button`
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: #2563eb;
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled(Button)`
  background: #6b7280;

  &:hover {
    background: #4b5563;
  }
`;

interface ToolbarProps {
  onSave: () => void;
  onLoad: () => void;
  onReset: () => void;
  onExport: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onSave,
  onLoad,
  onReset,
  onExport
}) => {
  return (
    <ToolbarContainer>
      <Button onClick={onSave}>Save</Button>
      <Button onClick={onLoad}>Load</Button>
      <SecondaryButton onClick={onReset}>Reset</SecondaryButton>
      <SecondaryButton onClick={onExport}>Export</SecondaryButton>
    </ToolbarContainer>
  );
};
