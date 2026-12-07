import { UserRole } from "../../constants/enum"
import {
  DateValue,
  Id,
  Lang,
  QuerystringPagination,
  SortOrder,
} from "../core"

export interface User {
  username: string
  email: string
  passwordHash: string
  profileUrl?: string | null
  language?: Lang | string | null
}

export interface ApiUserGetList {
  id: Id
  username: string
  email: string
  role: UserRole
  profileUrl: string | null
  isActive: boolean
  language?: Lang | string | null
  createdAt: DateValue
  deactivatedAt?: DateValue | null
}

export type ApiUserGet = ApiUserGetList

export interface ApiUserRegisterPost {
  email: string
  username: string
  passwordHash: string
  profileUrl?: string | null
  language?: Lang
}

export interface ApiUserPost extends ApiUserRegisterPost {
  role?: UserRole
}

export interface ApiClubLeaderInvitePost {
  email: string
  username: string
}

export interface ApiSignedLinkResponse {
  token: string
  link: string
  expiresAt: string
}

export interface ApiRegisterWithInvite {
  password: string
  username?: string
}

export interface ApiRegisterWithInviteQuery {
  token: string
}

export interface QuerystringUserList extends QuerystringPagination {
  search?: string
  sortOrder?: SortOrder
  role?: UserRole
}
