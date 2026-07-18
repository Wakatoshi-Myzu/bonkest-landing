import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const stats = [
  { value: "2024", label: "Founded", icon: "ph:calendar-bold" },
  { value: "24.5K+", label: "Holders", icon: "ph:users-three-bold" },
  { value: "28%", label: "Staking APY", icon: "ph:chart-bar-bold" },
  { value: "$0", label: "Taxes", icon: "ph:diamond-bold" },
];

const partners = [
  "CoinGecko",
  "CoinMarketCap",
  "DEXTools",
  "Uniswap",
  "PancakeSwap",
  "Solscan",
];

export default function AboutSection() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="absolute top-20 right-0 w-80 h-80 rounded-full border-[3px] border-black/5 translate-x-1/3" />
        <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full border-[3px] border-black/5 -translate-x-1/2" />
      </div>

      <div className="page-wrap relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-block">About</span>
          <h2 className="section-heading mt-5 mb-5">
            Welcome to{" "}
            <span className="bg-black text-[#e3ff40] px-2 -ml-2 inline-block">
              BONKEST
            </span>
          </h2>
          <p className="section-sub mx-auto">
            BONKEST is more than just a meme — it&apos;s a movement. Built by
            the community, for the community. No VCs, no presale allocations, no
            BS. Just pure based energy.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="brutal-card p-6 text-center relative overflow-hidden group"
            >
              <div className="relative flex justify-center mb-4">
                <div className="w-12 h-12 rounded-xl border-[3px] border-black bg-[#e3ff40] flex items-center justify-center shadow-[3px_3px_0px_#000] group-hover:shadow-[5px_5px_0px_#000] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all duration-150">
                  <Icon icon={stat.icon} className="w-6 h-6 text-black" />
                </div>
              </div>

              <p className="stat-value mb-2 relative">{stat.value}</p>

              <span className="inline-block px-3 py-1 bg-black text-white font-sans font-bold text-[10px] uppercase tracking-[0.12em] rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3">
              <div className="h-[3px] w-8 bg-black" />
              <span className="font-sans font-bold text-xs uppercase tracking-[0.15em] text-black/50">
                Trusted &amp; Listed On
              </span>
              <div className="h-[3px] w-8 bg-black" />
            </div>
          </div>

          <div className="w-full overflow-hidden border-y-[3px] border-black bg-white py-4 [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)] [mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)]">
            <div className="marquee-track">
              {[1, 2].map((_, i) => (
                <div key={i} className="marquee-group">
                  {partners.map((partner) => (
                    <span
                      key={partner}
                      className="inline-flex items-center gap-3 mx-4 px-5 py-2.5 rounded-full border-[3px] border-black bg-white font-sans font-bold text-sm uppercase shadow-[3px_3px_0px_#000] whitespace-nowrap transition-all hover:shadow-[1px_1px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#e3ff40] border border-black" />
                      {partner}
                    </span>
                  ))}

                  <span className="mx-6 font-heading text-black/20 text-2xl select-none">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
