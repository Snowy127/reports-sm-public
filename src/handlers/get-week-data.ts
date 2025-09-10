import { DataDb } from '../interfaces/db-response.interface'
import { environment } from '../new'
import logger from './logger'

/**
 * 
 * @param device 
 * @param token 
 * @returns 
 */
export const getWeekData = async (device: string, token: string) => {
  const todayDate = new Date()
  // const todayDate = new Date(2024, 5, 5)

  const uri = `${environment.url}/data/weekly-data/${device}?startDate=${todayDate.getFullYear()}-${
    todayDate.getMonth() + 1
  }-${todayDate.getDate()}`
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
    // console.log(JSON.stringify(datos, null, 2))
    logger.info(`GET: ${uri}`)
    return datos
  } catch (error) {
    console.log(`Error con la petición: ${error}`)
  }
}
