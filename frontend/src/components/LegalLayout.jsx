import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const LegalLayout = ({ title, subtitle, updated, children }) => (
  <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
    <Link
      to="/"
      className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 mb-8 transition-colors"
    >
      <ArrowLeft size={14} /> Back to Botnoob
    </Link>
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">{title}</h1>
      {subtitle && <p className="text-zinc-500 text-sm mb-1">{subtitle}</p>}
      <p className="text-zinc-600 text-xs mb-10">Last updated: {updated}</p>
      <div className="space-y-8 text-sm leading-relaxed text-zinc-400">{children}</div>
    </motion.div>
  </div>
);

export const LegalSection = ({ title, children }) => (
  <section>
    <h2 className="text-lg font-bold text-zinc-100 mb-3">{title}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

export default LegalLayout;
