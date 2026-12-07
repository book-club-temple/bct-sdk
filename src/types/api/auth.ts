export interface ApiLoginPost {
  email: string
  password: string
}

export interface ApiAuthTokens {
  access: string
  refresh: string
}

export interface ApiRequestResetPost {
  email: string
}

export interface ApiResetPasswordPost {
  token: string
  newPassword: string
}

export interface ApiChangePasswordPost {
  password: string
  newPassword: string
}
