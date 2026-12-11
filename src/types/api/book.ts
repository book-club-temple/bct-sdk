import { Genre } from "../../constants"
import { DateValue, Id } from "../core"

export interface Book {
  title: string
  author: string
  pages: number
  yearPublished: number
  genre: Genre
  addedBy?: Id | null
  createdAt: DateValue
}

export interface ApiBookGetList extends Book {
  id: Id
}

export type ApiBookGet = ApiBookGetList

export type ApiBookPost = Book

export type ApiBookPatch = Partial<ApiBookPost>
