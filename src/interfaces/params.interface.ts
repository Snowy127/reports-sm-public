import { ChartConfiguration } from 'chart.js'
import { DataDb } from './db-response.interface'

export interface Params {
  config: ChartConfiguration // Reemplaza 'ConfigType' con el tipo correspondiente para 'config'
  configGaugeTemp?: ChartConfiguration<'doughnut'> // Reemplaza 'ConfigType' con el tipo correspondiente
  configHum: ChartConfiguration // Reemplaza 'ConfigType' con el tipo correspondiente
  configGaugeHum?: ChartConfiguration<'doughnut'> // Reemplaza 'ConfigType' con el tipo correspondiente
  door?: number[] // Reemplaza 'ValueType' con el tipo correspondiente para 'valuesD'
  movement?: number[] // Reemplaza 'ValueType' con el tipo correspondiente para 'valuesM'
  vandalism?: number[] // Reemplaza 'ValueType' con el tipo correspondiente para 'valuesV'
  smoke?: number[] // Reemplaza 'ValueType' con el tipo correspondiente para 'valuesS'
  water?: number[] // Reemplaza 'ValueType' con el tipo correspondiente para 'valuesW'
  configEvents: ChartConfiguration
  tableInformation?: TabInfo | TabInfo[]
  data?: any
  dataArray?: any[]
  header: {
    device: string
    client: string
    ubicacion: string
    week: string // Reemplaza con el tipo correcto si 'formattedDate.date' no es una cadena
    year: number // Si 'fechaJob.getFullYear()' devuelve un número
  }
}

export interface TabInfo {
  temp_min: number
  temp_max: number
  temp_avg: number
  hum_min: number
  hum_max: number
  hum_avg: number
}

export interface NewTableInfo {
  info: DataDb[]
}
