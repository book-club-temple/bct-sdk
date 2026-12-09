# BCT SDK (`@book-club-temple/bct-sdk`)

Shared TypeScript types, interfaces, and constants for **Book Club Temple (BCT)**.

---

## Installation

### From GitHub
```bash
# Using Yarn
yarn add @book-club-temple/bct-sdk@github:book-club-temple/bct-sdk

# Using npm
npm install git+https://github.com/book-club-temple/bct-sdk.git
```

To pin to a specific version tag or branch:
```bash
yarn add @book-club-temple/bct-sdk@github:book-club-temple/bct-sdk#v0.0.1
```

### Local Development
To link or install locally from a sibling repository:
```bash
yarn add @book-club-temple/bct-sdk@file:../bct-sdk
```

---

## Usage

Import enums, API models, and utility types directly from `@book-club-temple/bct-sdk`:

```ts
import {
  // Constants & Enums
  Genre,
  ClubBookStatus,
  UserRole,
  RoutePrefix,

  // Core Enums & Types
  Lang,
  HttpMethod,
  Id,
  DateValue,
  SortOrder,
  QueryParams,
  QueryParamsKeys,

  // API Interfaces & Types
  Book,
  ApiBookGet,
  Club,
  ApiClubGet,
  ClubBook,
  ApiClubBookGet,
  ClubMember,
  ApiClubMemberGet,
  Rating,
  ApiRatingGet,
  User,
  ApiUserGet,

  // Utility Types
  PartialBy,
  Voidable,
  VoidableProps,
  VoidableUndefined,
} from "@book-club-temple/bct-sdk";
```

---

## What's Included

### 1. Constants (`src/constants`)
- **`Genre`** — Book genres (`Horror`, `Thriller`, `Comedy`, `Romance`, `Fantasy`, `Adventure`, `Anti-war`, `Drama`, `Action`, `Science-fiction`, `Dystopian`, `Postmodern`, `Anthology`, `Non-fiction`)
- **`ClubBookStatus`** — Reading status within a club (`COMPLETED`, `READING`, `NOTSTARTED`)
- **`UserRole`** — User permission roles (`ADMIN`, `CLUBLEADER`, `CLUBMEMBER`, `USER`)
- **`RoutePrefix`** — API route prefixes (`/auth`, `/book`, `/club`, `/club-book`, `/club-member`, `/health-check`, `/rating`, `/user`, etc.)

### 2. Core Types (`src/types/core.ts`)
- **`Id`** — `string` (matches PostgreSQL `bigint` IDs)
- **`DateValue`** — `Date | string` (covers both backend `Date` instances and JSON ISO timestamps)
- **`SortOrder`** — `"asc" | "desc"`
- **`Lang`** — Supported languages (`en`, `de`, `fr`, `es`)
- **`HttpMethod`** — Standard HTTP request methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, etc.)
- **`QueryParams` & `QueryParamsKeys`** — Standard query parameter keys (`language`, `limit`, `order`, `page`, `role`, `search`, `sortOrder`, `token`)
- **Common API Contracts** — `ParamsId`, `DataId`, `ReplyMessage`, `ReplyData<T>`, `ReplyDataCount<T>`, `ApiErrorReply`, `QuerystringPagination`, `QuerystringPaginationOrdering`, `QuerystringPaginationLanguage`

### 3. API Domain Models (`src/types/api`)
- **Auth** (`ApiLoginPost`, `ApiAuthTokens`, `ApiRequestResetPost`, `ApiResetPasswordPost`, `ApiChangePasswordPost`)
- **Book** (`Book`, `ApiBookGetList`, `ApiBookGet`, `ApiBookPost`, `ApiBookPatch`)
- **Club** (`Club`, `ApiClubGetList`, `ApiClubGet`)
- **ClubBook** (`ClubBook`, `ApiClubBookGetList`, `ApiClubBookGet`, plus aliases `ApiGetClubBookList`, `ApiGetClubBook`)
- **ClubMember** (`ClubMember`, `ApiClubMemberGetList`, `ApiClubMemberGet`)
- **Health** (`ApiHealthCheckGet`)
- **Rating** (`Rating`, `ApiRatingGetList`, `ApiRatingGet`)
- **User** (`User`, `ApiUserGetList`, `ApiUserGet`, `ApiUserRegisterPost`, `ApiUserPost`, `ApiClubLeaderInvitePost`, `ApiSignedLinkResponse`, `ApiRegisterWithInvite`, `ApiRegisterWithInviteQuery`, `QuerystringUserList`)

### 4. Utility Types (`src/types/utils.ts`)
- **`PartialBy<T, K>`** — Makes specific keys `K` of `T` optional
- **`Voidable<T>`** — `T | undefined | null`
- **`VoidableProps<T, K>`** — Makes specific keys `K` of `T` optional and nullable
- **`VoidableUndefined<T>`** — Allows `null` on any property of `T` that accepts `undefined`

---

## Development

Install dependencies and compile TypeScript to `dist/`:

```bash
# Install dependencies (automatically runs `prepare` build)
yarn install

# Manually compile TypeScript
yarn build
```

## License

MIT © DarrellRoberts
