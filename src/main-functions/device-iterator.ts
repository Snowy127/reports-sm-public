import { ClientIF } from '../interfaces/db-response.interface'
import { environment } from '../new'

/**
 * Fetches a list of clients from the API.
 * 
 * This function sends a GET request to the `/clients` endpoint, retrieves the client data,
 * and returns it as an array of `ClientIF` objects.
 * @param {String} token 
 * @returns {Promise<ClientIF[]|undefined>} A promise that resolves to an array of `ClientIF` objects, or `undefined` if an error occurs.
 * @throws {Error} If the fetch fails
 */
export const deviceIterator = async (token: string) => {
  try {
    const uri = `${environment.url}/clients`
    // const uri = `http://localhost:3001/api/clients`
    const api = await fetch(uri, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
      },
    })
    const cd: ClientIF[] = await api.json()
    return cd
  } catch (error) {
    console.log('Error al hacer petición', error)
  }
}
