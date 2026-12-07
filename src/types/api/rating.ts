import { DateValue, Id } from "../core"
import { ApiBookGet } from "./book"
import { ApiClubGet } from "./club"
import { ApiUserGet } from "./user"

export interface Rating {
  userId: Id
  bookId: Id
  clubId: Id
  score: string | number
}

export interface ApiRatingGetList extends Rating {
  id: Id
  createdAt: DateValue
  user?: ApiUserGet
  book?: ApiBookGet
  club?: ApiClubGet
}

export type ApiRatingGet = ApiRatingGetList
