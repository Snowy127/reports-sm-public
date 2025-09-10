export interface Kaa {
  dispositivo: Dispositivo
}

export interface Dispositivo {
  '7972b37d-abbc-4040-bf28-da890467ba83': {
    [key: string]: The7972B37DAbbc4040Bf28Da890467Ba83[]
  }
}

export interface The7972B37DAbbc4040Bf28Da890467Ba83 {
  timestamp: Date
  values: Values
}

export interface Values {
  value: number
}

export interface ITD {
  timestamp: string
  field: string
  value: number
  device: string
}
