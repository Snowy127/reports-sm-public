export const getWeek = (date: Date): number => {
  const boy = new Date(date.getFullYear(), 0, 1)
  const tdim = date.getTime() - boy.getTime()
  const de = Math.ceil(tdim / (1000 * 60 * 60 * 24))
  const woy = Math.ceil((de + boy.getDay() + 1) / 7)

  return woy
}
