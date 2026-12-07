import { DateValue, Id } from "../core"
import { ApiClubGet } from "./club"
import { ApiUserGet } from "./user"

export interface ClubMember {
  clubId: Id
  userId: Id
}

export interface ApiClubMemberGetList extends ClubMember {
  joinedAt: DateValue
  club?: ApiClubGet
  user?: ApiUserGet
}

export type ApiClubMemberGet = ApiClubMemberGetList
