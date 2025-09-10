export interface DataDb {
  id: string
  date: Date
  hour: string
  field: Field
  value: number
  device: Device
}

export enum Field {
  D = 'D',
  HumAvg = 'hum_avg',
  HumMax = 'hum_max',
  HumMin = 'hum_min',
  M = 'M',
  S = 'S',
  TempAvg = 'temp_avg',
  TempMax = 'temp_max',
  TempMin = 'temp_min',
  V = 'V',
  W = 'W',
}

export interface Device {
  id: string
  app: string
  app_ver: string
  name: string
  lat: string
  lon: string
  client: string
  api: string
  active: boolean
  cid: string
  data: string[]
  dayData: DayAvg[]
}

export interface DayAvg {
  id: string
  date: string
  hour: string
  field: Field | string
  value: number
  device: Device
}

export interface WeekDb {
  id: string
  date: Date
  field: Field
  value: number
  device: Device
}

// Clients / Devices

export interface ClientIF {
  id: string
  name: string
  address: string
  logo: string
  rfc: string
  devices: Device[]
  emailList: ClientEmail[]
}

export interface ClientEmail {
  id: string
  emailAddress: string
}

export interface GroupedItem {
  date: Date
  hour: string
  fields: { field: string; value: number }[]
  device: Device
}

export interface GroupedItemW {
  date: Date
  fields: { field: string; value: number }[]
  device: Device
}
