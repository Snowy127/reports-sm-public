import { Canvas, CanvasRenderingContext2D, createCanvas } from 'canvas'

export class GaugeChart {
  private canvasWith: number
  private canvasHeight: number
  private canvas: Canvas
  private ctx: CanvasRenderingContext2D

  constructor(width: number = 500, height: number = 250) {
    this.canvasWith = width
    this.canvasHeight = height
    this.canvas = createCanvas(this.canvasWith, this.canvasHeight)
    this.ctx = this.canvas.getContext('2d')
  }

  drawGauge(value: number, maxValue: number): void {
    const centerX = this.canvasWith / 2
    const centerY = this.canvasHeight
    const radius = 70
    const gaugeStartAngle = Math.PI
    const gaugeEndAngle = 0
    const gaugeValueAngle =
      gaugeStartAngle - (value / maxValue) * (gaugeStartAngle - gaugeEndAngle)

    this.ctx.clearRect(0, 0, this.canvasWith, this.canvasHeight)

    this.ctx.lineWidth = 10
    this.ctx.strokeStyle = '#007bff'
    this.ctx.beginPath()
    this.ctx.arc(centerX, centerY, radius, Math.PI, 0)
    this.ctx.stroke()

    this.ctx.lineWidth = 20
    this.ctx.strokeStyle = '#ff0000'
    this.ctx.beginPath()
    this.ctx.arc(
      centerX,
      centerY,
      radius,
      gaugeStartAngle,
      gaugeValueAngle,
      true,
    )
    this.ctx.stroke()
  }

  getBuffer(): Buffer {
    console.log(this.canvas.toBuffer())
    return this.canvas.toBuffer()
  }

  getBase64(): string {
    const buffer = this.canvas.toBuffer('image/png')
    return `data:image/png;base64,${buffer.toString('base64')}`
  }
}
