export enum Genre {
  HORROR = "Horror",
  THRILLER = "Thriller",
  COMEDY = "Comedy",
  ROMANCE = "Romance",
  FANTASY = "Fantasy",
  ADVENTURE = "Adventure",
  ANTIWAR = "Anti-war",
  DRAMA = "Drama",
  ACTION = "Action",
  SCIFI = "Science-fiction",
  DYSTOPIAN = "Dystopian",
  POSTMODERN = "Postmodern",
  ANTHOLOGY = "Anthology",
  NONFICTION = "Non-fiction",
}

export enum ClubBookStatus {
  Completed = "COMPLETED",
  Reading = "READING",
  NotStarted = "NOTSTARTED",
}

export enum UserRole {
  Admin = "ADMIN",
  ClubLeader = "CLUBLEADER",
  ClubMember = "CLUBMEMBER",
  User = "USER",
}

export enum RoutePrefix {
  AUTH = "/auth",
  BOOK = "/book",
  CHANGE_PASSWORD = "/password-change",
  CLUB = "/club",
  CLUB_BOOK = "/club-book",
  CLUB_MEMBER = "/club-member",
  HEALTH_CHECK = "/health-check",
  LOGIN = "/login",
  LOGOUT = "/logout",
  RATING = "/rating",
  REQUEST_RESET = "/request-reset",
  RESET_PASSWORD = "/password-reset",
  SWAGGER = "/swagger",
  USER = "/user",
}
