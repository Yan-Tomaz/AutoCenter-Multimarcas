export interface Car {
  id: number
  brand: string
  name: string
  year: number
  price: number
  km: number
  image: string
  colors: string[]
  description: string
  specs: {
    motor: string
    cambio: string
    combustivel: string
    portas: number
  }
}