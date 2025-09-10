import puppeteer from 'puppeteer'
import { ChartImageGenerator } from '../classes/chartImage'
import { PDFEmailSender } from './sendEmail'
import { GaugeChart } from '../classes/gauge-image.class'
import {
  genHumTable,
  genTempTable,
  genWeekHumTable,
  genWeekTempTable,
  generarTabla,
  generateTable,
  midGenerateTable,
  newGenerateTable,
  weekEventGenerateTable,
} from './create-table'
import logger from './logger'

/**
 * 
 * @param {Object} dataIn 
 * @param {String} logo 
 * @param {String} clientLogo 
 * @param {String} reportType 
 * @param {String} reportNameType 
 * @returns 
 */
export const pupPDF = async (
  dataIn: any,
  logo: string,
  clientLogo: string,
  reportType: string,
  reportNameType: string,
) => {
//   puppeteer@21.11.0 o 21.6.0 versiones anteriores
  const browser = await puppeteer.launch({ headless: 'shell' })
  const page = await browser.newPage()

  const gauge1 = new GaugeChart()
  gauge1.drawGauge(50, 100)
  await page.setContent(`
        <html>
            <head>
                <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto">
                <style>
                    @font-face{
                        font-family: 'astera';
                        src: url(./public/ASTERA.ttf);
                    }
                    @font-face{
                        font-family: 'bauhaus93';
                        src: url(./public/Bauhaus_93_Regular.ttf);
                    }
                    *{
                        margin: 0;
                        padding: 0;
                    }
                    .astera{
                        font-family: 'astera', sans-serif;
                    }
                    .bauhaus93{
                        font-family: 'bauhaus93', sans-serif;
                    }
                    html{
                        -webkit-print-color-adjust: exact;
                    }
                    body {
                        font-family: 'Roboto', sans-serif; /* Utiliza la fuente 'Roboto' */
                        padding: 8px;
                    }
                    .main{
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }
                    .table-container{
                        display: grid;
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                    }
                    .col-1{
                        display: grid;
                        grid-template-columns: repeat(1, minmax(0, 1fr));
                    }
                    .relativo{
                        position: relative;
                    }
                    .w-full{
                        width: 100%;
                    }
                    .height-15{
                        height: 20px !important;
                    }
                    .gap-2{
                        gap: 0.5rem; /* 8px */
                    }
                    .col-span-2{
                        grid-column: span 2 / span 2;
                    }
                    .col-span-4{
                        grid-column: span 4 / span 4;
                    }
                    .ml-2{
                        margin-left: 0.5rem;
                    }
                    .azul{                        
                        background-color: #002060;
                    }
                    .gris{
                        background-color: rgb(217, 217, 217);
                    }
                    .mt-2{
                        margin-top: 0.5rem; /* 8px */
                    }
                    .rect{
                        width: 100%;
                        height: auto;
                    }
                    .text-white{
                        color: #ffffff;
                    }
                    .text-blue{
                        color: #002060;
                    }
                    .text-center{
                        text-align: center;
                    }
                    .text-right{
                        text-align: right;
                    }
                    .text-bold{
                        font-weight: 700;
                    }
                    .center{
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 100%;
                        height: 100%;
                    }
                    .center-sub{
                        display: flex;
                        justify-content: left;
                        align-items: center;
                        width: 100%;
                        height: 100%;
                    }
                    .flex-center{
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        flex-direction: column;
                    }
                    .height-200{
                        height: 200px !important;
                    }
                    .h-full{
                        height: 100% !important;
                    }
                    .grid-cols-4{
                        display: grid;
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                    }
                    .mt-min{
                        margin-top: 0px;
                    }
                    .font-10{
                        font-size: 12px !important;
                    }
                    .font-8-i{
                        font-size: 8px !important;
                        font-style: italic;
                    }

                    .border-collapse{
                        border-collapse: collapse;
                    }
                    .table-auto{
                        table-layout: auto;
                    }
                    .table-fixed{
                        table-layout: fixed;
                    }
                    .rounded-b{
                        border-bottom-right-radius: 0.25rem; /* 4px */
                        border-bottom-left-radius: 0.25rem; /* 4px */
                    }
                    .border-slate-100{
                        border-color: rgb(241, 245, 249);
                    }
                    .border-slate-200{
                        border-color: rgb(226, 232, 240);
                    }
                    .border-slate-500{
                        border-color: rgb(100, 116, 139);
                        border-style: solid;
                        // border-color: rgb(17, 24, 39);
                    }
                    .text-slate-500{
                        color: rgb(0, 0, 0);
                    }
                    .text-slate-400{
                        color: rgb(148, 163, 184);
                    }
                    .border-b{
                        border-width: 0px;
                        border-bottom-width: 1px;
                    }
                    .py-2{
                        padding-top: 0.5rem; /* 8px */
                        padding-bottom: 0.5rem; /* 8px */
                    }
                    .text-blue{
                        color: #002060;
                        font-weight: 300;
                    }
                    .w-auto{
                        width: auto;
                    }
                    .div-center{
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }
                    .h-24{
                        height: 6rem; /* 96px */
                    }
                    .flex-around{
                        display: flex;
                        justify-content: space-around;
                        align-items: center;
                        flex-direction: row;
                    }
                    .flex-between{
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        flex-direction: row;
                    }
                    .flex-row-center{
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        flex-direction: row;
                    }
                    .flex-col-right{                        
                        display: flex;
                        justify-content: flex-end;
                        align-items: center;
                        flex-direction: column;
                    }
                    .text-left{
                        text-align: left;
                    }
                    .ml-4{
                        margin-left: 1rem;
                    }
                </style>
            </head>
            <body>
                <div class="w-full h-24 flex-between gap-2">
                    <div class="div-center">
                        <img class="w-auto ml-4" src="${clientLogo}" height="70px">
                    </div>
                    <div class="flex-row-center gap-2">                        
                        <div class="col-span-2 text-center rect w-auto h-full flex-center gap-2">
                            <p>Reporte de Condiciones <br> en Cuartos de Telecomunicaciones</p>
                            <span class="text-bold text-center">${
                              reportType === 'weekly' ? 'SEMANAL' : 'DIARIO'
                            }</span>
                        </div>
                    </div>
                    <div class="flex-col-right gap-2" style="width:100px; text-align: right;">
                        <span class="w-full text-right font-8-i">Created by</span>
                        <div class="col-span-2 text-right rect w-auto h-full flex-col-right">
                            <span class="text-blue astera font-10">S I T E <br>M O N I T O R</span>
                        </div>
                        <div>
                            <img class="w-auto" src="${logo}" height="25px">                            
                        </div>
                    </div>
                </div>
                <div class="main w-full gap-2">
                    <div class="rect azul text-white height-15">
                        <p class="ml-2 mt-min center-sub font-10">Fecha: ${
                          dataIn.header.week
                        }</p>
                    </div>
                    <div class="col-span-2 rect azul text-white height-15">
                        <p class="ml-2 mt-min center-sub font-10">Dispositivo: ${
                          dataIn.header.device
                        }</p>
                    </div>
                </div>
                <div class="main w-full gap-2">
                    <div class="rect azul text-white height-15">
                        <p class="ml-2 mt-min center-sub font-10">Cliente: ${
                          dataIn.header.client
                        }</p>
                    </div>
                    <div class="col-span-2 rect azul text-white height-15">
                        <p class="ml-2 mt-min center-sub font-10">Ubicación: ${
                          dataIn.header.ubicacion
                        }</p>
                    </div>
                </div>
                <div class="main gap-2 relativo">
                    <div class="relativo">
                        <div class="col-1 gris mt-2">
                            <div class="rect azul text-white height-15">
                                <p class="ml-2 mt-min center-sub font-10">Temperatura (C°):</p>
                            </div>
                            <div class="center height-200">                                
                                ${
                                  reportType === 'weekly'
                                    ? genWeekTempTable(dataIn.data)
                                    : genTempTable(dataIn.data)
                                }
                            </div>
                        </div>
                        <div class="col-1 gris mt-2">
                            <div class="rect azul text-white height-15">
                                <p class="ml-2 mt-min center-sub font-10">Humedad (%):</p>
                            </div>
                            <div class="center height-200">
                                
                                ${
                                  reportType === 'weekly'
                                    ? genWeekHumTable(dataIn.data)
                                    : genHumTable(dataIn.data)
                                }
                            </div>
                        </div>
                    </div>
                    <div class="col-span-2 relativo">
                        <div class="col-1 gris mt-2">
                            <div class="rect azul text-white height-15">
                                <p class="ml-2 mt-min center-sub font-10">Temperatura Promedio (C°):</p>
                            </div>
                            <img src="${new ChartImageGenerator(
                              { width: 500, height: 200 },
                              dataIn.config,
                            ).generate()}">
                        </div>
                        <div class="col-1 gris mt-2">
                            <div class="rect azul text-white height-15">
                                <p class="ml-2 mt-min center-sub font-10">Humedad Promedio (%):</p>
                            </div>
                            <img src="${new ChartImageGenerator(
                              { width: 500, height: 200 },
                              dataIn.configHum,
                            ).generate()}">
                        </div>
                    </div>
                </div>
                <div class="rect gris mt-2">
                    <div class="rect azul text-white height-15">
                        <p class="ml-2 center-sub font-10">Eventos :</p>
                    </div>                    
                    <div class="col-1 py-2 gris">
                        ${
                          reportType === 'weekly'
                            ? weekEventGenerateTable(dataIn.dataArray)
                            : midGenerateTable(dataIn.dataArray)
                        }                        
                    </div>
                </div>                
            </body>
        </html>
    `)
  // ${genTempTable(dataIn.data)}
  // ${genHumTable(dataIn.data)}
  // <!-- ${midGenerateTable(dataIn.dataArray)} -->
  const dateReportOg = new Date()
  const dateReport = new Date()
  dateReport.setDate(dateReportOg.getDate() - 1)
  const day = dateReport.getDate()
  const month = dateReport.getMonth() + 1
  const year = dateReport.getFullYear()
  const pdfName = `reporte_${reportNameType}_${dataIn.header.device}_${day}-${month}-${year}.pdf`
  await page.pdf({ path: `./output/${pdfName.toLowerCase()}`, format: 'A4' })
  logger.info(`PDF ${pdfName.toLowerCase()} generado`)
  //   console.log('pup')

  //const pdfName = `reporte.pdf`

  //   const sender = new PDFEmailSender()
  //   sender.sendEmailWithPDFAttachment(pdfName, dataIn.header.device, [
  //     'seb.fxndx1@gmail.com',
  //     'ingenieria6@t-bell.com.mx',
  //     'marcots@t-bell.com.mx',
  //     // 'mkt@avint.com.mx',
  //   ])
  await browser.close()
  return pdfName
}
