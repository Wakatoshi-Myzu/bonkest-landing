import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const allocation = [
  {
    label: "Liquidity Pool",
    pct: "40%",
    desc: "Locked for 2 years",
    color: "#000000",
  },
  {
    label: "Staking Rewards",
    pct: "20%",
    desc: "Community distribution",
    color: "#e3ff40",
  },
  {
    label: "Marketing",
    pct: "15%",
    desc: "Growth & partnerships",
    color: "#cccccc",
  },
  {
    label: "Team (Vested)",
    pct: "15%",
    desc: "12-month linear vest",
    color: "#999999",
  },
  {
    label: "CEX Listing",
    pct: "10%",
    desc: "Exchange allocation",
    color: "#666666",
  },
];

const tokenStats = [
  { label: "Total Supply", value: "1,000,000,000", icon: "ph:coins-bold" },
  {
    label: "Token Symbol",
    value: "$BONK",
    icon: "ph:currency-circle-dollar-bold",
  },
  { label: "Network", value: "ETH / BSC / SOL", icon: "ph:shuffle-bold" },
  { label: "Buy/Sell Tax", value: "0% / 0%", icon: "ph:percent-bold" },
  { label: "Contract", value: "Renounced", icon: "ph:lock-key-bold" },
];

export default function TokenomicsSection() {
  return (
    <section id="tokenomics" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="absolute top-40 left-0 w-72 h-72 rounded-full border-[3px] border-black/5 -translate-x-1/3" />
        <div className="absolute bottom-20 right-0 w-80 h-80 rounded-full border-[3px] border-black/5 translate-x-1/2" />
      </div>

      <div className="page-wrap relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-5 inline-block">Tokenomics</span>
          <h2 className="section-heading mt-5 mb-5">
            <span className="bg-black text-[#e3ff40] px-2 -ml-2 inline-block">
              $BONK
            </span>{" "}
            Supply
          </h2>
          <p className="section-sub mx-auto">
            Fair launch with zero taxes and a fully community-owned supply. No
            presale allocations for insiders.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="w-full space-y-2.5">
              {allocation.map((item) => (
                <div
                  key={item.label}
                  className="brutal-card !shadow-[3px_3px_0px_#000] p-3 flex items-center gap-3 relative overflow-hidden group hover:!shadow-[5px_5px_0px_#000] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all duration-150"
                >
                  <div
                    className="absolute -top-1 -right-1 text-3xl sm:text-4xl font-heading text-black/[0.04] leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {item.pct}
                  </div>

                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px]"
                    style={{
                      backgroundColor: item.color,
                      boxShadow: "0 0 0 1px #000",
                    }}
                  />

                  <span
                    className="w-[14px] h-[14px] rounded-[4px] border-[2px] border-black flex-shrink-0 relative ml-2"
                    style={{ backgroundColor: item.color }}
                  />

                  <div className="flex-1 min-w-0">
                    <span className="font-sans font-bold text-sm">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-black/50 ml-2">
                      {item.desc}
                    </span>
                  </div>

                  <span className="font-heading text-base bg-black text-[#e3ff40] px-2.5 py-1 rounded-md border-2 border-black mr-1">
                    {item.pct}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="space-y-3"
          >
            {tokenStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                }}
                className="brutal-card !shadow-[3px_3px_0px_#000] p-4 flex items-center gap-3 relative overflow-hidden group hover:!shadow-[5px_5px_0px_#000] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all duration-150"
              >
                <div className="w-9 h-9 rounded-xl border-[3px] border-black bg-[#e3ff40] flex items-center justify-center shadow-[2px_2px_0px_#000] flex-shrink-0 group-hover:shadow-[3px_3px_0px_#000] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all duration-150">
                  <Icon icon={stat.icon} className="w-5 h-5 text-black" />
                </div>

                <span className="font-sans font-bold text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 bg-black text-white rounded-full border-2 border-black flex-shrink-0">
                  {stat.label}
                </span>

                <span className="font-heading text-base sm:text-lg text-black text-right ml-auto flex-shrink-0">
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
