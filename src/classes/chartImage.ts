import { createCanvas } from 'canvas'
import { Chart, ChartConfiguration, registerables } from 'chart.js'
import fs from 'fs'

export class ChartImageGenerator {
  private canvas: any
  private chart: Chart

  constructor(
    tam: { width: number; height: number },
    chartData: ChartConfiguration,
  ) {
    Chart.register(...registerables)
    this.canvas = createCanvas(tam.width, tam.height)
    const ctx = this.canvas.getContext('2d')
    this.chart = new Chart(ctx, {
      ...chartData,
    })
  }

  generate() {
    fs.writeFileSync('chart.png', this.chart.toBase64Image('image/png', 1))
    return this.chart.toBase64Image('image/png', 1)
  }
}
