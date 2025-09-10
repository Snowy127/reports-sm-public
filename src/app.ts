import fs from 'fs'
import { CronJob } from 'cron'
import { ChartConfiguration } from 'chart.js'
import { getWeek } from './handlers/getWeek'

import 'reflect-metadata'
import { DataDb } from './interfaces/db-response.interface'
import { pupPDF } from './handlers/pup-pdf'
import { createGradient } from './handlers/gradient'
import { calcAvg, transformDecimals } from './handlers/average'
import { Params, TabInfo } from './interfaces/params.interface'
import { deviceIterator } from './main-functions/device-iterator'

const getFormattedDate = (date: Date): string => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${year}-${month}-${day}`
}

const login = async () => {
  try {
    // Realiza la petición HTTP para obtener el token
    const uri = 'http://192.168.1.82:3001/api/auth/login'
    const respuesta = await fetch(uri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'sebas@gmail.com',
        password: 'Aqw123',
      }),
    })

    // Verifica si la solicitud fue exitosa (código 2xx)
    if (respuesta.ok) {
      // Parsea la respuesta como JSON
      const cuerpoRespuesta = await respuesta.json()

      // Extrae el token del cuerpo de la respuesta
      const token: string = cuerpoRespuesta.token

      // Devuelve el token con el formato 'Bearer {token}'
      return `Bearer ${token}`
    } else {
      // Manejo de errores para códigos de respuesta no exitosos
      console.error(
        'Error al obtener el token. Código de respuesta:',
        respuesta.status,
      )
      throw new Error('Error al obtener el token')
    }
  } catch (error) {
    // Manejo de errores generales
    console.error('Error al obtener el token:', error)
    throw error
  }
}

const getDayData = async (device: string, token: string) => {
  const todayDate = new Date()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(todayDate.getDate() - 1)
  const formattedDate = getFormattedDate(yesterdayDate)

  const uri = `http://localhost:3001/api/data/day?date=${formattedDate}&id=${device}`
  // const uri = `http://localhost:3001/api/data/day?date=2024-1-2&id=${device}`
  console.log(uri)
  try {
    const api = await fetch(uri, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
      },
    })
    const datos: DataDb[] = await api.json()
    return datos
  } catch (error) {
    console.log(`Error con la petición: ${error}`)
  }
}

// const job = new CronJob('* * * * *', async () => {
// const job = new CronJob('0 */5 * * * *', async () => {
const job = new CronJob('0 01 * * *', async () => {
  console.log('Generando PDF...')
  const fechaJob = new Date()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(fechaJob.getDate() - 1)
  const yesterdayYear = yesterdayDate.getFullYear()
  const yesterdayMonth = yesterdayDate.getMonth() + 1
  const yesterdayDay = yesterdayDate.getDate()
  const formattedDate = {
    // date: `${yesterdayYear}-${yesterdayMonth}-${yesterdayDay}`,
    date: `${yesterdayDay}-${yesterdayMonth}-${yesterdayYear}`,
  }

  login().then((token: string) => {
    console.log(token)

    deviceIterator(token).then((cd) => {
      // console.log(cd)
      cd?.forEach((cliente) => {
        // console.log(cliente)
        const devices = cliente.devices
        devices.forEach(async (device) => {
          console.log(device)
          // getDayData('ec318986-330e-4322-b355-9f851632e6a7').then(async (datos) => {
          // if(device.id == 'ec318986-330e-4322-b355-9f851632e6a7'){
          await getDayData(device.id, token).then(async (datos) => {
            const jsonData = JSON.stringify(datos, null, 2)
            const nombre = `data-${fechaJob.getDate()}-${
              fechaJob.getMonth() + 1
            }-${fechaJob.getFullYear()}-${fechaJob.getTime()}_${device.id}.json`
            fs.writeFileSync(`./output/new-${nombre}`, jsonData)

            const filteredTData = datos!.filter(
              (item) => item.field === 'temp_max',
            )
            const f_o_t_d = [...filteredTData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesAutoT = f_o_t_d.map((item) => item.value)
            const timestampAutoT = f_o_t_d.map((item) => item.hour)
            // const timestampAutoT = filteredTData.map((item) => item.hour)

            const filteredTempMinData = datos!.filter(
              (item) => item.field === 'temp_min',
            )
            const f_o_tmin_d = [...filteredTempMinData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesTempMin = f_o_tmin_d.map((item) => item.value)
            const timestampTempMin = f_o_tmin_d.map((item) => item.hour)

            const filteredTempAvgData = datos!.filter(
              (item) => item.field === 'temp_avg',
            )
            const f_o_tavg_d = [...filteredTempAvgData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesTempAvg = f_o_tavg_d.map((item) => item.value)
            const avgtemp = calcAvg(valuesTempAvg)
            const avgtemp_rest = 50 - avgtemp
            // console.log({
            //   avgtemp,
            //   avgtemp_rest,
            // })

            // console.log({ valuesAutoT, valuesTempMin, valuesTempAvg })

            const config: ChartConfiguration = {
              type: 'line',
              data: {
                labels: [...timestampAutoT].sort((a: any, b: any) => a - b),
                datasets: [
                  {
                    label: 'Temp Max',
                    data: valuesAutoT,
                    borderColor: 'rgba(255, 0, 0, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                  {
                    label: 'Temp Min',
                    data: valuesTempMin,
                    borderColor: 'rgba(0, 0, 255, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                  {
                    label: 'Temp Prom',
                    data: valuesTempAvg,
                    borderColor: 'rgba(0, 255, 0, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                ],
              },
              options: {
                scales: {
                  y: {
                    min: 0,
                    max: 40,
                  },
                },
              },
            }

            const gaugeChartText = {
              id: 'gaugeChartText',
              afterDatasetsDraw(chart: any, args: any, pluginOptions: any) {
                const {
                  ctx,
                  data,
                  chartArea: { top, bottom, left, right, width2, height2 },
                  scales: { r },
                } = chart
                ctx.save()
                const xCoor = chart.getDatasetMeta(0).data[0].x
                const yCoor = chart.getDatasetMeta(0).data[0].y
                const score = data.datasets[0].data[0]

                ctx.font = '15px sans-serif'
                ctx.fillStyle = '#666'
                ctx.textBaseLine = 'top'
                ctx.textAlign = 'left'
                ctx.fillText('0', left, yCoor + 20)

                ctx.textAlign = 'right'
                ctx.fillText('50', right, yCoor + 20)

                ctx.font = '50px sans-serif'
                ctx.textAlign = 'center'
                ctx.textBaseLine = 'bottom'
                ctx.fillText(score, xCoor, yCoor)

                ctx.font = '20px sans-serif'
                ctx.textAlign = 'center'
                ctx.textBaseLine = 'bottom'
                ctx.fillText('C°', xCoor, yCoor - 50)
              },
            }
            const cfgTempGauge: ChartConfiguration<'doughnut'> = {
              type: 'doughnut',
              data: {
                labels: ['score', 'gray area'],
                datasets: [
                  {
                    label: 'Weekly sales',
                    data: [
                      transformDecimals(avgtemp),
                      transformDecimals(avgtemp_rest),
                    ],
                    backgroundColor: [
                      createGradient('green', 'yellow', 'red'),
                      'rgba(0,0,0,0.2)',
                    ],
                    borderColor: [
                      createGradient('green', 'yellow', 'red'),
                      'rgba(0,0,0,0.2)',
                    ],
                    borderWidth: 1,
                    circumference: 180,
                    rotation: 270,
                  },
                ],
              },
              options: {
                // aspectRatio: 1.5,
                cutout: '90%',
                plugins: {
                  legend: {
                    display: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
              },
              plugins: [gaugeChartText],
            }

            const filteredHData = datos!.filter(
              (item) => item.field === 'hum_max',
            )
            const fil_ord_h_data = [...filteredHData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesAutoH = fil_ord_h_data.map((item) => item.value)
            const timestampAutoH = fil_ord_h_data.map((item) => item.hour)

            const filteredHumMinData = datos!.filter(
              (item) => item.field === 'hum_min',
            )
            const fil_ord_hmin_data = [...filteredHumMinData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesHumMin = fil_ord_hmin_data.map((item) => item.value)

            const filteredHumAvgData = datos!.filter(
              (item) => item.field === 'hum_avg',
            )
            const fil_ord_havg_data = [...filteredHumAvgData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesHumAvg = fil_ord_havg_data.map((item) => item.value)

            const avghum = calcAvg(valuesHumAvg)
            const avghum_rest = 100 - avghum

            // console.log([...filteredHData].sort((a,b) => parseInt(a.hour) - parseInt(b.hour)));
            // console.log({ valuesAutoH, valuesHumMin, valuesHumAvg })

            const configHum: ChartConfiguration = {
              type: 'line',
              data: {
                labels: [...timestampAutoH].sort((a: any, b: any) => a - b),
                datasets: [
                  {
                    label: 'Hum Max',
                    data: valuesAutoH,
                    borderColor: 'rgba(255, 0, 0, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                  {
                    label: 'Hum Min',
                    data: valuesHumMin,
                    borderColor: 'rgba(0, 0, 255, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                  {
                    label: 'Hum Prom',
                    data: valuesHumAvg,
                    borderColor: 'rgba(0, 255, 0, 1)',
                    borderWidth: 1,
                    fill: false,
                  },
                ],
              },
              options: {
                scales: {
                  y: {
                    min: 0,
                    max: 100,
                  },
                },
              },
            }

            const gaugeChartText2 = {
              id: 'gaugeChartText2',
              afterDatasetsDraw(chart: any, args: any, pluginOptions: any) {
                const {
                  ctx,
                  data,
                  chartArea: { top, bottom, left, right, width2, height2 },
                  scales: { r },
                } = chart
                ctx.save()
                const xCoor = chart.getDatasetMeta(0).data[0].x
                const yCoor = chart.getDatasetMeta(0).data[0].y
                const score = data.datasets[0].data[0]

                ctx.font = '15px sans-serif'
                ctx.fillStyle = '#666'
                ctx.textBaseLine = 'top'
                ctx.textAlign = 'left'
                ctx.fillText('0', left, yCoor + 20)

                ctx.textAlign = 'right'
                ctx.fillText('100', right, yCoor + 20)

                ctx.font = '50px sans-serif'
                ctx.textAlign = 'center'
                ctx.textBaseLine = 'bottom'
                ctx.fillText(score, xCoor, yCoor)

                ctx.font = '20px sans-serif'
                ctx.textAlign = 'center'
                ctx.textBaseLine = 'bottom'
                ctx.fillText('%', xCoor, yCoor - 50)
              },
            }
            const cfgHumGauge: ChartConfiguration<'doughnut'> = {
              type: 'doughnut',
              data: {
                labels: ['score', 'gray area'],
                datasets: [
                  {
                    label: 'Weekly sales',
                    data: [
                      transformDecimals(avghum),
                      transformDecimals(avghum_rest),
                    ],
                    backgroundColor: [
                      createGradient('gray', 'green', 'blue'),
                      'rgba(0,0,0,0.2)',
                    ],
                    borderColor: [
                      createGradient('gray', 'green', 'blue'),
                      'rgba(0,0,0,0.2)',
                    ],
                    borderWidth: 1,
                    circumference: 180,
                    rotation: 270,
                  },
                ],
              },
              options: {
                cutout: '90%',
                plugins: {
                  legend: {
                    display: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
              },
              plugins: [gaugeChartText2],
            }

            const currentWeek = getWeek(fechaJob)
            console.log('Semana: ', currentWeek)

            const filteredDData = datos!.filter((item) => item.field === 'D')
            const f_o_d_data = [...filteredDData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesD = f_o_d_data.map((item) => item.value)
            const filteredMData = datos!.filter((item) => item.field === 'M')
            const f_o_m_data = [...filteredMData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesM = f_o_m_data.map((item) => item.value)
            const filteredVData = datos!.filter((item) => item.field === 'V')
            const f_o_v_data = [...filteredVData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesV = f_o_v_data.map((item) => item.value)
            const filteredSData = datos!.filter((item) => item.field === 'S')
            const f_o_s_data = [...filteredSData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesS = f_o_s_data.map((item) => item.value)
            const filteredWData = datos!.filter((item) => item.field === 'W')
            const f_o_w_data = [...filteredWData].sort(
              (a, b) => parseInt(a.hour) - parseInt(b.hour),
            )
            const valuesW = f_o_w_data.map((item) => item.value)

            const configEvents: ChartConfiguration = {
              type: 'line',
              data: {
                labels: [...timestampAutoH].sort((a: any, b: any) => a - b),
                datasets: [
                  {
                    label: 'Apertura',
                    data: valuesD,
                    borderColor: 'rgba(12, 10, 9, 1)',
                    borderWidth: 2,
                    fill: false,
                  },
                  {
                    label: 'Movimiento',
                    data: valuesM,
                    borderColor: 'rgba(180, 83, 9, 1)',
                    borderWidth: 2,
                    fill: false,
                  },
                  {
                    label: 'Vandalismo',
                    data: valuesV,
                    borderColor: 'rgba(202, 138, 4, 1)',
                    borderWidth: 2,
                    fill: false,
                  },
                  {
                    label: 'Humo',
                    data: valuesS,
                    borderColor: 'rgba(185, 28, 28, 1)',
                    borderWidth: 2,
                    fill: false,
                  },
                  {
                    label: 'Inundación',
                    data: valuesW,
                    borderColor: 'rgba(15, 118, 110, 1)',
                    borderWidth: 2,
                    fill: false,
                  },
                ],
              },
              options: {
                scales: {
                  y: {
                    min: 0,
                    max: 15,
                  },
                },
              },
            }

            const table_information: TabInfo = {
              temp_min: Math.min(...valuesTempMin),
              temp_max: Math.max(...valuesAutoT),
              temp_avg: transformDecimals(avgtemp),
              hum_min: Math.min(...valuesHumMin),
              hum_max: Math.max(...valuesAutoH),
              hum_avg: transformDecimals(avghum),
            }

            const params: Params = {
              config: config,
              configGaugeTemp: cfgTempGauge,
              configHum: configHum,
              configGaugeHum: cfgHumGauge,
              configEvents: configEvents,
              movement: valuesM,
              door: valuesD,
              smoke: valuesS,
              vandalism: valuesV,
              tableInformation: table_information,
              header: {
                device: filteredTData[0].device.name,
                client: filteredTData[0].device.client,
                ubicacion: 'Oficina Pue',
                week: formattedDate.date,
                year: fechaJob.getFullYear(),
              },
            }

            console.log(table_information)

            // pupPDF(params)
            //   .then(() => {
            //     console.log('PDF Generado con puppeteer correctamente')
            //   })
            //   .catch((error) => {
            //     console.log('Error al generar PDF con puppeteer: ', error)
            //   })

            console.log(`Archivo ${nombre} creado`)
          })
          // }
        })
      })
    })
  })
})

// job.start()
// module.exports = job
