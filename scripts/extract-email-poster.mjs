import { mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import ffmpegPath from 'ffmpeg-static'

const input = fileURLToPath(new URL('../public/videos/暑中見舞.mp4', import.meta.url))
const outputDirectory = fileURLToPath(new URL('../public/email/assets/', import.meta.url))
const output = fileURLToPath(
  new URL('../public/email/assets/summer-greeting-poster.png', import.meta.url),
)

if (!ffmpegPath) {
  throw new Error('ffmpeg-static did not provide an executable path')
}

mkdirSync(outputDirectory, { recursive: true })

const result = spawnSync(
  ffmpegPath,
  ['-y', '-ss', '00:00:01.000', '-i', input, '-frames:v', '1', '-vf', 'scale=1280:-2', output],
  { stdio: 'inherit' },
)

if (result.status !== 0) {
  throw new Error(`Poster extraction failed with status ${result.status}`)
}
