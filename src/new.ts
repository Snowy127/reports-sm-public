import { CronJob } from 'cron'
import { DataDb } from './interfaces/db-response.interface'
import { deviceIterator } from './main-functions/device-iterator'
import fs from 'fs'
import { prepareForPdf } from './main-functions/prepare-for-pdf'
import { pupPDF } from './handlers/pup-pdf'
import { getWeekData } from './handlers/get-week-data'
import { PDFEmailSender } from './handlers/sendEmail'
import { prepareWeek } from './main-functions/prepare-week'
import util from 'util'
import logger from './handlers/logger'
import { getDaysPerMonth } from './handlers/get-days-per-month'
import { prepareMonth } from './main-functions/prepare-month'
import { pupMonthPDF } from './handlers/month-pdf'
import { Telegram } from './classes/telegram.class'

/**
 * Returns a formatted date string in the format YYYY-MM-DD.
 *
 * @param {Date} date - The date object to format.
 * @returns {string} The formatted date string.
 */
export const getFormattedDate = (date: Date): string => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${year}-${month}-${day}`
}

interface envi {
  readonly url: string
  readonly JWT_SECRET: string
}
export const environment: envi = {  
  url: 'http://localhost:3001/api',
  JWT_SECRET: 'jwt_secret',
}

const login = async () => {
  try {
    const uri = `${environment.url}/auth/login`
    const respuesta = await fetch(uri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'example@gmail.com',
        password: '123456qwerty',
      }),
    })

    if (respuesta.ok) {
      const cuerpoRespuesta = await respuesta.json()
      const token: string = cuerpoRespuesta.token
      logger.info('Token obtenido correctamente')
      return `Bearer ${token}`
    } else {
      console.error(
        'Error al obtener el token. Código de respuesta:',
        respuesta.status,
      )
      logger.error(`Error al obtner el token: ${respuesta.status}`)
      throw new Error('Error al obtener el token')
    }
  } catch (error) {
    // console.error('Error al obtener el token:', error)
    logger.error(`Error al obtener el token`)
    throw error
  }
}

/**
 * Fetches the data for the previous day from the API based on the device ID.
 *
 * @param {string} device - The ID of the device for which to retrieve data.
 * @param {string} token - The authorization token for the API request.
 * @returns {Promise<DataDb[]|undefined>} A promise that resolves to an array of DataDb objects or undefined if an error occurs.
 * @throws {Error} If the fetch request fails.
 */
const getDayData = async (device: string, token: string) => {
  const todayDate = new Date()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(todayDate.getDate() - 1)
  const formattedDate = getFormattedDate(yesterdayDate)

  const uri = `${environment.url}/data/day?date=${formattedDate}&id=${device}`
  // console.log(uri)
  try {
    const api = await fetch(uri, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
      },
    })
    const datos: DataDb[] = await api.json()
    logger.info(`GET: ${uri}`)
    return datos
  } catch (error) {
    console.log(`Error con la petición: ${error}`)
  }
}

// const job = new CronJob('0 */5 * * * *', async () => {
const job = new CronJob('0 01 * * *', async () => {
  const fechaJob = new Date()
  // const fechaJobb = new Date(2024, 5, 5)
  const fechaJobb = new Date()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(fechaJob.getDate() - 1)
  const yesterdayYear = yesterdayDate.getFullYear()
  const yesterdayMonth = yesterdayDate.getMonth() + 1
  const yesterdayDay = yesterdayDate.getDate()
  const formattedDate = {
    date: `${yesterdayDay}-${yesterdayMonth}-${yesterdayYear}`,
  }
  const formattedDateNow = {
    date: `${fechaJobb.getDate()}-${
      fechaJobb.getMonth() + 1
    }-${fechaJobb.getFullYear()}`,
  }
  console.log(fechaJob)
  // const telegram = new Telegram('7294411150:AAEFF--NKcnWjl9vnusugBtPL0-fpFXd2Hw')
  //   let dataGroup: any[] = []
  try {
    const token = await login()
    // console.log(token)
    const clientDevices = await deviceIterator(token)
    // console.log(clientDevices)
    clientDevices?.map(async(client, index) => {    
      /**
       * Devices obtiene los dipositivos activos
       */  
      const devices = client.devices.filter(device => device.active == true)      
      if(devices.length === 0) {
        return
      }
      
      const data = await Promise.all(devices.map(async (device) => {
        // if(!device) return []
        if(!device.active) return []
        const datos = await getDayData(device.id, token)
        
        return datos?.length ? datos : []
      }))
      const dataRes = data.flat()
      // console.log(util.inspect(dataRes, {showHidden: false, depth: null, colors: true}))
      // console.log(client)
      const devicesWithData = devices.filter(device => dataRes.some(d => d.device.id === device.id))
      const deviceNamesWithData = devicesWithData.map(device => device.name)
      const params = prepareForPdf(
        dataRes,
        fechaJob,
        formattedDate,
        devices.map(device => device.name).join(','),
        client.name,
        devices.map(device => device.name)
      )
      // console.log(util.inspect(params, {showHidden: false, depth: null, colors: true}))
      const logo = `${environment.url}/images/logo-avint.png`
      const logo2 = `${environment.url}/images/${client.logo}`
      const pdfName1 = await pupPDF(params, logo, logo2, 'daily', 'diario')
      const pdfArray = [pdfName1]

      // SEMANAL      
      if (fechaJob.getDay() === 1) {
        const week_data = await Promise.all(devices.map(async (device) => {
          // if(!device) return []
          if(!device.active) return []
          const datos = await getWeekData(device.id, token)
          
          return datos?.length ? datos : []
        }))
        const week_dataRes = week_data.flat()

        const params_week = prepareWeek(
          week_dataRes,
          fechaJob,
          formattedDate,
          devices.map(device => device.name).join(','),
          client.name,
          devices.map(device => device.name)
        )
        const pdfName2 = await pupPDF(params_week, logo, logo2, 'weekly', 'semanal')
        pdfArray.push(pdfName2)
      }
      // MENSUAL
      if (fechaJob.getDate() === 1) {        
        const day_month_data = await Promise.all(devices.map(async (device) => {
          // if(!device) return []
          if(!device.active) return []
          const datos = await getDaysPerMonth(device.id, token)
          
          return datos?.length ? datos : []
        }))
        const day_month_dataRes = day_month_data.flat()
        const params_month = prepareMonth(
          day_month_dataRes,
          fechaJob,
          formattedDate,
          devices.map(device => device.name).join(','),
          client.name,
          devices.map(device => device.name)
        )
        const pdfName3 = await pupMonthPDF(params_month, logo, logo2, 'weekly', 'mensual')
        pdfArray.push(pdfName3)
      }

      const sender = new PDFEmailSender()
      sender.sendEmailWithPDFAttachment(pdfArray, params!.header.device, client.emailList.map(email => email.emailAddress))
      // telegram.sendMessage(1204247237, `Correo enviado`)
    })

    logger.info(`Clientes: ${clientDevices?.length}`)
    if (clientDevices) {
      const promises = clientDevices.flatMap(async (client) => {
        const devices = client.devices
        logger.info(`Dispositivos (${client.name}): ${devices?.length}`)
        return Promise.all(
          devices.map(async (device) => {
            return getDayData(device.id, token)
          }),
        )
      })

      const dataArray = await Promise.all(promises)
      const dataGroup: any[] = dataArray.flat()
      const test: DataDb[] = dataGroup
      const dataRes = [].concat(...dataGroup)
      // console.log(dataRes)

      // console.log(`---WEEK--- ${weekRes}`)
      // console.log({weekRes})

      // const jsonData = JSON.stringify(dataRes, null, 2)
      // fs.writeFileSync(`./output/new-datares.txt`, jsonData)

      // const params = prepareForPdf(
      //   dataRes,
      //   fechaJob,
      //   formattedDate,
      //   'MDF, IDF, INZ',
      //   't-bell'
      // )

      // console.log({params})
      // console.log(util.inspect(params_week, {showHidden: false, depth: null, colors: true}))
      const logo = 'http://localhost:3001/api/images/logo-avint.png'
      const logo2 = 'https://t-bell.com.mx/assets/Imagenes/logostbell/T-Bell-2016-Guinda-png.png'
      // const logo2 = 'http://localhost:3001/api/images/1718903955765-802700655.png'

      // pupPDF(params, logo, logo2)
      //   .then(() => {
      //     console.log('PDF generado')
      //   })
      //   .catch((error: any) => {
      //     console.log('Error al generar PDF', error)
      //   })
      // // const pdfName1 = await pupPDF(params, logo, logo2, 'daily')

      const pdfArray = []
      if (fechaJob.getDay() === 1) {
        const promisesWeek = clientDevices.flatMap(async (client) => {
          const devices = client.devices
          return Promise.all(
            devices.map(async (device) => {
              return getWeekData(device.id, token)
            }),
          )
        })
        const weekArray = await Promise.all(promisesWeek)
        const weekGroup: any[] = weekArray.flat()
        const weekRes = [].concat(...weekGroup)

        // const params_week = prepareWeek(
        //   weekRes,
        //   fechaJob,
        //   formattedDate,
        //   'Semanal',
        // )
        // const pdfName2 = await pupPDF(params_week, logo, logo2, 'weekly')
        // pdfArray.push(pdfName2)
      }

      if (fechaJob.getDate() === 1) {
        const promisesdayByMonth = clientDevices.flatMap(async (client) => {
          const devices = client.devices
          return Promise.all(
            devices.map(async (device) => {
              return getDaysPerMonth(device.id, token)
            }),
          )
        })
        const dayspermonthArray = await Promise.all(promisesdayByMonth)
        const dayspermonthGroup: any[] = dayspermonthArray.flat()
        const dayspermonthRes = [].concat(...dayspermonthGroup)

        // const params_month = prepareMonth(
        //   dayspermonthRes,
        //   fechaJob,
        //   formattedDateNow,
        //   'Mensual',
        // )
        // const pdfName3 = await pupMonthPDF(params_month, logo, logo2, 'weekly')
        // pdfArray.push(pdfName3)
      }

      // const sender = new PDFEmailSender()
      // sender.sendEmailWithPDFAttachment(pdfArray, params.header.device, [
      //   'seb.fxndx1@gmail.com',
      //   'ingenieria6@t-bell.com.mx',
      //   // 'marcots@t-bell.com.mx',
      //   // 'mkt@avint.com.mx',
      // ])
    }
  } catch (error: any) {
    // console.error('Error: ', {error})
    
    // telegram.sendMessage(1204247237, `Error ${error}`)
    logger.error(`${error.errno} - ${error.message}`)
  }
})

// login().then((token: string) => {
//     deviceIterator(token).then((cd) => {
//         cd?.forEach((client) => {
//             const devices = client.devices
//             devices.forEach(async (device) => {
//                 await getDayData(device.id, token).then(async (data) => {
//                     dataGroup.push(data)
//                 })
//             })
//         })
//     })
// })

// try {
//     const token = await login()
//     const clients = await deviceIterator(token)

//     const dataPromises = clients?.map(async (client) => {
//         const devices = client.devices

//         const devicePromises = devices.map(async (device) => {
//             const data = await getDayData(device.id, token)
//             dataGroup.push(data)
//         })
//         await Promise.all(devicePromises)
//     })
//     await Promise.all(dataPromises)
// } catch(error) {
//     console.error('Error: ', error)
// }

job.start()
logger.info('App iniciada')
module.exports = job
