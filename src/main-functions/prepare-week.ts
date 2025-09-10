import { ChartConfiguration } from 'chart.js'
import { calcAvg, transformDecimals } from '../handlers/average'
import {
  DataDb,
  GroupedItem,
  GroupedItemW,
  WeekDb,
} from '../interfaces/db-response.interface'
import { createGradient } from '../handlers/gradient'
import { getWeek } from '../handlers/getWeek'
import { Params, TabInfo } from '../interfaces/params.interface'
import fs from 'fs'
import util from 'util'
import { SimpleLinearRegression } from 'ml-regression-simple-linear'
import logger from '../handlers/logger'

/**
 * 
 * @param data 
 * @param field 
 * @returns 
 */
function filterAndSortData(data: WeekDb[], field: string) {
  const filteredData = data!.filter((item) => item.field === field)
  filteredData.forEach((item) => {
    if (!(item.date instanceof Date)) {
      item.date = new Date(item.date)
    }
  })
  const sortedData = [...filteredData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  return {
    values: sortedData.map((item) => item.value),
    timestamps: sortedData.map((item) => item.date),
  }
}
/**
 * 
 * @param data 
 * @param field 
 * @returns 
 */
function filterAndSortDateData(data: WeekDb[], field: string) {
  const filteredData = data!.filter((item) => item.field === field)
  filteredData.forEach((item) => {
    if (!(item.date instanceof Date)) {
      item.date = new Date(item.date)
    }
  })
  const sortedData = [...filteredData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  return {
    values: sortedData.map((item) => item.value),
    timestamps: sortedData.map((item) => item.date.toISOString().split('T')[0]),
  }
}

/**
 * 
 * @param datos 
 * @param fechaJob 
 * @param formattedDate 
 * @param title 
 * @param client 
 * @param devicelist 
 * @returns 
 */
export const prepareWeek = (
  datos: WeekDb[],
  fechaJob: Date,
  formattedDate: { date: string },
  title: string,
  client: string,
  devicelist: string[]
) => {

  const generate0Data = () => {
    const timestamps = Array.from({length: 7}, (_,i) => i.toString())
    const values = Array(7).fill('0')
    return {
      timestamps,
      values
    }
  }
  
  const results: Record<string, any> = {}
  const tempFields = ['temp_max', 'temp_min', 'temp_avg']

  devicelist.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter(
      (item) => item && item.device && item.device.name === deviceName,
    )
    if (filteredDevice.length > 0) {
      const result: Record<string, any> = {
        name: deviceName,
      }
      tempFields.forEach((field) => {
        result[field] = filterAndSortDateData(filteredDevice, field)
      })
      results[`result_${index + 1}`] = result
    } else {
      const result: Record<string, any> = { name: deviceName }
      tempFields.forEach((field) => {
        result[field] = generate0Data()
      })
      results[`result_${index + 1}`] = result
    }
  })
  // console.log(results['result_1'].temp_avg.values)

  const chartDatasets = Object.keys(results).map((key, index) => {
    // console.log(`llave ${results[key]}`)
    const { values, timestamps } = results[key].temp_avg
    return {
      label: results[key].name,
      data: values,
      borderColor: `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(
        Math.random() * 255,
      )}, ${Math.floor(Math.random() * 255)}, 1)`,
      borderWidth: 1,
      fill: false,
    }
  })
  const tempAvg = calcAvg(results.result_1?.temp_avg?.values || [])

  const config: ChartConfiguration = {
    type: 'line',
    data: {
      labels:
        chartDatasets.length > 0
          ? [...results.result_1.temp_avg.timestamps].sort(
              (a: any, b: any) => a - b,
            )
          : [],
      datasets: chartDatasets,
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

  const hum_results: Record<string, any> = {}
  const humFields = ['hum_max', 'hum_min', 'hum_avg']

  devicelist.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter(
      (item) => item && item.device && item.device.name === deviceName,
    )
    if (filteredDevice.length > 0) {
      const result: Record<string, any> = { name: deviceName }
      humFields.forEach((field) => {
        result[field] = filterAndSortDateData(filteredDevice, field)
      })
      hum_results[`result_${index + 1}`] = result
    } else {
      const result: Record<string, any> = { name: deviceName }
      humFields.forEach((field) => {
        result[field] = generate0Data()
      })
      hum_results[`result_${index + 1}`] = result
    }
  })
  // console.log(util.inspect(hum_results, {showHidden: false, depth: null, colors: true}))

  const humChartDatasets = Object.keys(hum_results).map((key, index) => {
    const { values, timestamps } = hum_results[key].hum_avg
    // label: deviceNames[index],
    return {
      label: results[key].name,
      data: values,
      borderColor: `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(
        Math.random() * 255,
      )}, ${Math.floor(Math.random() * 255)}, 1)`,
      borderWidth: 1,
      fill: false,
    }
  })
  const humAvg = calcAvg(hum_results.result_1?.hum_avg?.values || [])

  const configHum: ChartConfiguration = {
    type: 'line',
    data: {
      labels:
        humChartDatasets.length > 0
          ? [...hum_results.result_1.hum_avg.timestamps].sort(
              (a: any, b: any) => a - b,
            )
          : [],
      datasets: humChartDatasets,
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

  const all_results: Record<string, any> = {}
  const allFields = [
    'temp_max',
    'temp_min',
    'temp_avg',
    'hum_max',
    'hum_min',
    'hum_avg',
    'D',
    'M',
    'S',
    'V',
    'W',
  ]

  devicelist.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter(
      (item) => item && item.device && item.device.name === deviceName,
    )
    if (filteredDevice.length > 0) {
      const result: Record<string, any> = {
        name: deviceName,
      }
      allFields.forEach((field) => {
        result[field] = filterAndSortData(filteredDevice, field)
      })
      all_results[`result_${index + 1}`] = result
    } else {
      const result: Record<string, any> = { name: deviceName }
      allFields.forEach((field) => {
        result[field] = generate0Data()
      })
      all_results[`result_${index + 1}`] = result
    }
  })

  const resultsArray: Record<string, any>[] = Object.values(all_results)

  // console.log(util.inspect(resultsArray, {showHidden: false, depth: null, colors: true}))

  // const timestamps = resultsArray[0].temp_max.timestamps.map(timestamp => timestamp);
  const timestamps: number[] = results['result_1'].temp_avg.timestamps.map(
    (item: Date) => new Date(item).getTime(),
  )
  const tempMaxValues = resultsArray[0].temp_max.values.map((value: any) =>
    parseFloat(value),
  )
  // console.log({timestamps, tempMaxValues})
  const regresion = new SimpleLinearRegression(timestamps, tempMaxValues)
  const futureTimestamp = new Date(2024, 5, 19).getTime()
  const postFutureTimestamp = new Date(2024, 5, 28).getTime()
  const predictedValue = regresion.predict(futureTimestamp)
  const postPredictedValue = regresion.predict(postFutureTimestamp)
  console.log({ predictedValue, postPredictedValue })

  const filteredDData = datos!.filter((item) => item.field === 'D')
  const f_o_d_data = [...filteredDData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  const valuesD = f_o_d_data.map((item) => item.value)
  const filteredMData = datos!.filter((item) => item.field === 'M')
  const f_o_m_data = [...filteredMData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  const valuesM = f_o_m_data.map((item) => item.value)
  const filteredVData = datos!.filter((item) => item.field === 'V')
  const f_o_v_data = [...filteredVData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  const valuesV = f_o_v_data.map((item) => item.value)
  const filteredSData = datos!.filter((item) => item.field === 'S')
  const f_o_s_data = [...filteredSData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  const valuesS = f_o_s_data.map((item) => item.value)
  const filteredWData = datos!.filter((item) => item.field === 'W')
  const f_o_w_data = [...filteredWData].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  )
  const valuesW = f_o_w_data.map((item) => item.value)

  const configEvents: ChartConfiguration = {
    type: 'line',
    data: {
      labels:
        humChartDatasets.length > 0
          ? [...hum_results.result_1.hum_avg.timestamps].sort(
              (a: any, b: any) => a - b,
            )
          : [],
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

  const table_information: TabInfo[] = [
    {
      hum_min: 10,
      hum_max: 35,
      hum_avg: 40,
      temp_min: 8,
      temp_max: 40,
      temp_avg: 30,
    },
  ]

  // console.log(all_results.result_1)

  const params: Params = {
    config: config,
    configHum: configHum,
    configEvents: configEvents,
    movement: valuesM,
    door: valuesD,
    smoke: valuesS,
    vandalism: valuesV,
    tableInformation: table_information,
    data: all_results,
    dataArray: resultsArray,
    header: {
      device: title,
      client: client,
      ubicacion: 'Oficina Pue',
      week: formattedDate.date,
      year: fechaJob.getFullYear(),
    },
  }

  logger.info(`Parametros semanales creados | ${title}`)
  return params
}
