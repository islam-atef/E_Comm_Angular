import { IPhoto } from "./IPhoto"

export interface IProduct {
  id: number
  name: string
  description: string
  newPrice: number
  oldPrice: number
  categoryName: string
  images: IPhoto[]
}

