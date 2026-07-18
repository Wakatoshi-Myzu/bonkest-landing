import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const steps = [
  {
    step: 1,
    title: "Create Wallet",
    desc: "Download MetaMask or any EVM-compatible wallet. Set it up and secure your seed phrase.",
    icon: "ph:wallet-bold",
  },
  {
    step: 2,
    title: "Get ETH/BNB/SOL",
    desc: "Buy ETH, BNB, or SOL on a centralized exchange and transfer it to your wallet.",
    icon: "ph:coin-bold",
  },
  {
    step: 3,
    title: "Swap for $BONK",
    desc: "Go to the presale widget above, connect your wallet, and swap your tokens for $BONK.",
    icon: "ph:arrows-left-right-bold",
  },
];

export default function MarqueeHowToBuySection() {
  return (
    <>
      <div className="w-full overflow-hidden border-t-[3px] border-b-[3px] border-black bg-black py-3">
        <div className="marquee-track">
          {[1, 2].map((_, i) => (
            <div key={i} className="marquee-group">
              <span className="inline-flex items-center gap-2 mx-6 font-heading text-sm sm:text-base uppercase text-white tracking-wider whitespace-nowrap">
                <Icon icon="ph:rocket-launch-bold" className="w-4 h-4" />
                Join Our Telegram — Don&apos;t Miss the Next 1000x Coin!
              </span>
              <span className="inline-flex items-center gap-2 mx-6 font-heading text-sm sm:text-base uppercase text-[#e3ff40] tracking-wider whitespace-nowrap">
                <Icon icon="ph:star-four-bold" className="w-4 h-4" />
                BONKEST — The Most Based Meme Coin
                <Icon icon="ph:star-four-bold" className="w-4 h-4" />
              </span>
              <span className="inline-flex items-center gap-2 mx-6 font-heading text-sm sm:text-base uppercase text-white tracking-wider whitespace-nowrap">
                <Icon icon="ph:fire-bold" className="w-4 h-4" />
                Presale Live Now — Buy $BONK at the Lowest Price!
              </span>
              <span className="mx-6 font-heading text-sm sm:text-base uppercase text-[#e3ff40] tracking-wider whitespace-nowrap select-none">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      <section className="section relative overflow-hidden" id="how-to-buy">
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="absolute top-16 left-0 w-64 h-64 rounded-full border-[3px] border-black/5 -translate-x-1/2" />
          <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full border-[3px] border-black/5 translate-x-1/3" />
        </div>

        <div className="page-wrap relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="section-label mb-5 inline-block">Guide</span>
            <h2 className="section-heading mt-5 mb-5">
              How to{" "}
              <span className="bg-black text-[#e3ff40] px-2 -ml-2 inline-block">
                Buy
              </span>
            </h2>
            <p className="section-sub mx-auto">
              Getting your $BONK tokens is easy. Just follow these three simple
              steps.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="grid md:grid-cols-3 gap-6 md:gap-8 items-start"
          >
            {steps.map((step) => (
              <motion.div
                key={step.step}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="relative group"
              >
                {step.step < 3 && (
                  <>
                    <div
                      className="hidden md:flex absolute top-1/2 -right-7 z-10 items-center justify-center w-[1.125rem]"
                      aria-hidden="true"
                    >
                      <div className="w-full h-[3px] bg-black">
                        <Icon
                          icon="ph:caret-right-bold"
                          className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-[1.125rem] h-[1.125rem] text-black"
                        />
                      </div>
                    </div>

                    <div
                      className="flex md:hidden justify-center py-2"
                      aria-hidden="true"
                    >
                      <Icon
                        icon="ph:caret-down-bold"
                        className="w-5 h-5 text-black/50"
                      />
                    </div>
                  </>
                )}

                <div className="brutal-card text-center relative overflow-hidden">
                  <div
                    className="absolute -top-5 -right-4 text-[7rem] sm:text-[8rem] font-heading text-black/[0.04] leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {String(step.step).padStart(2, "0")}
                  </div>

                  <div className="relative">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-[#e3ff40] font-sans font-bold text-[10px] uppercase tracking-[0.15em] rounded-full border-2 border-black mt-6 mb-4">
                      Step {String(step.step).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative flex justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl border-[3px] border-black bg-[#e3ff40] flex items-center justify-center shadow-[4px_4px_0px_#000] group-hover:shadow-[6px_6px_0px_#000] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all duration-150">
                      <Icon icon={step.icon} className="w-7 h-7 text-black" />
                    </div>
                  </div>

                  <div className="px-6 pb-7 md:px-7">
                    <h3 className="font-heading text-xl uppercase mb-2">
                      {step.title}
                    </h3>

                    <div className="w-10 h-[2px] bg-black/15 mx-auto mb-3 rounded-full" />

                    <p className="font-body text-sm text-black/70 leading-relaxed max-w-64 mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <a href="#how-to-buy" className="brutal-btn brutal-btn-primary">
              Buy $BONK Now
              <Icon icon="ph:arrow-right-bold" className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
