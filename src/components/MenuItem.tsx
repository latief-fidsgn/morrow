import { motion } from 'framer-motion'
import { formatPrice, type MenuItem as Item } from '../data/menu'
import { ease } from '../styles/motion'
import { Img } from './Img'

export function MenuItem({ item }: { item: Item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease }}
      className="group flex"
    >
      <div data-reveal="up" className="flex w-full flex-col overflow-hidden rounded-3xl bg-paper">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone/40">
          <Img
            photo={item.photo}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="absolute inset-0 transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.05]"
          />
          {item.note && (
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-forest">{item.note}</span>
          )}
        </div>
        <div className="p-5 md:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="display text-3xl text-forest">{item.name}</h3>
            <p className="shrink-0 font-mono text-sm font-medium text-clay">{formatPrice(item.price)}</p>
          </div>
          <p className="mt-2 leading-relaxed text-charcoal/75">{item.description}</p>
        </div>
      </div>
    </motion.article>
  )
}
