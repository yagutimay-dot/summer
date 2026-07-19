import { ArrowLeft, CalendarDays } from 'lucide-react'
import { motion } from 'motion/react'

const VIDEO_URL = '/videos/暑中見舞.mp4'

export default function SummerNoticePage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e9edf3] px-4 py-6 sm:px-6 sm:py-8">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-white/45 backdrop-blur-[2px]" aria-hidden="true" />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col justify-center rounded-[2rem] border border-white/60 bg-white/50 px-5 py-8 text-[#4f5868] shadow-[0_24px_80px_rgba(40,54,80,0.16)] backdrop-blur-xl sm:min-h-[calc(100vh-4rem)] sm:px-10 sm:py-12 lg:px-16"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-4 text-center text-sm tracking-[0.18em] text-[#53647f]">
          株式会社デジタルキアロ
        </p>
        <h1 className="text-center text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
          暑中お見舞い申し上げます
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 sm:text-base sm:leading-8">
          平素は格別のご高配を賜り、厚く御礼申し上げます。
          <br />
          誠に勝手ながら、弊社の夏季休業につきまして
          <br />
          ご案内を差し上げたくご連絡させていただきました。
        </p>

        <div className="mx-auto mt-8 w-full max-w-2xl rounded-3xl border border-white/70 bg-white/55 p-5 sm:p-7">
          <div className="flex items-center gap-3 text-[#40516d]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-medium">夏季休業のご案内</h2>
          </div>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-wider text-[#69758a]">休業期間</dt>
              <dd className="mt-1 text-base">2026年8月11日（火）〜8月16日（日）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-[#69758a]">通常営業開始</dt>
              <dd className="mt-1 text-base">2026年8月17日（月）</dd>
            </div>
          </dl>
        </div>

        <p className="mx-auto mt-5 max-w-2xl rounded-3xl border border-white/70 bg-white/45 p-5 text-center text-sm leading-7 sm:p-6 sm:text-base sm:leading-8">
          <span className="block">
            夏季休業中にいただいたご連絡、お問い合わせにつきましては、
          </span>
          <span className="block">夏季休業期間後に対応させていただきます。</span>
          <span className="block">
            ご迷惑をおかけいたしますが、ご理解くださいますようお願い申し上げます。
          </span>
        </p>

        <div className="mt-8 text-center">
          <motion.a
            href="#/"
            className="inline-flex items-center gap-2 rounded-full bg-[rgba(30,50,90,0.82)] px-6 py-3 text-sm text-white hover:bg-[rgba(30,50,90,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40516d]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            トップページへ戻る
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
