import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, CalendarDays, Pause, Play } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

const VIDEO_URL = `${import.meta.env.BASE_URL}videos/夏季休暇のお知らせ-8秒.mp4`

export default function SummerNoticePage() {
  const prefersReducedMotion = useReducedMotion() ?? false
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      videoRef.current?.pause()
      setIsVideoPlaying(false)
    }
  }, [prefersReducedMotion])

  const toggleVideoPlayback = () => {
    const video = videoRef.current

    if (!video) return

    if (isVideoPlaying) {
      video.pause()
      setIsVideoPlaying(false)
      return
    }

    void video.play().then(
      () => setIsVideoPlaying(true),
      () => setIsVideoPlaying(false),
    )
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e9edf3] px-4 py-6 sm:px-6 sm:py-8">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={VIDEO_URL}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlaying={() => setIsVideoPlaying(true)}
        onPause={() => setIsVideoPlaying(false)}
        onEnded={() => setIsVideoPlaying(false)}
      />
      <div
        className="absolute inset-0 bg-[rgba(244,247,251,0.82)] backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col justify-center rounded-[2rem] border border-white/80 bg-white/90 px-5 py-8 text-[#263244] shadow-[0_24px_80px_rgba(40,54,80,0.16)] backdrop-blur-xl sm:min-h-[calc(100vh-4rem)] sm:px-10 sm:py-12 lg:px-16"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          type="button"
          className="mb-2 inline-flex h-11 w-11 self-end items-center justify-center rounded-full border border-white/80 bg-[rgba(30,50,90,0.95)] text-white shadow-lg transition-colors hover:bg-[#1e325a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e325a]"
          aria-label={isVideoPlaying ? '背景動画を停止' : '背景動画を再生'}
          onClick={toggleVideoPlayback}
        >
          {isVideoPlaying ? (
            <Pause className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Play className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <p className="mb-4 text-center text-sm tracking-[0.18em] text-[#3b4960]">
          株式会社デジタルキアロ
        </p>
        <h1 className="text-center text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
          夏季休暇のお知らせ
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 sm:text-base sm:leading-8">
          <span>盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます</span>
          <br />
          <span>平素は格別のご高配を賜り、厚く御礼申し上げます。</span>
          <br />
          誠に勝手ながら、弊社の夏季休業につきまして
          <br />
          ご案内を差し上げたくご連絡させていただきました。
        </p>

        <div className="mx-auto mt-8 w-full max-w-2xl rounded-3xl border border-white/80 bg-white/75 p-5 sm:p-7">
          <div className="flex items-center gap-3 text-[#263b57]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-medium">夏季休業のご案内</h2>
          </div>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-wider text-[#3b4960]">休業期間</dt>
              <dd className="mt-1 text-base">2026年8月11日（火）〜8月16日（日）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-[#3b4960]">営業再開</dt>
              <dd className="mt-1 text-base">2026年8月17日（月）</dd>
            </div>
          </dl>
          <div className="mt-5 border-t border-[#d7deea] pt-4 text-sm text-[#3b4960] sm:flex sm:items-center sm:gap-4">
            <span className="font-medium text-[#263b57]">緊急連絡先</span>
            <span className="mt-1 block sm:mt-0">古関勝　携帯：080-3700-4910</span>
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-2xl rounded-3xl border border-white/80 bg-white/70 p-5 text-center text-sm leading-7 sm:p-6 sm:text-base sm:leading-8">
          <span className="block">
            夏季休業中にいただいたご連絡、お問い合わせにつきましては、
          </span>
          <span className="block">夏季休業期間後に対応させていただきます。</span>
          <span className="block">
            ご迷惑をおかけいたしますが、ご了承くださいますようお願い申し上げます。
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
