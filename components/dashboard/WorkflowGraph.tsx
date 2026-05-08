"use client";

import { useCallback } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  Background,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';

// Custom Nodes based on the HTML
const SubmissionNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <div className="w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center z-10 relative">
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>upload_file</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Submission</div>
      <div className="font-caption text-caption text-on-surface-variant mt-xs">1,240 / hr</div>
    </div>
    <Handle type="source" position={Position.Right} className="opacity-0" />
  </div>
);

const ValidationNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <Handle type="target" position={Position.Left} className="opacity-0" />
    <motion.div 
      animate={{ boxShadow: ['0 0 10px rgba(255,184,0,0.1)', '0 0 30px rgba(255,184,0,0.3)', '0 0 10px rgba(255,184,0,0.1)'] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="w-20 h-20 rounded-full bg-surface-container-high border border-primary-fixed-dim/60 flex items-center justify-center z-10 relative shadow-[0_0_20px_rgba(255,184,0,0.15)]"
    >
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full shadow-[0_0_8px_rgba(255,180,171,0.6)] animate-pulse"></span>
      <span className="material-symbols-outlined text-primary-fixed" style={{ fontVariationSettings: "'FILL' 0" }}>rule</span>
    </motion.div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-primary-fixed">Validation</div>
      <div className="font-caption text-caption text-error mt-xs">42ms latency</div>
    </div>
    <Handle type="source" position={Position.Right} className="opacity-0" />
  </div>
);

const FinancialNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <Handle type="target" position={Position.Left} className="opacity-0" />
    <div className="w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center z-10 relative">
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>account_balance</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Financial</div>
      <div className="font-caption text-caption text-on-surface-variant mt-xs">890 queued</div>
    </div>
    <Handle type="source" position={Position.Right} className="opacity-0" />
  </div>
);

const DisbursementNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <Handle type="target" position={Position.Left} className="opacity-0" />
    <div className="w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center z-10 relative">
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>payments</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Disbursement</div>
      <div className="font-caption text-caption text-on-surface-variant mt-xs">Complete</div>
    </div>
  </div>
);

const nodeTypes = {
  submission: SubmissionNode,
  validation: ValidationNode,
  financial: FinancialNode,
  disbursement: DisbursementNode,
};

const initialNodes = [
  { id: '1', type: 'submission', position: { x: 50, y: 100 }, data: {} },
  { id: '2', type: 'validation', position: { x: 250, y: 90 }, data: {} },
  { id: '3', type: 'financial', position: { x: 450, y: 100 }, data: {} },
  { id: '4', type: 'disbursement', position: { x: 650, y: 100 }, data: {} },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
];

export function WorkflowGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="flex-1 rounded-lg bg-surface-container-lowest/50 border border-outline-variant/20 relative overflow-hidden flex items-center justify-center h-full min-h-[300px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={12} size={1} color="rgba(255, 255, 255, 0.05)" />
      </ReactFlow>
    </div>
  );
}
