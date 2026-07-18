import { Icon } from "@iconify/react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const phases = [
  {
    phase: "Phase 1 — Foundation",
    status: "completed",
    timeframe: "Q1 2024",
    items: [
      "Token contract deployment & audit",
      "Initial liquidity pool creation",
      "Community launch & marketing kickoff",
      "Whitepaper publication",
    ],
  },
  {
    phase: "Phase 2 — Growth",
    status: "completed",
    timeframe: "Q2 2024",
    items: [
      "CEX listings (5+ exchanges)",
      "Staking platform launch",
      "Governance DAO formation",
      "Strategic partnerships",
    ],
  },
  {
    phase: "Phase 3 — Expansion",
    status: "active",
    timeframe: "Q3 2024",
    items: [
      "BONKEST DEX launch",
      "Cross-chain bridge integration",
      "Mobile wallet release",
      "NFT collection drop",
    ],
  },
  {
    phase: "Phase 4 — Ecosystem",
    status: "upcoming",
    timeframe: "Q4 2024",
    items: [
      "Launchpad platform for new projects",
      "Real-world payment integrations",
      "DeFi lending & borrowing",
      "Global brand ambassadors program",
    ],
  },
];

const statusStyles: Record<string, string> = {
  completed: "bg-[#e3ff40] text-black",
  active: "bg-black text-white",
  upcoming: "bg-gray-100 text-black/50",
};

export default function RoadmapSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="roadmap" className="section">
      <div className="page-wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-5 inline-block">Roadmap</span>
          <h2 className="section-heading mt-5 mb-5">
            Our{" "}
            <span className="bg-black text-[#e3ff40] px-2 -ml-2 inline-block">
              Journey
            </span>
          </h2>
          <p className="section-sub mx-auto">
            A transparent look at our milestones and what&apos;s coming next for
            BONKEST.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {phases.map((phase, i) => {
            const isOpen = openIndex === i;
            const isActive = phase.status === "active";
            const isCompleted = phase.status === "completed";

            return (
              <motion.div
                key={phase.phase}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                }}
                className={`brutal-accordion-item ${isOpen ? "active" : ""}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`flex-shrink-0 w-3 h-3 rounded-full border-[2px] border-black ${isCompleted ? "bg-black" : isActive ? "bg-[#e3ff40] brutal-pulse" : "bg-white"}`}
                  />

                  <div className="flex-1 min-w-0">
                    <span className="font-heading text-base sm:text-lg uppercase block truncate">
                      {phase.phase}
                    </span>
                    <span className="font-sans font-bold text-xs text-black/50 uppercase tracking-wider">
                      {phase.timeframe}
                    </span>
                  </div>

                  <span
                    className={`font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border-[2px] border-black ${statusStyles[phase.status]}`}
                  >
                    {phase.status === "completed"
                      ? "Done"
                      : phase.status === "active"
                        ? "Live"
                        : "Next"}
                  </span>

                  <Icon
                    icon="ph:caret-down-bold"
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0">
                        <div className="h-[2px] bg-black mb-4" />
                        <ul className="space-y-2">
                          {phase.items.map((item, idx) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2, delay: idx * 0.04 }}
                              className="flex items-start gap-3"
                            >
                              {isCompleted ? (
                                <span className="mt-1 w-5 h-5 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                                  <Icon
                                    icon="ph:check-bold"
                                    className="w-3 h-3 text-[#e3ff40]"
                                  />
                                </span>
                              ) : isActive ? (
                                <span className="mt-1.5 w-3 h-3 rounded-full bg-black border-[2px] border-black flex-shrink-0" />
                              ) : (
                                <span className="mt-1.5 w-3 h-3 rounded-full border-[2px] border-black flex-shrink-0" />
                              )}
                              <span
                                className={`font-sans text-sm leading-snug flex-1 ${isCompleted ? "line-through text-black/40" : "text-black/70"}`}
                              >
                                {item}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
