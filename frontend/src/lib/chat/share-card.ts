import type { AnalysisResult } from '@/types/analysis'
import { getAverageScore, getScoreAxes } from './score'

export const CARD_WIDTH = 1080
export const CARD_HEIGHT = 1350

const ink = '#101010'
const yellow = '#ffdb29'
const mutedYellow = '#c9a91f'
const white = '#f7f5ed'

export function shareProjectName(result: AnalysisResult) {
  const name = result.filename?.trim()
  if (!name) return result.title || 'Project evaluation'
  return name.includes('/') ? name : name.replace(/\.zip$/i, '') || result.title || 'Project evaluation'
}

function wrapTitle(context: CanvasRenderingContext2D, title: string, width: number) {
  const lines: string[] = []
  let current = ''
  for (const word of title.trim().split(/\s+/)) {
    if (current && context.measureText(`${current} ${word}`).width > width) {
      lines.push(current)
      current = ''
    }
    if (current) current += ' '
    for (const character of word) {
      if (current && context.measureText(current + character).width > width) {
        lines.push(current)
        current = ''
      }
      current += character
    }
    if (lines.length >= 2) break
  }
  if (lines.length < 2) return [...lines, current]
  const last = Array.from(lines[1])
  while (last.length && context.measureText(last.join('') + '…').width > width) last.pop()
  return [lines[0], last.join('') + '…']
}

export function drawShareCard(canvas: HTMLCanvasElement, result: AnalysisResult) {
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Card preview unavailable')

  const axes = getScoreAxes(result.dimensions)
  const average = getAverageScore(axes)
  const point = (index: number, amount: number) => {
    const angle = (index * 60 - 90) * Math.PI / 180
    return [754 + Math.cos(angle) * amount, 642 + Math.sin(angle) * amount] as const
  }
  const drawPolygon = (values: number[]) => {
    ctx.beginPath()
    values.forEach((value, index) => {
      const [x, y] = point(index, value * 2.05)
      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
  }

  ctx.fillStyle = ink
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)
  ctx.save()
  ctx.translate(928, 49)
  ctx.scale(10 / 3, 10 / 3)
  ctx.strokeStyle = yellow
  ctx.lineWidth = 1.5
  ctx.lineJoin = 'round'
  ctx.stroke(new Path2D('M12 2 L22 8.5 L22 15.5 L12 22 L2 15.5 L2 8.5 Z'))
  ctx.restore()

  ctx.fillStyle = yellow
  ctx.font = '600 30px "Work Sans", sans-serif'
  ctx.fillText('RATEYOURPROJECT  /  PROJECT SCORECARD', 72, 82)
  ctx.fillStyle = white
  const projectName = shareProjectName(result)
  ctx.font = '800 88px "Work Sans", sans-serif'
  const fittedSize = Math.max(60, Math.min(88, Math.floor(88 * 810 / ctx.measureText(projectName).width)))
  ctx.font = `800 ${fittedSize}px "Work Sans", sans-serif`
  wrapTitle(ctx, projectName, 810).forEach((line, index) => {
    ctx.fillText(line, 72, 190 + 92 * index)
  })

  ctx.fillStyle = '#33302a'
  ctx.fillRect(72, 346, 936, 2)
  ctx.fillStyle = yellow
  ctx.fillRect(72, 346, 82, 3)

  ctx.fillStyle = mutedYellow
  ctx.font = '600 29px "Work Sans", sans-serif'
  ctx.fillText('OVERALL SCORE', 72, 554)
  ctx.fillStyle = yellow
  ctx.font = '800 244px "Work Sans", sans-serif'
  ctx.fillText(String(average), 60, 752, 430)
  ctx.fillStyle = mutedYellow
  ctx.font = '600 34px "Work Sans", sans-serif'
  ctx.fillText('OUT OF 100', 76, 806)

  ctx.strokeStyle = '#72631e'
  ctx.lineWidth = 2
  for (const level of [20, 40, 60, 80, 100]) {
    drawPolygon(axes.map(() => level))
    ctx.stroke()
  }
  axes.forEach((_, index) => {
    ctx.beginPath()
    ctx.moveTo(754, 642)
    ctx.lineTo(...point(index, 205))
    ctx.stroke()
  })
  drawPolygon(axes.map(({ value }) => value))
  ctx.fillStyle = 'rgba(255, 219, 41, 0.15)'
  ctx.fill()
  ctx.strokeStyle = yellow
  ctx.lineWidth = 5
  ctx.stroke()
  axes.forEach(({ value }, index) => {
    ctx.beginPath()
    ctx.arc(...point(index, value * 2.05), 7, 0, 2 * Math.PI)
    ctx.fillStyle = yellow
    ctx.fill()
    ctx.beginPath()
    ctx.arc(...point(index, 226), 15, 0, 2 * Math.PI)
    ctx.fillStyle = mutedYellow
    ctx.fill()
    ctx.fillStyle = ink
    ctx.font = '800 19px "Work Sans", sans-serif'
    ctx.textAlign = 'center'
    const [x, y] = point(index, 226)
    ctx.fillText(String(index + 1), x, y + 6)
  })
  ctx.textAlign = 'start'

  axes.forEach(({ label, value }, index) => {
    const x = index % 2 === 0 ? 72 : 558
    const y = 957 + Math.floor(index / 2) * 80
    ctx.fillStyle = '#72631e'
    ctx.fillRect(x, y - 42, 450, 2)
    ctx.fillStyle = mutedYellow
    ctx.font = '600 26px "Work Sans", sans-serif'
    ctx.fillText(String(index + 1), x, y)
    ctx.fillStyle = white
    ctx.fillText(label, x + 38, y)
    ctx.textAlign = 'right'
    ctx.font = '800 34px "Work Sans", sans-serif'
    ctx.fillText(String(Math.round(value)), x + 450, y)
    ctx.textAlign = 'start'
  })

  ctx.fillStyle = '#33302a'
  ctx.fillRect(72, 1200, 936, 2)
  ctx.fillStyle = yellow
  ctx.fillRect(72, 1271, 14, 14)
  ctx.fillStyle = white
  ctx.font = '800 47px "Work Sans", sans-serif'
  ctx.fillText('rateyourproject.com', 108, 1292)
}

export async function renderShareCard(canvas: HTMLCanvasElement, result: AnalysisResult) {
  await Promise.all([
    new FontFace('Work Sans', 'url(/fonts/work-sans-800.ttf)', { weight: '800' }).load()
      .then((font) => document.fonts.add(font)),
    new FontFace('Work Sans', 'url(/fonts/work-sans-600.ttf)', { weight: '600' }).load()
      .then((font) => document.fonts.add(font)),
  ]).catch(() => undefined)

  drawShareCard(canvas, result)
  return new Promise<File>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(new File([blob], 'rateyourproject-scorecard.png', { type: 'image/png' }))
      else reject(new Error('Could not create the PNG'))
    }, 'image/png')
  })
}
