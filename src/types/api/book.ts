import { Genre } from "../../constants"
import { DateValue, Id } from "../core"

export interface Book {
  title: string
  author: string
  pages: number
  yearPublished: number
  genre: Genre
  addedBy?: Id | null
}

export interface ApiBookGetList extends Book {
  id: Id
  createdAt: DateValue
}

export type ApiBookGet = ApiBookGetList

export type ApiBookPost = Omit<Book, "addedBy">

export type ApiBookPatch = Partial<ApiBookPost>