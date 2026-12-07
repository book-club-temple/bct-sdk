import { ClubBookStatus } from "../../constants/enum"
import { DateValue, Id } from "../core"
import { ApiBookGet } from "./book"
import { ApiClubGet } from "./club"

export interface ClubBook {
  bookId: Id
  clubId: Id
  status: ClubBookStatus
  completedAt?: DateValue | null
}

export interface ApiClubBookGetList {
  bookId: Id
  clubId: Id
  status: ClubBookStatus
  completedAt: DateValue | null
  book?: ApiBookGet
  club?: ApiClubGet
}

export type ApiClubBookGet = ApiClubBookGetList

export type ApiGetClubBookList = ApiClubBookGetList
export type ApiGetClubBook = ApiClubBookGet
