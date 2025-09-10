import { ChartConfiguration } from 'chart.js'
import { calcAvg, transformDecimals } from '../handlers/average'
import { DataDb } from '../interfaces/db-response.interface'
import { createGradient } from '../handlers/gradient'
import { getWeek } from '../handlers/getWeek'
import { Params, TabInfo } from '../interfaces/params.interface'

function filterAndSortData(data: DataDb[], field: string) {
  const filteredData = data!.filter((item) => item.field === field)
  const sortedData = [...filteredData].sort(
    (a, b) => parseInt(a.hour) - parseInt(b.hour),
  )

  return {
    values: sortedData.map((item) => item.value),
    timestamps: sortedData.map((item) => item.hour),
  }
}

export const prepareForPdfCopy = (
  datos: DataDb[],
  fechaJob: Date,
  formattedDate: { date: string },
) => {
  const first_device = datos!.filter(
    (item) => item.device.name === 'T-BELL-MDF',
  )
  const second_device = datos!.filter(
    (item) => item.device.name === 'T-BELL-IDF01',
  )
  const third_device = datos!.filter(
    (item) => item.device.name === 'AVINT-INZ-MM-001',
  )
  const fourth_device = datos!.filter(
    (item) => item.device.name === 'AVINT-INZ-LT-002',
  )

  const tempFields = ['temp_max', 'temp_min', 'temp_avg']
  const result_1: any = {}
  const result_2: any = {}
  const result_3: any = {}
  const result_4: any = {}
  tempFields.forEach((field) => {
    result_1[field] = filterAndSortData(first_device, field)
    result_2[field] = filterAndSortData(second_device, field)
    result_3[field] = filterAndSortData(third_device, field)
    result_4[field] = filterAndSortData(fourth_device, field)
  })

  const { values: valuesAutoT, timestamps: timestampAutoT } = result_1.temp_max
  const { values: valuesTempMin, timestamps: timestampTempMin } =
    result_1.temp_min
  const { values: valuesTempAvg, timestamps: timestampTempAvg } =
    result_1.temp_avg

  const { values: tempMaxSecond, timestamps: tsMaxTempSecond } =
    result_2.temp_max
  const { values: tempMinSecond, timestamps: tsTempMinSecond } =
    result_2.temp_min
  const { values: tempAvgSecond, timestamps: tsTempAvgSecond } =
    result_2.temp_avg

  const { values: tempMaxThird, timestamps: tsMaxTempThird } = result_3.temp_max
  const { values: tempMinThird, timestamps: tsTempMinThird } = result_3.temp_min
  const { values: tempAvgThird, timestamps: tsTempAvgThird } = result_3.temp_avg

  const { values: tempMaxFourth, timestamps: tsMaxTempFourth } =
    result_4.temp_max
  const { values: tempMinFourth, timestamps: tsTempMinFourth } =
    result_4.temp_min
  const { values: tempAvgFourth, timestamps: tsTempAvgFourth } =
    result_4.temp_avg

  // const filteredTData = datos!.filter((item) => item.field === 'temp_max')
  // const f_o_t_d = [...filteredTData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )
  // const valuesAutoT = f_o_t_d.map((item) => item.value)
  // const timestampAutoT = f_o_t_d.map((item) => item.hour)
  // // const timestampAutoT = filteredTData.map((item) => item.hour)

  // const filteredTempMinData = datos!.filter((item) => item.field === 'temp_min')
  // const f_o_tmin_d = [...filteredTempMinData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )
  // const valuesTempMin = f_o_tmin_d.map((item) => item.value)
  // const timestampTempMin = f_o_tmin_d.map((item) => item.hour)

  // const filteredTempAvgData = datos!.filter((item) => item.field === 'temp_avg')
  // const f_o_tavg_d = [...filteredTempAvgData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )

  // const ffdtemp = first_device!.filter((item) => item.field === 'temp_avg')
  // const fd_f_o_tavg_d = [...ffdtemp].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )

  // const valuesTempAvg = f_o_tavg_d.map((item) => item.value)
  const avgtemp = calcAvg(valuesTempAvg)
  // const avgtemp_rest = 50 - avgtemp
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
          label: first_device[0].device.name,
          data: valuesTempAvg,
          borderColor: 'rgba(255, 0, 0, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: second_device[0].device.name,
          data: tempAvgSecond,
          borderColor: 'rgba(0, 0, 255, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: third_device[0].device.name,
          data: tempAvgThird,
          borderColor: 'rgba(0, 255, 0, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: fourth_device[0].device.name,
          data: tempAvgFourth,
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
  // const config: ChartConfiguration = {
  //   type: 'line',
  //   data: {
  //     labels: [...timestampAutoT].sort((a: any, b: any) => a - b),
  //     datasets: [
  //       {
  //         label: 'Temp Max',
  //         data: valuesAutoT,
  //         borderColor: 'rgba(255, 0, 0, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: 'Temp Min',
  //         data: valuesTempMin,
  //         borderColor: 'rgba(0, 0, 255, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: 'Temp Prom',
  //         data: valuesTempAvg,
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
  //         max: 40,
  //       },
  //     },
  //   },
  // }

  const humFields = ['hum_max', 'hum_min', 'hum_avg']
  const resultH_1: any = {}
  const resultH_2: any = {}
  const resultH_3: any = {}
  const resultH_4: any = {}
  humFields.forEach((field) => {
    resultH_1[field] = filterAndSortData(first_device, field)
    resultH_2[field] = filterAndSortData(second_device, field)
    resultH_3[field] = filterAndSortData(third_device, field)
    resultH_4[field] = filterAndSortData(fourth_device, field)
  })

  const { values: humMaxFirst, timestamps: tsHumMaxFirst } = resultH_1.hum_max
  const { values: humMinFirst, timestamps: tsHumMinFirst } = resultH_1.hum_min
  const { values: humAvgFirst, timestamps: tsHumAvgFirst } = resultH_1.hum_avg

  const { values: humMaxSecond, timestamps: tsHumMaxSecond } = resultH_2.hum_max
  const { values: humMinSecond, timestamps: tsHumMinSecond } = resultH_2.hum_min
  const { values: humAvgSecond, timestamps: tsHumAvgSecond } = resultH_2.hum_avg

  const { values: humMaxThird, timestamps: tsHumMaxThird } = result_3.temp_max
  const { values: humMinThird, timestamps: tsHumMinThird } = result_3.temp_min
  const { values: humAvgThird, timestamps: tsHumAvgThird } = result_3.temp_avg

  const { values: humMaxFourth, timestamps: tsHumMaxFourth } = result_4.temp_max
  const { values: humMinFourth, timestamps: tsHumMinFourth } = result_4.temp_min
  const { values: humAvgFourth, timestamps: tsHumAvgFourth } = result_4.temp_avg

  // const filteredHData = datos!.filter((item) => item.field === 'hum_max')
  // const fil_ord_h_data = [...filteredHData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )
  // const valuesAutoH = fil_ord_h_data.map((item) => item.value)
  // const timestampAutoH = fil_ord_h_data.map((item) => item.hour)

  // const filteredHumMinData = datos!.filter((item) => item.field === 'hum_min')
  // const fil_ord_hmin_data = [...filteredHumMinData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )
  // const valuesHumMin = fil_ord_hmin_data.map((item) => item.value)

  // const filteredHumAvgData = datos!.filter((item) => item.field === 'hum_avg')
  // const fil_ord_havg_data = [...filteredHumAvgData].sort(
  //   (a, b) => parseInt(a.hour) - parseInt(b.hour),
  // )
  // const valuesHumAvg = fil_ord_havg_data.map((item) => item.value)

  const avghum = calcAvg(humAvgFirst)
  const avghum_rest = 100 - avghum

  // console.log([...filteredHData].sort((a,b) => parseInt(a.hour) - parseInt(b.hour)));
  // console.log({ valuesAutoH, valuesHumMin, valuesHumAvg })

  const configHum: ChartConfiguration = {
    type: 'line',
    data: {
      labels: [...tsHumMaxFirst].sort((a: any, b: any) => a - b),
      datasets: [
        {
          label: first_device[0].device.name,
          data: humAvgFirst,
          borderColor: 'rgba(255, 0, 0, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: second_device[0].device.name,
          data: humAvgSecond,
          borderColor: 'rgba(0, 0, 255, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: third_device[0].device.name,
          data: humAvgThird,
          borderColor: 'rgba(0, 255, 0, 1)',
          borderWidth: 1,
          fill: false,
        },
        {
          label: fourth_device[0].device.name,
          data: humAvgFourth,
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
  // const configHum: ChartConfiguration = {
  //   type: 'line',
  //   data: {
  //     labels: [...tsHumMaxFirst].sort((a: any, b: any) => a - b),
  //     datasets: [
  //       {
  //         label: 'Hum Max',
  //         data: valuesAutoH,
  //         borderColor: 'rgba(255, 0, 0, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: 'Hum Min',
  //         data: valuesHumMin,
  //         borderColor: 'rgba(0, 0, 255, 1)',
  //         borderWidth: 1,
  //         fill: false,
  //       },
  //       {
  //         label: 'Hum Prom',
  //         data: valuesHumAvg,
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
      // labels: [...timestampAutoH].sort((a: any, b: any) => a - b),
      labels: [...tsHumMaxFirst].sort((a: any, b: any) => a - b),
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
      temp_min: Math.min(...valuesTempMin),
      temp_max: Math.max(...valuesAutoT),
      temp_avg: transformDecimals(avgtemp),
      // hum_min: Math.min(...valuesHumMin),
      // hum_max: Math.max(...valuesAutoH),
      hum_min: Math.min(...humMinFirst),
      hum_max: Math.max(...humMaxFirst),
      hum_avg: transformDecimals(avghum),
    },
  ]

  const params: Params = {
    config: config,
    configHum: configHum,
    configEvents: configEvents,
    movement: valuesM,
    door: valuesD,
    smoke: valuesS,
    vandalism: valuesV,
    tableInformation: table_information,
    header: {
      //   device: filteredTData[0].device.name,
      //   client: filteredTData[0].device.client,
      device: 'MDF, IDF, INZ',
      client: 'T-BELL/AVINT',
      ubicacion: 'Oficina Pue',
      week: formattedDate.date,
      year: fechaJob.getFullYear(),
    },
  }

  return params
}
