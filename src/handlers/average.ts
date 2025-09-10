export function calcularPromedio(numeros: number[]): number {
  if (numeros.length === 0) {
    return 0 // Retorna 0 si el array está vacío para evitar dividir entre 0
  }

  const suma = numeros.reduce((total, numero) => total + numero, 0)
  console.log(suma)
  const promedio = suma / numeros.length
  return promedio
}

export const calcAvg = (data: any) => {
  const values = data.map((item: any) => +item)

  const valuenum = sumarArray(values)

  const res = valuenum / values.length
  return res
}

export function sumarArray(arr: number[]): number {
  const suma = arr.reduce(
    (acumulador, valorActual) => acumulador + valorActual,
    0,
  )
  return suma
}

export const transformDecimals = (res: number): number => {
  const roundedNumber = Number(res.toFixed(2))
  return roundedNumber
}
