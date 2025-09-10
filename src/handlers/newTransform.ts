export const newTransformedData = (data: any) => {
  const transformedData = []

  for (const item of data) {
    const device = Object.keys(item)[0] // Obtiene la clave del primer objeto
    const fieldData = item[device] // Obtiene el objeto anidado
    // console.log(device);
    // console.log(fieldData);

    for (const field in fieldData) {
      for (const entry of fieldData[field]) {
        const transformedItem = {
          device,
          field,
          timestamp: entry.timestamp,
          value: entry.values.value,
        }
        transformedData.push(transformedItem)
      }
    }
  }

  // console.log('newTransformedData: ', transformedData);
  return transformedData
}
