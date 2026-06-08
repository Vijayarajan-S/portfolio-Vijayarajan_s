"use client";

import { motion } from "framer-motion";

const stages = [
  {
    title: "Ingest",
    caption: "Kafka streams and S3 landing zones",
  },
  {
    title: "Refine",
    caption: "PySpark jobs and Medallion layers",
  },
  {
    title: "Serve",
    caption: "ClickHouse, Power BI, and Superset",
  },
  {
    title: "Augment",
    caption: "RAG copilots with Azure OpenAI",
  },
];

export function PipelineDiagram() {
  return (
    <div className="pipeline-grid">
      {stages.map((stage, index) => (
        <motion.div
          key={stage.title}
          className="pipeline-node"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: index * 0.08, duration: 0.45 }}
          whileHover={{ y: -4, scale: 1.01 }}
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-secondary">
            Stage 0{index + 1}
          </p>
          <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
            {stage.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted">{stage.caption}</p>
        </motion.div>
      ))}
    </div>
  );
}