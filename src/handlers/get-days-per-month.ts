import { DataDb } from '../interfaces/db-response.interface'
import { environment } from '../new'
import logger from './logger'

export const getDaysPerMonth = async (device: string, token: string) => {
  const todayDate = new Date()

  const uri = `${environment.url}/data/month-days/${device}?year=${todayDate.getFullYear()}&month=${
    todayDate.getMonth()
  }`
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
    logger.error(`Error con la petición: ${error}`)
  }
}
