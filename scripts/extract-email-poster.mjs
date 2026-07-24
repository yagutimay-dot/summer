import { mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import ffmpegPath from 'ffmpeg-static'

const input = fileURLToPath(
  new URL('../public/videos/夏季休暇のお知らせ-8秒.mp4', import.meta.url),
)
const outputDirectory = fileURLToPath(new URL('../public/email/assets/', import.meta.url))
const output = fileURLToPath(
  new URL('../public/email/assets/summer-greeting-poster.png', import.meta.url),
)

if (!ffmpegPath) {
  throw new Error('ffmpeg-static did not provide an executable path')
}

mkdirSync(outputDirectory, { recursive: true })

const playOverlayFilter = [
  'scale=1280:-2',
  'drawbox=x=(iw-160)/2:y=(ih-120)/2:w=160:h=120:color=black@0.55:t=fill',
  'drawbox=x=iw/2-40:y=(ih-80)/2:w=10:h=80:color=white:t=fill',
  'drawbox=x=iw/2-30:y=(ih-70)/2:w=10:h=70:color=white:t=fill',
  'drawbox=x=iw/2-20:y=(ih-60)/2:w=10:h=60:color=white:t=fill',
  'drawbox=x=iw/2-10:y=(ih-50)/2:w=10:h=50:color=white:t=fill',
  'drawbox=x=iw/2:y=(ih-40)/2:w=10:h=40:color=white:t=fill',
  'drawbox=x=iw/2+10:y=(ih-30)/2:w=10:h=30:color=white:t=fill',
  'drawbox=x=iw/2+20:y=(ih-20)/2:w=10:h=20:color=white:t=fill',
  'drawbox=x=iw/2+30:y=(ih-10)/2:w=10:h=10:color=white:t=fill',
].join(',')

const result = spawnSync(
  ffmpegPath,
  [
    '-y',
    '-ss',
    '00:00:01.000',
    '-i',
    input,
    '-frames:v',
    '1',
    '-update',
    '1',
    '-vf',
    playOverlayFilter,
    output,
  ],
  { stdio: 'inherit' },
)

if (result.status !== 0) {
  throw new Error(`Poster extraction failed with status ${result.status}`)
}
