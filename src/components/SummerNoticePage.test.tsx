import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import SummerNoticePage from './SummerNoticePage'

afterEach(cleanup)

describe('SummerNoticePage', () => {
  it('renders the approved summer closure notice', () => {
    render(<SummerNoticePage />)

    expect(screen.getByText('株式会社デジタルキアロ')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '暑中お見舞い申し上げます' }),
    ).toBeInTheDocument()
    expect(screen.getByText('2026年8月11日（火）〜8月16日（日）')).toBeInTheDocument()
    expect(screen.getByText('営業再開')).toBeInTheDocument()
    expect(screen.getByText('2026年8月17日（月）')).toBeInTheDocument()
  })

  it('renders the approved response message without contact links', () => {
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
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('uses the approved decorative background video', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute('src', '/videos/暑中見舞.mp4')
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveProperty('muted', true)
  })
})
