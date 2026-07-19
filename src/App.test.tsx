import { getDefaultNormalizer, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('RIVR hero', () => {
  it('renders the complete hero content', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '暑中お見舞い申し上げます' })).toBeInTheDocument()
    expect(
      screen.getByText('デジタル　キアロ', {
        normalizer: getDefaultNormalizer({ collapseWhitespace: false }),
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('平素は格別のご高配を賜り、厚く御礼申し上げます。')).toBeInTheDocument()
    expect(screen.getByText('誠に勝手ながら、弊社の夏季休業につきまして')).toBeInTheDocument()
    expect(screen.getByText('ご案内を差し上げたくご連絡させていただきました。')).toBeInTheDocument()
    expect(screen.getByText('5.2K')).toBeInTheDocument()
    expect(screen.getByText('Active Yielders')).toBeInTheDocument()
    expect(screen.getByText('Documentation')).toBeInTheDocument()
    expect(screen.getByText('Library')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '詳しく見る' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Join Discord' })).toBeInTheDocument()

    for (const label of ['Ecosystem', 'Economics', 'Developers', 'Governance']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
  })

  it('configures the exact decorative background video', () => {
    const { container } = render(<App />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute(
      'src',
      '/videos/暑中見舞.mp4',
    )
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveProperty('muted', true)
  })
})
