import { Icon } from "@iconify/react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is BONKEST?",
    a: "BONKEST is a community-driven meme coin built on Ethereum, BSC, and Solana. It features zero taxes, locked liquidity, and a fully decentralized governance model. No VCs, no presale allocations — just pure community power.",
  },
  {
    q: "How do I buy $BONK tokens?",
    a: "First, create a wallet (MetaMask, Trust Wallet, or Phantom for Solana). Second, fund it with ETH, BNB, or SOL. Third, connect your wallet to our presale widget on this page and swap your tokens for $BONK. It's that simple!",
  },
  {
    q: "What are the taxes?",
    a: "Zero. BONKEST has 0% buy tax and 0% sell tax. No reflection tokens, no complex fee structures. Just pure, simple, based tokenomics.",
  },
  {
    q: "Is the liquidity locked?",
    a: "Yes! The initial liquidity pool tokens are locked for 2 years via a smart contract. You can verify the lock on DEXTools and our audit reports.",
  },
  {
    q: "What makes BONKEST different?",
    a: "BONKEST is built on the principle of being 'based' — no insider deals, no team allocations, no marketing wallets. Everything is community-owned and community-driven. Plus, we support cross-chain from day one.",
  },
  {
    q: "Is the contract audited?",
    a: "Yes! Our smart contracts have been audited by a leading blockchain security firm. The audit report is publicly available in our documentation and on our GitHub.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="page-wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-5 inline-block">FAQ</span>
          <h2 className="section-heading mt-5 mb-5">
            Frequently Asked{" "}
            <span className="bg-black text-[#e3ff40] px-2 -ml-2 inline-block">
              Questions
            </span>
          </h2>
          <p className="section-sub mx-auto">
            Got questions? We&apos;ve got answers. If you can&apos;t find what
            you&apos;re looking for, hit us up on Telegram.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="max-w-3xl mx-auto space-y-3"
        >
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={i}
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
                    className={`flex-shrink-0 w-8 h-8 rounded-full border-[2px] border-black flex items-center justify-center font-heading text-sm transition-colors ${isOpen ? "bg-black text-[#e3ff40]" : "bg-white text-black"}`}
                  >
                    ?
                  </span>

                  <span className="flex-1 font-heading text-sm sm:text-base uppercase">
                    {faq.q}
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
                        <p className="font-body text-sm text-black/70 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="font-sans font-bold text-sm text-black/60 mb-4">
            Still have questions? Join our community
          </p>
          <a href="#" className="brutal-btn brutal-btn-primary">
            Join Telegram
            <Icon icon="ph:arrow-right-bold" className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
