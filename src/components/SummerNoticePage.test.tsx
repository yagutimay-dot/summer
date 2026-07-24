import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SummerNoticePage from './SummerNoticePage'

const motionPreference = vi.hoisted(() => ({ reduced: false }))

vi.mock('motion/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('motion/react')>()

  return {
    ...actual,
    useReducedMotion: () => motionPreference.reduced,
  }
})

let playMock: ReturnType<typeof vi.spyOn>
let pauseMock: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  motionPreference.reduced = false
  playMock = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  pauseMock = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('SummerNoticePage', () => {
  it('renders the approved summer closure notice', () => {
    render(<SummerNoticePage />)
    const seasonalGreeting =
      '盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます'
    const existingGreeting = '平素は格別のご高配を賜り、厚く御礼申し上げます。'

    expect(screen.getByText('株式会社デジタルキアロ')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '夏季休暇のお知らせ' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: '暑中お見舞い申し上げます' }),
    ).not.toBeInTheDocument()
    expect(screen.getByText(seasonalGreeting)).toBeInTheDocument()
    expect(screen.getByText(existingGreeting)).toBeInTheDocument()
    expect(document.body.textContent?.indexOf(seasonalGreeting)).toBeLessThan(
      document.body.textContent?.indexOf(existingGreeting) ?? -1,
    )
    expect(screen.getByText('2026年8月11日（火）〜8月16日（日）')).toBeInTheDocument()
    expect(screen.getByText('営業再開')).toBeInTheDocument()
    expect(screen.getByText('2026年8月17日（月）')).toBeInTheDocument()
    const noticeDetails = screen.getByText('休業期間').closest('dl')
    const emergencyContact = noticeDetails?.nextElementSibling

    expect(emergencyContact).toHaveTextContent('緊急連絡先')
    expect(emergencyContact?.textContent).toContain('古関勝　携帯：080-3700-4910')
    expect(screen.getByText('緊急連絡先')).toBeInTheDocument()
    const emergencyContactValue =
      screen.getByText('古関勝　携帯：080-3700-4910', {
        normalizer: (value) => value,
      })

    expect(emergencyContactValue.tagName).toBe('SPAN')
    expect(emergencyContactValue.closest('a')).toBeNull()
  })

  it('renders the approved response message and plain-text emergency contact', () => {
    const { container } = render(<SummerNoticePage />)

    expect(
      screen.getByText('夏季休業中にいただいたご連絡、お問い合わせにつきましては、'),
    ).toBeInTheDocument()
    expect(screen.getByText('夏季休業期間後に対応させていただきます。')).toBeInTheDocument()
    expect(
      screen.getByText(
        'ご迷惑をおかけいたしますが、ご了承くださいますようお願い申し上げます。',
      ),
    ).toBeInTheDocument()
    expect(container.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()
    expect(container.querySelector('a[href^="tel:"]')).not.toBeInTheDocument()
    expect(container.textContent).not.toMatch(
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
    )
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('uses the approved decorative background video', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute('src', '/summer/videos/夏季休暇のお知らせ-8秒.mp4')
    expect(video).not.toHaveAttribute('src', '/summer/videos/暑中見舞.mp4')
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveProperty('muted', true)
    expect(screen.getByRole('button', { name: '背景動画を再生' })).toHaveAttribute(
      'type',
      'button',
    )
    expect(screen.getByRole('button', { name: '背景動画を再生' })).not.toHaveAttribute(
      'aria-pressed',
    )
  })

  it('keeps the control stopped when autoplay has not reported playback', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute('autoplay')
    expect(screen.getByRole('button', { name: '背景動画を再生' })).toBeInTheDocument()
  })

  it('syncs the control with playing and pause media events', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    fireEvent.playing(video!)
    expect(screen.getByRole('button', { name: '背景動画を停止' })).toBeInTheDocument()

    fireEvent.pause(video!)
    expect(screen.getByRole('button', { name: '背景動画を再生' })).toBeInTheDocument()
  })

  it('uses contrast-safe glass surfaces and text colors', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')
    const overlay = video?.nextElementSibling
    const panel = screen.getByRole('heading', { name: '夏季休暇のお知らせ' })
      .parentElement

    expect(overlay).toHaveClass('bg-[rgba(244,247,251,0.82)]')
    expect(panel).toHaveClass('bg-white/90', 'text-[#263244]')
    expect(screen.getByText('株式会社デジタルキアロ')).toHaveClass('text-[#3b4960]')
    expect(screen.getByText('休業期間')).toHaveClass('text-[#3b4960]')
    expect(screen.getByText('営業再開')).toHaveClass('text-[#3b4960]')
  })

  it('pauses and resumes the background video from its control', async () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    fireEvent.click(screen.getByRole('button', { name: '背景動画を再生' }))

    expect(playMock).toHaveBeenCalledOnce()
    expect(playMock.mock.contexts[0]).toBe(video)
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '背景動画を停止' })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: '背景動画を停止' }))

    expect(pauseMock).toHaveBeenCalledOnce()
    expect(pauseMock.mock.contexts[0]).toBe(video)
    expect(screen.getByRole('button', { name: '背景動画を再生' })).toBeInTheDocument()
  })

  it('keeps the video stopped if playback is rejected', async () => {
    playMock.mockRejectedValueOnce(new DOMException('Playback was blocked'))
    render(<SummerNoticePage />)

    fireEvent.click(screen.getByRole('button', { name: '背景動画を再生' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '背景動画を再生' })).toBeInTheDocument()
    })
  })

  it('does not autoplay when reduced motion is preferred', () => {
    motionPreference.reduced = true
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    expect(video).not.toHaveAttribute('autoplay')
    expect(playMock).not.toHaveBeenCalled()
    expect(pauseMock).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: '背景動画を再生' })).toBeInTheDocument()
  })
})
