// Imports
import fs from 'fs'
import { ChartImageGenerator } from '../classes/chartImage'
import PDFDocument from 'pdfkit'
import { PDFEmailSender } from './sendEmail'

export const genPDF = async (dataIn: any) => {
  const doc: PDFKit.PDFDocument = new PDFDocument()

  // doc.image('src/assets/images/mondelez-wo-bg.png', 10, 0, {width: 170, height: 100})
  // doc.font('src/assets/fonts/ASTERA.ttf').fillColor('#002060').fontSize(22).text('SITE MONITOR', 204, 20, {width: 388, align: 'center'});
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(16)
    .text('Reporte Diario', 204, 60, { width: 388, align: 'center' })

  //Bloque 1
  doc.rect(194, 100, 391, 10).fill('#002060')
  doc
    .font('Helvetica')
    .fillColor('#fff')
    .fontSize(10)
    .text('DISPOSITIVO', 199, 101)

  doc.font('Helvetica').fillColor('#000').fontSize(10).text('Año:', 10, 120)
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(10)
    .text(dataIn.header.year, 60, 120)
  doc.font('Helvetica').fillColor('#000').fontSize(10).text('Dia:', 10, 140)
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(10)
    .text(dataIn.header.week, 60, 140)
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(10)
    .text('Ubicación:', 194, 120)
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(10)
    .text('Dispositivo:', 194, 140)
  doc
    .font('Helvetica')
    .fillColor('#000')
    .fontSize(10)
    .text(dataIn.header.device, 250, 140)

  //Bloque 2
  doc.rect(10, 160, 174, 150).fill('#D9D9D9')
  doc.rect(10, 160, 174, 10).fill('#002060')
  doc
    .font('Helvetica')
    .fillColor('#fff')
    .fontSize(10)
    .text('TEMPERATURA (°C)', 15, 161)
  // const numbers: number[] = temp.map((str) => {
  //     const num = parseFloat(str)
  //     return isNaN(num) ? 0 : num
  // });
  // const sum = numbers.reduce((total, num) => total + num, 0)
  // const average = numbers.length > 0 ? sum / numbers.length : 0
  // const avg: number = parseFloat(average.toFixed(2))
  // this.addGaugeToReport({x:10,y:170,w:100,h:100}, new GaugeImageGenerator({data: avg, simbol: '°C', height: 75}))

  doc.rect(194, 160, 408, 150).fill('#D9D9D9')
  doc.rect(194, 160, 408, 10).fill('#002060')
  doc
    .font('Helvetica')
    .fillColor('#fff')
    .fontSize(10)
    .text('TEMPERATURA (°C)', 195, 161)
  doc.image(
    new ChartImageGenerator(
      { width: 500, height: 500 },
      dataIn.config,
    ).generate(),
    204,
    170,
    { width: 380, height: 140 },
  )
  // this.addChartImageToReport({x:204, y:170, w:150, h:100}, new ChartImageGenerator({
  //     type: 'line',
  //     data: {
  //         labels: dias,
  //         datasets: [
  //             {
  //                 label: 'Max Temp',
  //                 data: [Math.max(...temp),Math.max(...temp),Math.max(...temp),Math.max(...temp),Math.max(...temp),Math.max(...temp),Math.max(...temp),],
  //                 backgroundColor: 'rgba(128, 0, 128, 0.2)',
  //                 borderColor: 'rgba(128, 0, 128, 1)',
  //                 borderWidth: 1
  //             },
  //             {
  //                 label: 'Random Temp',
  //                 data: [temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],temp[Math.floor(Math.random() * temp.length)],],
  //                 backgroundColor: 'rgba(255, 99, 132, 0.2)',
  //                 borderColor: 'rgba(255, 99, 132, 1)',
  //                 borderWidth: 1
  //             }
  //         ]
  //     }
  // }));

  //Bloque 3
  doc.rect(10, 360, 174, 150).fill('#D9D9D9')
  doc.rect(10, 360, 174, 10).fill('#002060')
  doc
    .font('Helvetica')
    .fillColor('#fff')
    .fontSize(10)
    .text('HUMEDAD (%)', 29, 361)
  // const numbersH: number[] = dataArray.map((str) => {
  //     const num = parseFloat(str)
  //     return isNaN(num) ? 0 : num
  // });
  // const sumH = numbersH.reduce((total, num) => total + num, 0)
  // const averageH = numbersH.length > 0 ? sumH / numbersH.length : 0
  // const avgH: number = parseFloat(averageH.toFixed(2))
  // this.addGaugeToReport({x:10,y:370}, new GaugeImageGenerator({data: avgH, simbol: '%', height: 75}))
  // this.addGaugeToReport({x:10,y:445}, new GaugeImageGenerator({data: Math.min(...numbersH), simbol: '%', height: 75}))

  doc.rect(194, 360, 408, 150).fill('#D9D9D9')
  doc.rect(194, 360, 408, 10).fill('#002060')
  doc
    .font('Helvetica')
    .fillColor('#fff')
    .fontSize(10)
    .text('HUMEDAD (%)', 199, 361)
  doc.image(
    new ChartImageGenerator(
      { width: 500, height: 500 },
      dataIn.configHum,
    ).generate(),
    204,
    370,
    { width: 380, height: 140 },
  )

  //Bloque 4
  doc.rect(10, 520, 592, 200).fill('#D9D9D9')
  doc.rect(10, 520, 592, 10).fill('#002060')
  doc.font('Helvetica').fillColor('#fff').fontSize(10).text('EVENTOS', 29, 521)

  // Tablas
  doc.rect(15, 535, 113, 180).fill('#808080')
  doc.rect(15, 535, 113, 15).fill('#545454')
  // doc.rect(15, 551, 56, 15).fill('#808080')
  // doc.rect(72, 551, 56, 15).fill('#808080')
  // doc.rect(15, 567, 56, 15).fill('#808080')
  // doc.rect(72, 567, 56, 15).fill('#808080')
  // doc.rect(15, 583, 56, 15).fill('#808080')
  // doc.rect(72, 583, 56, 15).fill('#808080')
  let v1 = 546
  const colores1 = ['#808080', '#545454']
  let colorIndex1 = 0
  for (let i = 0; i < dataIn.door.length; i++) {
    doc.rect(15, v1, 56, 10).fill(colores1[colorIndex1])
    doc.rect(72, v1, 56, 10).fill(colores1[colorIndex1])
    v1 += 11
    colorIndex1 = 1 - colorIndex1
  }

  doc.rect(133, 535, 113, 180).fill('#808080')
  doc.rect(133, 535, 113, 10).fill('#808080')
  let valorInicial = 546
  const colores = ['#fff', '#808080']
  let colorIndex = 0
  for (let i = 0; i < dataIn.door.length; i++) {
    doc.rect(133, valorInicial, 56, 10).fill(colores[colorIndex])
    doc.rect(190, valorInicial, 56, 10).fill(colores[colorIndex])
    doc.fillColor('black')
    doc.text(dataIn.door[i], 133, valorInicial + 10) // Ajusta las coordenadas x, y según la posición deseada para el texto
    doc.text(dataIn.door[i], 190, valorInicial + 10)
    valorInicial += 11
    colorIndex = 1 - colorIndex
  }

  doc.rect(251, 535, 113, 180).fill('#808080')
  doc.rect(251, 535, 113, 10).fill('#e8cc00')
  let y = 546
  const colores2 = ['#F1EBBF', '#E8CC00']
  let colorIndex2 = 0
  for (let i = 0; i < dataIn.door.length; i++) {
    doc.rect(251, y, 56, 10).fill(colores2[colorIndex2])
    doc.rect(308, y, 56, 10).fill(colores2[colorIndex2])
    y += 11
    colorIndex2 = 1 - colorIndex2
  }

  doc.rect(369, 535, 113, 180).fill('#808080')
  doc.rect(369, 535, 113, 10).fill('#0de7ae')
  let y3 = 546
  const colores3 = ['#BFF1E4', '#0DE7AE']
  let colorIndex3 = 0
  for (let i = 0; i < dataIn.door.length; i++) {
    doc.rect(369, y3, 56, 10).fill(colores3[colorIndex3])
    doc.rect(426, y3, 56, 10).fill(colores3[colorIndex3])
    y3 += 11
    colorIndex3 = 1 - colorIndex3
  }

  doc.rect(487, 535, 113, 180).fill('#808080')
  doc.rect(487, 535, 113, 180).fill('#E77A0D')
  let y4 = 546
  const colores4 = ['#E9BC8E', '#E77A0D']
  let colorIndex4 = 0
  for (let i = 0; i < dataIn.door.length; i++) {
    doc.rect(487, y4, 56, 10).fill(colores4[colorIndex4])
    doc.rect(544, y4, 56, 10).fill(colores4[colorIndex4])
    y4 += 11
    colorIndex4 = 1 - colorIndex4
  }

  // this.addTableToReport(dataArray, 20, 200)

  const pdfName = `report-${new Date().getTime()}.pdf`
  doc.pipe(fs.createWriteStream(`./output/${pdfName}`))
  // const pdfBytes = await doc.save();
  // console.log(pdfBytes);
  doc.end()

  // const sender = new PDFEmailSender()
  // sender.sendEmailWithPDFAttachment(pdfName, [
  //   'seb.fxndx1@gmail.com',
  //   'ingenieria6@t-bell.com.mx',
  //   // 'mkt@avint.com.mx',
  // ])
  // sender.sendEmailWithPDFAttachment(pdfName, ['seb.fxndx1@gmail.com','ingenieria6@t-bell.com.mx', 'marcots@t-bell.com.mx'])
}
