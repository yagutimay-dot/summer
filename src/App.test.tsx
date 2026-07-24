import { cleanup, fireEvent, getDefaultNormalizer, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

beforeEach(() => {
  window.history.replaceState(null, '', '/#/')
})

describe('RIVR hero', () => {
  it('renders the complete hero content', () => {
    render(<App />)

    const heroHeading = screen.getByRole('heading', { name: '夏季休暇のお知らせ' })

    expect(heroHeading).toBeInTheDocument()
    expect(heroHeading).toHaveClass('text-white')
    expect(heroHeading).not.toHaveClass('text-[#5E6470]')
    expect(screen.queryByRole('heading', { name: '暑中お見舞い申し上げます' })).not.toBeInTheDocument()
    expect(
      screen.getByText('デジタル　キアロ', {
        normalizer: getDefaultNormalizer({ collapseWhitespace: false }),
      }),
    ).toBeInTheDocument()
    for (const removedCopy of [
      '平素は格別のご高配を賜り、厚く御礼申し上げます。',
      '誠に勝手ながら、弊社の夏季休業につきまして',
      'ご案内を差し上げたくご連絡させていただきました。',
    ]) {
      expect(screen.queryByText(removedCopy)).not.toBeInTheDocument()
    }
    expect(screen.queryByText('5.2K')).not.toBeInTheDocument()
    expect(screen.getByText('夏季休業期間')).toBeInTheDocument()
    expect(screen.getByText('2026')).toBeInTheDocument()
    expect(screen.queryByText('RIVR')).not.toBeInTheDocument()
    expect(screen.getByText('夏季休業のご案内')).toBeInTheDocument()
    expect(screen.getByText('お知らせ')).toBeInTheDocument()
    const detailLinks = screen.getAllByRole('link', { name: '詳しく見る' })

    expect(detailLinks).toHaveLength(2)
    for (const link of detailLinks) {
      expect(link).toHaveAttribute('href', '#/summer-notice')
    }
    expect(screen.queryByRole('button', { name: '詳しく見る' })).not.toBeInTheDocument()

    for (const label of ['ご挨拶', '夏季休業', '営業再開', '会社案内']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }

    for (const oldLabel of [
      'Ecosystem',
      'Economics',
      'Developers',
      'Governance',
      'Active Yielders',
      'Join Discord',
      'Documentation',
      'Library',
    ]) {
      expect(screen.queryByText(oldLabel)).not.toBeInTheDocument()
    }
  })

  it('configures the exact decorative background video', () => {
    const { container } = render(<App />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute(
      'src',
      '/summer/videos/夏季休暇のお知らせ-8秒.mp4',
    )
    expect(video).not.toHaveAttribute('src', '/summer/videos/暑中見舞.mp4')
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveProperty('muted', true)
  })
})

describe('summer notice routing', () => {
  it.each([0, 1])('opens the notice page through details link %s', async (linkIndex) => {
    render(<App />)

    const detailLinks = screen.getAllByRole('link', { name: '詳しく見る' })
    fireEvent.click(detailLinks[linkIndex])

    await waitFor(() => {
      expect(window.location.hash).toBe('#/summer-notice')
    })

    expect(await screen.findByText('株式会社デジタルキアロ')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('falls back to the home page for an unknown hash', () => {
    window.history.replaceState(null, '', '/#/unknown')
    render(<App />)

    expect(screen.getAllByRole('link', { name: '詳しく見る' })).toHaveLength(2)
    expect(screen.queryByText('株式会社デジタルキアロ')).not.toBeInTheDocument()
  })
})
