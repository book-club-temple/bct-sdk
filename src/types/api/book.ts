import { DateValue, Id } from "../core"

export interface Book {
  title: string
  author: string
  pages: number
  yearPublished: number
  genre: string
}

export interface ApiBookGetList extends Book {
  id: Id
  createdAt: DateValue
}

export type ApiBookGet = ApiBookGetList
