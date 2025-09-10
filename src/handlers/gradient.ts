import { createCanvas } from 'canvas'

export function createGradient(color1: string, color2: string, color3: string) {
  const canvas = createCanvas(225, 200) // Crea un lienzo
  const ctx = canvas.getContext('2d')

  // Creamos el gradiente en el lienzo
  const gradient = ctx.createLinearGradient(0, 0, 700, 0)
  gradient.addColorStop(0, color1)
  gradient.addColorStop(0.7, color2)
  gradient.addColorStop(1, color3)

  return gradient // Devuelve el gradiente creado
}
