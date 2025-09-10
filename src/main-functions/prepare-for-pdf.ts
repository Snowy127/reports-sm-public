import { ChartConfiguration } from 'chart.js'
import { calcAvg, transformDecimals } from '../handlers/average'
import { DataDb, GroupedItem } from '../interfaces/db-response.interface'
import { createGradient } from '../handlers/gradient'
import { getWeek } from '../handlers/getWeek'
import { Params, TabInfo } from '../interfaces/params.interface'
import fs from 'fs'
import logger from '../handlers/logger'
import util from 'util';

/**
 * 
 * @param data 
 * @param field 
 * @returns 
 */
function filterAndSortData(data: DataDb[], field: string) {
  const filteredData = data!.filter((item) => item.field === field)
  const sortedData = [...filteredData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  // console.log('sorted data ',sortedData)

  return {
    values: sortedData.map((item) => item.value),
    timestamps: sortedData.map((item) => item.hour),
  }
}
/**
 * 
 * @param datos 
 * @param fechaJob 
 * @param formattedDate 
 * @param title 
 * @param client 
 * @param deviceList 
 * @returns 
 */
export const prepareForPdf = (
  datos: any[],
  fechaJob: Date,
  formattedDate: { date: string },
  title: string,
  client: string,
  deviceList: string[]
) => {
  // Usamos reduce para agrupar por date, hour y device
  

  // console.log(newArray);
  // const jsonDataa = JSON.stringify(newArray, null, 2)
  // fs.writeFileSync(`./output/new-array.txt`, jsonDataa)

  const filtered = (name: string) => {
    return datos!.filter(
      (item) => item.device.name === name,
    )
  }  

  const generate0Data = () => {
    const timestamps = Array.from({length:24}, (_,i) => i.toString())
    const values = Array(24).fill('0')
    return {
      timestamps,
      values
    }
  }

  const colors = [
    '255, 99, 132',
    '54, 162, 235',
    '75, 192, 192',
    '153, 102, 255',
    '255, 159, 64',
    '255, 206, 86',
    '231, 233, 237',
    '255, 99, 132',
  ]


  // console.log(datos)
  const deviceNames = [
    'T-BELL-MDF',
    'T-BELL-IDF01',
    'AVINT-INZ-MM-001',
    'AVINT-INZ-LT-002',
  ]
  const results: Record<string, any> = {}
  const resultstest: Record<string, any> = {}
  const tempFields = ['temp_max', 'temp_min', 'temp_avg']

  // console.log('datos',datos)

  deviceList.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter((item) => item && item.device && item.device.name === deviceName)
    if(filteredDevice.length > 0) {
      const result: Record<string, any> = {
        name: deviceName
      }
      tempFields.forEach((field) => {
        result[field] = filterAndSortData(filteredDevice, field)
      })      
      results[`result_${index + 1}`] = result
    } else {
      const result: Record<string, any> = {
        name: deviceName
      }
      tempFields.forEach((field) => {
        result[field] = generate0Data()
      })      
      results[`result_${index + 1}`] = result
    }
  })
  // console.log(util.inspect(results, {showHidden: false, depth: null, colors: true}))

  // datos.forEach((deviceName, index) => {
  //   if(!deviceName) return    
  //   const filteredDevice = datos!.filter(
  //     (item: any) => item && item.device && item.device.name === deviceName.device.name,
  //   )
    
  //   if (filteredDevice.length > 0) {
  //     const result: Record<string, any> = {
  //       name: deviceName.device.name,
  //     }
  //     tempFields.forEach((field) => {
  //       result[field] = filterAndSortData(filteredDevice, field)
  //     })
  //     let i = 1;
  //     if(filteredDevice[0].device.name === deviceName.device.name) {
  //       results[`result_${i}`] = result
  //     } else {
  //       results[`result_${i + 1}`] = result
  //       i += 1
  //     }
  //   } else {
  //     const result: Record<string, any> = {
  //       name: deviceName.device.name,
  //     }
  //     tempFields.forEach((field) => {
  //       result[field] = filterAndSortData(filtered(deviceName.device.name), field)
  //     })
  //     results[`result_1`] = result
  //   }
  // })
  
  // console.log(util.inspect(results, {showHidden: false, depth: null, colors: true}))  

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

  deviceList.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter((item) => item && item.device && item.device.name === deviceName)
    if(filteredDevice.length > 0) {
      const result: Record<string, any> = {
        name: deviceName
      }
      humFields.forEach((field) => {
        result[field] = filterAndSortData(filteredDevice, field)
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
  // datos.forEach((deviceName, index) => {
  //   if(!deviceName) return
  //     // const result: Record<string, any> = {
  //     //   name: deviceName.device.name,
  //     // }
  //     // tempFields.forEach((field) => {
  //     //   result[field] = filterAndSortData(filteredDevice, field)
  //     // })
  //     // let i = 1;
  //     // if(filteredDevice[0].device.name === deviceName.device.name) {
  //     //   results[`result_${i}`] = result
  //     // } else {
  //     //   results[`result_${i + 1}`] = result
  //     //   i += 1
  //     // }
  //   const filteredDevice = datos!.filter(
  //     (item: any) => item && item.device && item.device.name === deviceName.device.name,
  //   )
  //   if (filteredDevice.length > 0) {
  //     const result: Record<string, any> = {
  //       name: deviceName.device.name
  //     }
  //     humFields.forEach((field) => {
  //       result[field] = filterAndSortData(filteredDevice, field)
  //     })
  //     let i = 1;
  //     if(filteredDevice[0].device.name === deviceName.device.name) {
  //       hum_results[`result_${i}`] = result
  //     } else {
  //       hum_results[`result_${i + 1}`] = result
  //       i += 1
  //     }
  //     // hum_results[`result_${index + 1}`] = result
  //   } else {
  //     const result: Record<string, any> = {
  //       name: deviceName.device.name,
  //     }
  //     humFields.forEach((field) => {
  //       result[field] = filterAndSortData(filtered(deviceName.device.name), field)
  //     })
  //     hum_results[`result_1`] = result
  //   }
  // })

  const humChartDatasets = Object.keys(hum_results).map((key, index) => {
    const { values, timestamps } = hum_results[key].hum_avg
    // label: deviceNames[index],
    return {
      label: results[key].name,
      data: values,
      borderColor: `rgba(${colors[index % colors.length]}, 1)`,
      backgroundColor: `rgba(${colors[index % colors.length]}, .5)`,
      // borderColor: `rgba(${Math.floor(Math.random() * 205)}, ${Math.floor(
      //   Math.random() * 205,
      // )}, ${Math.floor(Math.random() * 205)}, 1)`,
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

  // // deviceNames.forEach((deviceName, index) => {
  // //   const filteredDevice = datos!.filter(
  // //     (item) => item.device.name === deviceName,
  // //   )
  // //   if (filteredDevice.length > 0) {
  // //     const result: Record<string, any> = {
  // //       name: deviceName,
  // //     }
  // //     allFields.forEach((field) => {
  // //       result[field] = filterAndSortData(filteredDevice, field)
  // //     })
  // //     all_results[`result_${index + 1}`] = result
  // //   }
  // // })
  
  deviceList.forEach((deviceName, index) => {
    if(!deviceName) return
    const filteredDevice = datos!.filter((item) => item && item.device && item.device.name === deviceName)
    if(filteredDevice.length > 0) {
      const result: Record<string, any> = {
        name: deviceName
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
  // // // datos.forEach((device, index) => {    
  // // //   if(!device) return    
  // // //   const filteredDevice = datos!.filter(
  // // //     (item: any) => item && item.device && item.device.name === device.device.name,
  // // //   )
  // // //   // console.log(filteredDevice)
  // // //   if (filteredDevice.length > 0) {
  // // //     const result: Record<string, any> = {
  // // //       name: device.device.name,
  // // //     }
  // // //     allFields.forEach((field) => {
  // // //       result[field] = filterAndSortData(filteredDevice, field)
  // // //     })
  // // //     let i = 1;
  // // //     if(filteredDevice[0].device.name === device.device.name) {
  // // //       all_results[`result_${i}`] = result
  // // //     } else {
  // // //       all_results[`result_${i + 1}`] = result
  // // //       i += 1
  // // //     }
  // // //   } else {
  // // //     const result: Record<string, any> = {
  // // //       name: device.device.name,
  // // //     }
  // // //     allFields.forEach((field) => {
  // // //       all_results[field] = filterAndSortData(filtered(device.device.name), field)
  // // //     })
  // // //     all_results[`result_1`] = result
  // // //   }
  // // // })
  // console.log(all_results)
  // const jsonData = JSON.stringify(results, null, 2)
  // fs.writeFileSync(`./output/new-results.txt`, jsonData)

  const resultsArray: Record<string, any>[] = Object.values(all_results)
  // console.log(resultsArray)

  // const avghum = calcAvg(humAvgFirst)
  // const avghum_rest = 100 - avghum

  // const configHum: ChartConfiguration = {
  //   type: 'line',
  //   data: {
  //     labels: [...tsHumMaxFirst].sort((a: any, b: any) => a - b),
  //     datasets: [
  //       {
  //         label: first_device[0].device.name,
  //         data: humAvgFirst,
  //         borderColor: 'rgba(255, 0, 0, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: second_device[0].device.name,
  //         data: humAvgSecond,
  //         borderColor: 'rgba(0, 0, 255, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: third_device[0].device.name,
  //         data: humAvgThird,
  //         borderColor: 'rgba(0, 255, 0, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: fourth_device[0].device.name,
  //         data: humAvgFourth,
  //         borderColor: 'rgba(0, 255, 0, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //     ],
  //   },
  //   options: {
  //     scales: {
  //       y: {
  //         min: 0,
  //         max: 100,
  //       },
  //     },
  //   },
  // }

  //   const currentWeek = getWeek(fechaJob)
  //   console.log('Semana: ', currentWeek)

  const filteredDData = datos!.filter((item: any) => item && item!.field === 'D')
  const f_o_d_data = [...filteredDData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  const valuesD = f_o_d_data.map((item) => item.value)
  const filteredMData = datos!.filter((item: any) => item && item.field === 'M')
  const f_o_m_data = [...filteredMData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  const valuesM = f_o_m_data.map((item) => item.value)
  const filteredVData = datos!.filter((item) => item && item.field === 'V')
  const f_o_v_data = [...filteredVData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  const valuesV = f_o_v_data.map((item) => item.value)
  const filteredSData = datos!.filter((item) => item && item.field === 'S')
  const f_o_s_data = [...filteredSData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  const valuesS = f_o_s_data.map((item) => item.value)
  const filteredWData = datos!.filter((item) => item && item.field === 'W')
  const f_o_w_data = [...filteredWData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )
  const valuesW = f_o_w_data.map((item) => item.value)

  const configEvents: ChartConfiguration = {
    type: 'line',
    data: {
      // labels: [...timestampAutoH].sort((a: any, b: any) => a - b),
      // // labels: [...tsHumMaxFirst].sort((a: any, b: any) => a - b),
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

  // const table_information: TabInfo = {
  //   temp_min: Math.min(...valuesTempMin),
  //   temp_max: Math.max(...valuesAutoT),
  //   temp_avg: transformDecimals(avgtemp),
  //   hum_min: Math.min(...valuesHumMin),
  //   hum_max: Math.max(...valuesAutoH),
  //   hum_avg: transformDecimals(avghum),
  // }
  const table_information: TabInfo[] = [
    {
      // temp_min: Math.min(...valuesTempMin),
      // temp_max: Math.max(...valuesAutoT),
      // temp_avg: transformDecimals(avgtemp),

      // // temp_min: Math.min(...humMinFirst),
      // // temp_max: Math.max(...humMaxFirst),
      // // temp_avg: transformDecimals(avghum),

      // hum_min: Math.min(...valuesHumMin),
      // hum_max: Math.max(...valuesAutoH),

      // // hum_min: Math.min(...humMinFirst),
      // // hum_max: Math.max(...humMaxFirst),
      // // hum_avg: transformDecimals(avghum),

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
    // dataArray: newArray,
    dataArray: resultsArray,
    header: {
      //   device: filteredTData[0].device.name,
      //   client: filteredTData[0].device.client,
      // device: 'MDF, IDF, INZ',
      device: title,
      client: client,
      ubicacion: 'Oficina Pue',
      week: formattedDate.date,
      year: fechaJob.getFullYear(),
    },
  }

  logger.info(`Parametros diarios creados | ${title}`)
  return params
}
