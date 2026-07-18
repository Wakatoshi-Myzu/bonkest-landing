import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

function SwapWidget() {
  return (
    <div className="brutal-card p-6 w-full max-w-lg">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-heading text-lg uppercase">BONKEST Presale</h3>
        <span className="brutal-tag brutal-tag-black text-[10px]">Live</span>
      </div>

      <div className="flex items-center justify-between mb-4 p-3 bg-[#e3ff40] rounded-xl border-[3px] border-black">
        <span className="font-sans font-bold text-sm uppercase">1 $BONK</span>
        <span className="font-sans font-bold text-sm">= $0.000024</span>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs font-sans font-bold mb-2">
          <span>Raised: $124,500 / $500,000</span>
          <span>24.9%</span>
        </div>
        <div className="brutal-progress">
          <div className="brutal-progress-fill" style={{ width: "24.9%" }} />
        </div>
      </div>

      <div className="mb-4">
        <label className="font-sans font-bold text-xs uppercase mb-2 block">
          Pay with
        </label>
        <div className="flex gap-2">
          {["ETH", "USDT", "BNB", "SOL"].map((token) => (
            <button
              key={token}
              className="flex-1 py-2 px-3 rounded-full border-[3px] border-black font-sans font-bold text-xs uppercase bg-white shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              {token}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="font-sans font-bold text-xs uppercase mb-2 block">
          Amount
        </label>
        <div className="relative">
          <input type="text" placeholder="0.0" className="brutal-input pr-16" />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 font-sans font-bold text-xs uppercase text-black/50">
            ETH
          </span>
        </div>
      </div>

      <div className="mb-5">
        <label className="font-sans font-bold text-xs uppercase mb-2 block">
          You Get
        </label>
        <div className="brutal-card !shadow-[3px_3px_0px_#000] p-3 flex items-center justify-between">
          <span className="font-sans font-bold text-lg">0</span>
          <span className="font-sans font-bold text-xs uppercase">$BONK</span>
        </div>
      </div>

      <button className="brutal-btn brutal-btn-primary w-full !rounded-xl !py-4 !text-base">
        Connect Wallet
      </button>

      <div className="flex items-center justify-center gap-4 mt-4">
        <a
          href="#"
          className="text-xs font-sans font-bold uppercase underline underline-offset-2"
        >
          How to Buy
        </a>
        <a
          href="#"
          className="text-xs font-sans font-bold uppercase underline underline-offset-2"
        >
          Audit
        </a>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1 className="font-heading text-[clamp(8rem,25vw,20rem)] text-black/5 leading-none tracking-[-0.04em]">
          BONKEST
        </h1>
      </div>

      <div className="page-wrap relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="brutal-tag brutal-tag-black mb-5 inline-block">
                <Icon
                  icon="ph:fire-bold"
                  className="w-3.5 h-3.5 inline-block align-middle mr-1"
                />{" "}
                Now Live — Presale Stage 1
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-[clamp(3rem,8vw,4rem)] leading-[1.1] tracking-[-0.03em] text-black uppercase mb-6"
            >
              The Most
              <br />
              <span className="bg-black text-[#e3ff40] px-2 -ml-2 mt-1">
                Based
              </span>
              Meme Coin
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-base sm:text-lg text-black/70 max-w-xl leading-relaxed mb-8"
            >
              BONKEST is a community-driven meme coin with zero taxes, locked
              liquidity, and the most based community in crypto. Don&apos;t
              fomo, just based.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#presale" className="brutal-btn brutal-btn-primary">
                Buy $BONK
                <Icon icon="ph:arrow-right-bold" className="w-4 h-4" />
              </a>
              <a href="#about" className="brutal-btn">
                Learn More
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-6 mt-10"
            >
              {[
                { label: "Holders", value: "24.5K+" },
                { label: "Market Cap", value: "$2.4M" },
                { label: "Supply", value: "1B" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-xl text-black">
                    {stat.value}
                  </p>
                  <p className="text-xs font-sans font-bold text-black/50 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 lg:mt-0 flex justify-center lg:justify-end"
          >
            <SwapWidget />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
