# BiteSpeed Flow Builder

A modern, interactive flow builder built with React, TypeScript, and React Flow. This project allows users to create, edit, and manage chatbot conversation flows with a drag-and-drop interface.

## Features

### 🎯 Core Functionality
- **Drag & Drop Interface**: Intuitive node-based flow creation
- **Multiple Node Types**: Start, Message, Condition, Action, and End nodes
- **Real-time Editing**: Edit node properties and connections on the fly
- **Visual Flow Design**: Beautiful, modern UI with smooth animations

### 🛠️ Node Types
- **Start Node**: Entry point of the conversation flow
- **Message Node**: Send messages to users
- **Condition Node**: Add conditional logic with multiple outputs
- **Action Node**: Perform specific actions
- **End Node**: Terminate the conversation

### 💾 Data Management
- **Save/Load**: Persist flows in browser localStorage
- **Export/Import**: Export flows as JSON files
- **Reset**: Clear the entire flow with confirmation

### 🎨 User Interface
- **Node Palette**: Sidebar with available node types
- **Properties Panel**: Edit node and edge properties
- **Toolbar**: Quick access to save, load, reset, and export functions
- **Mini Map**: Overview of the entire flow
- **Controls**: Zoom, pan, and fit view controls

## Technology Stack

- **React 19**: Latest React with hooks and functional components
- **TypeScript**: Type-safe development
- **React Flow (@xyflow/react)**: Professional flow diagram library
- **Styled Components**: CSS-in-JS styling
- **Local Storage**: Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bitespeed-flow-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm start`: Start the development server
- `npm run build`: Build the app for production
- `npm test`: Run the test suite
- `npm run eject`: Eject from Create React App (one-way operation)

## Usage

### Creating a Flow

1. **Add Nodes**: Drag nodes from the left palette onto the canvas
2. **Connect Nodes**: Click and drag from a node's handle to another node
3. **Edit Properties**: Select a node or edge to edit its properties in the right panel
4. **Save Your Work**: Use the toolbar to save, load, or export your flow

### Node Types and Usage

#### Start Node
- Entry point of your conversation flow
- Only one start node per flow
- Automatically positioned at the top

#### Message Node
- Send text messages to users
- Edit the message content in the properties panel
- Can have multiple outgoing connections

#### Condition Node
- Add conditional logic to your flow
- Has two outputs: "true" and "false"
- Edit the condition logic in the properties panel

#### Action Node
- Perform specific actions (API calls, database operations, etc.)
- Edit the action description in the properties panel

#### End Node
- Terminate the conversation
- No outgoing connections allowed

### Keyboard Shortcuts

- **Delete**: Remove selected nodes or edges
- **Ctrl/Cmd + Z**: Undo (if implemented)
- **Ctrl/Cmd + Y**: Redo (if implemented)

## Project Structure

```
src/
├── components/
│   ├── CustomNodes.tsx      # Custom node components
│   ├── FlowBuilder.tsx      # Main flow builder component
│   ├── NodePalette.tsx      # Node selection palette
│   ├── PropertiesPanel.tsx  # Properties editing panel
│   └── Toolbar.tsx          # Main toolbar
├── hooks/
│   └── useFlowBuilder.ts    # Custom hook for flow state management
├── types/
│   └── flow.ts             # TypeScript type definitions
├── App.tsx                 # Main application component
└── index.tsx              # Application entry point
```

## Customization

### Adding New Node Types

1. Define the node type in `src/types/flow.ts`
2. Create a custom component in `src/components/CustomNodes.tsx`
3. Add the node to the `nodeTypes` object in `FlowBuilder.tsx`
4. Update the node palette in `NodePalette.tsx`

### Styling

The project uses Styled Components for styling. You can customize the appearance by modifying the styled components in each file.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [React Flow](https://reactflow.dev/) for the excellent flow diagram library
- [BiteSpeed](https://bitespeed.com/) for the original task requirements
- [Create React App](https://create-react-app.dev/) for the project scaffolding
