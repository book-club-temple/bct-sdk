import { DateValue, Id } from "../core"

export interface Club {
  name: string
  clubEmblem?: string | null
}

export interface ApiClubGetList extends Club {
  id: Id
  createdAt: DateValue
}

export type ApiClubGet = ApiClubGetList
