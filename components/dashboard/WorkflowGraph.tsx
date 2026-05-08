"use client";

import { useEffect, useMemo } from 'react';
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
import { useWorkflowMetrics } from '@/lib/useSimulatedData';

// ── Custom node components ──────────────────────────────────────────────────

const SubmissionNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <div className="w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center relative">
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>upload_file</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Submission</div>
      <motion.div key={data.rate} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="font-caption text-caption text-on-surface-variant mt-xs">
        {data.rate?.toLocaleString()} / hr
      </motion.div>
    </div>
    <Handle type="source" position={Position.Right} className="opacity-0" />
  </div>
);

const ValidationNode = ({ data }: any) => {
  const isHot = (data.latency ?? 42) > 60 || data.isBottleneck;
  return (
    <div className="flex flex-col items-center gap-md bg-transparent">
      <Handle type="target" position={Position.Left} className="opacity-0" />
      <motion.div
        animate={{ boxShadow: isHot
          ? ['0 0 15px rgba(255,80,80,0.2)', '0 0 35px rgba(255,80,80,0.45)', '0 0 15px rgba(255,80,80,0.2)']
          : ['0 0 10px rgba(255,184,0,0.1)', '0 0 30px rgba(255,184,0,0.3)', '0 0 10px rgba(255,184,0,0.1)'] }}
        transition={{ repeat: Infinity, duration: isHot ? 1.2 : 2 }}
        className={`w-20 h-20 rounded-full bg-surface-container-high flex items-center justify-center relative ${isHot ? 'border-2 border-error/60' : 'border border-primary-fixed-dim/60'}`}
      >
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full shadow-[0_0_8px_rgba(255,180,171,0.6)] animate-pulse" />
        <span className={`material-symbols-outlined ${isHot ? 'text-error' : 'text-primary-fixed'}`} style={{ fontVariationSettings: "'FILL' 0" }}>rule</span>
      </motion.div>
      <div className="text-center">
        <div className={`font-data-label text-data-label ${isHot ? 'text-error' : 'text-primary-fixed'}`}>Validation</div>
        <motion.div key={data.latency} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="font-caption text-caption text-error mt-xs">{data.latency}ms latency</motion.div>
      </div>
      <Handle type="source" position={Position.Right} className="opacity-0" />
    </div>
  );
};

const FinancialNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <Handle type="target" position={Position.Left} className="opacity-0" />
    <div className={`w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center relative ${data.isBottleneck ? 'border-2 border-error/60' : 'border border-outline-variant/40'}`}>
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>account_balance</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Financial</div>
      <motion.div key={data.queued} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="font-caption text-caption text-on-surface-variant mt-xs">{data.queued?.toLocaleString()} queued</motion.div>
    </div>
    <Handle type="source" position={Position.Right} className="opacity-0" />
  </div>
);

const DisbursementNode = ({ data }: any) => (
  <div className="flex flex-col items-center gap-md bg-transparent">
    <Handle type="target" position={Position.Left} className="opacity-0" />
    <div className={`w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center relative ${data.isBottleneck ? 'border-2 border-error/60' : 'border border-outline-variant/40'}`}>
      <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 0" }}>payments</span>
    </div>
    <div className="text-center">
      <div className="font-data-label text-data-label text-on-surface">Disbursement</div>
      <motion.div key={data.status} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="font-caption text-caption text-on-surface-variant mt-xs">{data.status}</motion.div>
    </div>
  </div>
);

const nodeTypes = {
  submission: SubmissionNode,
  validation: ValidationNode,
  financial: FinancialNode,
  disbursement: DisbursementNode,
};

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true,  style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3',                  style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4',                  style: { stroke: 'rgba(255,184,0,0.5)', strokeWidth: 2 } },
];

export function WorkflowGraph() {
  const m = useWorkflowMetrics(3000);

  const liveNodes = useMemo(() => [
    { id: '1', type: 'submission'   as const, position: { x: 50,  y: 100 }, data: { rate:    m.submissionRate,    isBottleneck: m.bottleneckNode === 'submission'   && m.bottleneckActive } },
    { id: '2', type: 'validation'   as const, position: { x: 250, y: 90  }, data: { latency: m.validationLatency, isBottleneck: m.bottleneckNode === 'validation'   && m.bottleneckActive } },
    { id: '3', type: 'financial'    as const, position: { x: 450, y: 100 }, data: { queued:  m.financialQueued,   isBottleneck: m.bottleneckNode === 'financial'    && m.bottleneckActive } },
    { id: '4', type: 'disbursement' as const, position: { x: 650, y: 100 }, data: { status:  m.disbursementStatus,isBottleneck: m.bottleneckNode === 'disbursement' && m.bottleneckActive } },
  ], [m]);

  const [nodes, setNodes, onNodesChange] = useNodesState(liveNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  useEffect(() => { setNodes(liveNodes); }, [liveNodes, setNodes]);

  return (
    <div className="flex-1 rounded-lg bg-surface-container-lowest/50 border border-outline-variant/20 relative overflow-hidden flex items-center justify-center h-full min-h-[300px]">
      {/* Backend status badge */}
      <div className={`absolute top-2 right-2 z-10 flex items-center gap-xs px-sm py-xs rounded-full text-caption font-caption border ${m.systemHealth === 'healthy' ? 'bg-surface-container-high border-outline-variant/20 text-on-surface-variant' : m.systemHealth === 'critical' ? 'bg-error-container/20 border-error/30 text-error' : 'bg-primary-container/10 border-primary-fixed-dim/30 text-primary-fixed-dim'}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${m.systemHealth === 'healthy' ? 'bg-primary-container' : m.systemHealth === 'critical' ? 'bg-error' : 'bg-primary-fixed-dim'} animate-pulse`} />
        {m.systemHealth}
      </div>
      <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes} fitView proOptions={{ hideAttribution: true }}>
        <Background gap={12} size={1} color="rgba(255, 255, 255, 0.05)" />
      </ReactFlow>
    </div>
  );
}
