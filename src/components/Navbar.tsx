import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'

const menuItems = [
  { label: 'Ecosystem', hasDropdown: false },
  { label: 'Economics', hasDropdown: true },
  { label: 'Developers', hasDropdown: false },
  { label: 'Governance', hasDropdown: true },
]

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10">
      <div className="flex-1 hidden md:block" />

      <ul className="hidden md:flex items-center gap-8 text-[rgb(45,45,45)] font-normal text-sm">
        {menuItems.map(({ label, hasDropdown }) => (
          <li
            key={label}
            className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group"
          >
            <span>{label}</span>
            {hasDropdown ? (
              <ChevronRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            ) : null}
          </li>
        ))}
      </ul>

      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-[rgba(30,50,90,0.9)]">RIVR</span>
      </div>

      <div className="flex-1 flex justify-end">
        <motion.a
          href="#/summer-notice"
          className="flex items-center bg-[rgba(30,50,90,0.8)] text-white rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-[rgba(30,50,90,1)] transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(30,50,90,1)]"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="bg-white/20 p-1 md:p-1.5 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white" aria-hidden="true" />
          </div>
          <span className="text-xs md:text-sm font-normal">詳しく見る</span>
        </motion.a>
      </div>
    </nav>
  )
}
