import { GroupedItem } from '../interfaces/db-response.interface'
import { TabInfo } from '../interfaces/params.interface'
import { calcAvg } from './average'

export function generarTabla(ob: TabInfo) {
  // let tablaHTML =
  //   '<table border="1" style="width: 100%; text-align: center; font-size: 10px;">'
  // tablaHTML +=
  //   '<tr><th colspan="2">Min</th><th colspan="2">Prom</th><th colspan="2">Max</th></tr>'

  // array.forEach((objeto, index) => {
  //   const colorFondo = index % 2 === 0 ? 'lightblue' : 'lightgreen' // Alterna entre dos colores
  //   tablaHTML += `<tr style="height: 12px;">`
  //   tablaHTML += `<td>${index} c°</td>`
  //   tablaHTML += `<td>${index} hr</td>`

  //   tablaHTML += `<td colspan="2">${objeto} c°</td>`

  //   tablaHTML += `<td>${index} c°</td>`
  //   tablaHTML += `<td>${objeto} hr</td>`
  //   tablaHTML += '</tr>'
  // })

  // tablaHTML += '</table>'

  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue"></th>
        <th class="border-b text-blue">Mínimo</th>
        <th class="border-b text-blue">Promedio</th>
        <th class="border-b text-blue">Máximo</th>
      </tr>
    </thead>
  `
  tablaHTML += `
    <tbody>
      <tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">Temperatura</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_min}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_avg}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_max}</td>
      </tr>
      <tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">Humedad</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_min}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_avg}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_max}</td>
      </tr>
    </tbody>
  `
  tablaHTML += '</table>'

  return tablaHTML
}

export function genTable(ob: TabInfo) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue"></th>
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Mínimo</th>
        <th class="border-b text-blue">Promedio</th>
        <th class="border-b text-blue">Máximo</th>
      </tr>
    </thead>
  `
  tablaHTML += `
    <tbody>
      <tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">Temperatura</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_min}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_min}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_avg}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.temp_max}</td>
      </tr>
      <tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">Humedad</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_min}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_avg}</td>
        <td class="border-b border-slate-500 text-slate-500">${ob.hum_max}</td>
      </tr>
    </tbody>
  `
  tablaHTML += '</table>'

  return tablaHTML
}

// export function generateTable(data: any) {
//   let tablaHTML =
//     '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-fixed">'
//   tablaHTML += `
//     <thead>
//       <tr class="height-15">
//         <th class="border-b text-blue">Dispositivo</th>
//         <th class="border-b text-blue">Apertura</th>
//         <th class="border-b text-blue">Movimiento</th>
//         <th class="border-b text-blue">Humo</th>
//         <th class="border-b text-blue">Vandalismo</th>
//         <th class="border-b text-blue">Inundación</th>
//       </tr>
//     </thead>
//   `
//   tablaHTML += '<tbody>'

//   // Iterar sobre cada resultado
//   for (const key in data) {
//     console.log(key)
//     if (data.hasOwnProperty(key)) {
//       const result = data[key];
//       console.log(result)

//       tablaHTML += `<tr class="height-15">
//         <td class="border-b border-slate-500 text-slate-500">${result.name}</td>
//         <td class="border-b border-slate-500 text-slate-500">${result.D.values[0]}</td>
//         <td class="border-b border-slate-500 text-slate-500">${result.M.values[0]}</td>
//         <td class="border-b border-slate-500 text-slate-500">${result.S.values[0]}</td>
//         <td class="border-b border-slate-500 text-slate-500">${result.V.values[0]}</td>
//         <td class="border-b border-slate-500 text-slate-500">${result.W.values[0]}</td>
//       </tr>`;
//     }
//   }

//   tablaHTML += '</tbody>';
//   tablaHTML += '</table>';

//   return tablaHTML;
// }
export function newGenerateTable(data: GroupedItem[]) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-fixed">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>        
        <th class="border-b text-blue">Hora</th>
        <th class="border-b text-blue">Apertura</th>
        <th class="border-b text-blue">Movimiento</th>
        <th class="border-b text-blue">Humo</th>
        <th class="border-b text-blue">Vandalismo</th>
        <th class="border-b text-blue">Inundación</th>
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada objeto en newArray
  data.forEach((item) => {
    const deviceName = item.device.name

    // Inicializar un objeto para almacenar los valores de los campos
    const fieldValues: { [field: string]: string | number } = {}

    // Iterar sobre cada campo en fields y almacenar los valores en el objeto fieldValues
    item.fields.forEach((field) => {
      fieldValues[field.field] = field.value
    })

    if (
      fieldValues['D'] !== '0' ||
      fieldValues['M'] !== '0' ||
      fieldValues['S'] !== '0' ||
      fieldValues['V'] !== '0' ||
      fieldValues['W'] !== '0'
    ) {
      // Crear la fila de la tabla
      tablaHTML += `<tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">${deviceName}</td>      
        <td class="border-b border-slate-500 text-slate-500">${item.hour}</td>
        <td class="border-b border-slate-500 text-slate-500">${
          fieldValues['D'] || 'N/A'
        }</td>
        <td class="border-b border-slate-500 text-slate-500">${
          fieldValues['M'] || 'N/A'
        }</td>
        <td class="border-b border-slate-500 text-slate-500">${
          fieldValues['S'] || 'N/A'
        }</td>
        <td class="border-b border-slate-500 text-slate-500">${
          fieldValues['V'] || 'N/A'
        }</td>
        <td class="border-b border-slate-500 text-slate-500">${
          fieldValues['W'] || 'N/A'
        }</td>
      </tr>`
    }
  })

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}

export function generateTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-fixed">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Hora</th>
        <th class="border-b text-blue">Apertura</th>
        <th class="border-b text-blue">Movimiento</th>
        <th class="border-b text-blue">Humo</th>
        <th class="border-b text-blue">Vandalismo</th>
        <th class="border-b text-blue">Inundación</th>
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      const timestamps = result.D.timestamps // Assuming timestamps are available for property D

      // Determine the maximum length of values arrays among all properties
      const maxLength = Math.max(
        result.D.values.length,
        result.M.values.length,
        result.S.values.length,
        result.V.values.length,
        result.W.values.length,
      )

      let addRow = false

      // Iterate over each index
      for (let i = 0; i < maxLength; i++) {
        const allValuesZero = ['D', 'M', 'S', 'V', 'W'].every(
          (prop) => result[prop].values[i] === 0,
        )

        if (!allValuesZero) {
          addRow = true
          break
        }
      }

      // Iterate over each index
      for (let i = 0; i < maxLength; i++) {
        if (addRow) {
          tablaHTML += `<tr class="height-15">
          <td class="border-b border-slate-500 text-slate-500">${result.name}</td>`

          const timestamp = timestamps[0] || '' // Use an empty string if the index is out of bounds
          tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${timestamp}</td>`

          // Iterate over properties (D, M, S, V, W)
          const properties = ['D', 'M', 'S', 'V', 'W']
          for (const prop of properties) {
            const value = result[prop].values[0] || '' // Use an empty string if the index is out of bounds
            tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${value}</td>`
          }

          tablaHTML += `</tr>`
        }
      }
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}

export function midGenerateTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-fixed">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Hora</th>
        <th class="border-b text-blue">Apertura</th>
        <th class="border-b text-blue">Movimiento</th>
        <th class="border-b text-blue">Humo</th>
        <th class="border-b text-blue">Vandalismo</th>
        <th class="border-b text-blue">Inundación</th>
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      const timestamps = result.D.timestamps // Assuming timestamps are available for property D

      // If all properties are 0, skip adding the row

      // Determine the maximum length of values arrays among all properties
      const maxLength = Math.max(
        result.D.values.length,
        result.M.values.length,
        result.S.values.length,
        result.V.values.length,
        result.W.values.length,
      )

      // Iterate over each index
      for (let i = 0; i < maxLength; i++) {
        const allValuesZero = ['D', 'M', 'S', 'V', 'W'].every(
          (prop) => result[prop].values[i] === '0',
        )
        if (!allValuesZero) {
          tablaHTML += `<tr class="height-15">
            <td class="border-b border-slate-500 text-slate-500">${result.name}</td>`

          const timestamp = timestamps[i] || '' // Use an empty string if the index is out of bounds
          tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${timestamp}</td>`

          // Iterate over properties (D, M, S, V, W)
          const properties = ['D', 'M', 'S', 'V', 'W']
          for (const prop of properties) {
            const value = result[prop].values[i] || '' // Use an empty string if the index is out of bounds
            tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${value}</td>`
          }

          tablaHTML += `</tr>`
        }
      }
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}

// week events data table
export function weekEventGenerateTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-fixed">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Fecha</th>
        <th class="border-b text-blue">Apertura</th>
        <th class="border-b text-blue">Movimiento</th>
        <th class="border-b text-blue">Humo</th>
        <th class="border-b text-blue">Vandalismo</th>
        <th class="border-b text-blue">Inundación</th>
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      const timestamps = result.D.timestamps // Assuming timestamps are available for property D

      // If all properties are 0, skip adding the row

      // Determine the maximum length of values arrays among all properties
      const maxLength = Math.max(
        result.D.values.length,
        result.M.values.length,
        result.S.values.length,
        result.V.values.length,
        result.W.values.length,
      )

      // Iterate over each index
      for (let i = 0; i < maxLength; i++) {
        const allValuesZero = ['D', 'M', 'S', 'V', 'W'].every(
          (prop) => result[prop].values[i] === '0',
        )
        if (!allValuesZero) {
          tablaHTML += `<tr class="height-15">
            <td class="border-b border-slate-500 text-slate-500">${result.name}</td>`

          const timestamp = timestamps[i] || '' // Use an empty string if the index is out of bounds
          tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${timestamp.toLocaleDateString(
            'es-MX',
          )}</td>`
          // tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${timestamp.toLocaleDateString(
          //   'es-MX',
          // )}</td>`

          // Iterate over properties (D, M, S, V, W)
          const properties = ['D', 'M', 'S', 'V', 'W']
          for (const prop of properties) {
            const value = result[prop].values[i] || '' // Use an empty string if the index is out of bounds
            tablaHTML += `<td class="border-b border-slate-500 text-slate-500">${value}</td>`
          }

          tablaHTML += `</tr>`
        }
      }
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}
// week events data table
export function genWeekTempTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Max</th>
        <th class="border-b text-blue">Prom</th>
        <th class="border-b text-blue">Min</th>      
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      // console.log(result)

      // <td class="border-b border-slate-500 text-slate-500">${result.temp_max.values[0]} C°</td>
      tablaHTML += `<tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">${result.name}</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.max(
          ...result.temp_max.values,
        ).toFixed(2)} C°</td>
        <td class="border-b border-slate-500 text-slate-500">${calcAvg(
          result.temp_avg.values,
        ).toFixed(2)} C°</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.min(
          ...result.temp_min.values,
        ).toFixed(2)} C°</td>        
      </tr>`
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}
export function genWeekHumTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Max</th>
        <th class="border-b text-blue">Prom</th>
        <th class="border-b text-blue">Min</th>      
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      // console.log(result)

      tablaHTML += `<tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">${result.name}</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.max(
          ...result.hum_max.values,
        ).toFixed(2)} %</td>
        <td class="border-b border-slate-500 text-slate-500">${calcAvg(
          result.hum_avg.values,
        ).toFixed(2)} %</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.min(
          ...result.hum_min.values,
        ).toFixed(2)} %</td>        
      </tr>`
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}

export function genTempTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Max</th>
        <th class="border-b text-blue">Prom</th>
        <th class="border-b text-blue">Min</th>      
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      // console.log(result)

      // <td class="border-b border-slate-500 text-slate-500">${result.temp_max.values[0]} C°</td>
      tablaHTML += `<tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">${result.name}</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.max(
          ...result.temp_max.values,
        )} C°</td>
        <td class="border-b border-slate-500 text-slate-500">${calcAvg(
          result.temp_avg.values,
        ).toFixed(2)} C°</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.min(
          ...result.temp_min.values,
        )} C°</td>        
      </tr>`
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}
export function genHumTable(data: any) {
  let tablaHTML =
    '<table style="width: 100%; text-align: center; font-size: 10px" class="border-collapse table-auto">'
  tablaHTML += `
    <thead>
      <tr class="height-15">
        <th class="border-b text-blue">Dispositivo</th>
        <th class="border-b text-blue">Max</th>
        <th class="border-b text-blue">Prom</th>
        <th class="border-b text-blue">Min</th>      
      </tr>
    </thead>
  `
  tablaHTML += '<tbody>'

  // Iterar sobre cada resultado
  for (const key in data) {
    // console.log(key)
    if (data.hasOwnProperty(key)) {
      const result = data[key]
      // console.log(result)

      tablaHTML += `<tr class="height-15">
        <td class="border-b border-slate-500 text-slate-500">${result.name}</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.max(
          ...result.hum_max.values,
        )} %</td>
        <td class="border-b border-slate-500 text-slate-500">${calcAvg(
          result.hum_avg.values,
        ).toFixed(2)} %</td>
        <td class="border-b border-slate-500 text-slate-500">${Math.min(
          ...result.hum_min.values,
        )} %</td>        
      </tr>`
    }
  }

  tablaHTML += '</tbody>'
  tablaHTML += '</table>'

  return tablaHTML
}
