# Data Dictionary

Database: Video Platform (PostgreSQL)

---

## Table: `user`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique user identifier |
| name | VARCHAR(100) | NOT NULL | User's display name |
| email | VARCHAR(150) | NOT NULL, UNIQUE | User's email address, used for login/contact |
| history | TEXT | — | User's viewing/activity history (free text or serialized data) |

---

## Table: `tag`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique tag identifier |
| name | VARCHAR(100) | NOT NULL | Label/keyword used to categorize videos |

---

## Table: `video`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique video identifier |
| title | VARCHAR(255) | NOT NULL | Video title |
| description | TEXT | — | Detailed description of the video content |
| duration | INT | — | Video length, in seconds |
| views | INT | DEFAULT 0 | Total number of times the video has been viewed |
| likes | INT | DEFAULT 0 | Total number of likes received |

---

## Table: `video_has_tag`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique record identifier |
| video_id | INT | FK → video(id), NOT NULL | Video associated with the tag |
| tag_id | INT | FK → tag(id), NOT NULL | Tag associated with the video |

---

## Table: `search`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique search identifier |
| content | VARCHAR(255) | NOT NULL | Text query entered by the user |
| user_id | INT | FK → user(id), NOT NULL | User who performed the search |

---

## Table: `search_has_video`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique record identifier |
| search_id | INT | FK → search(id), NOT NULL | Search that returned the video |
| video_id | INT | FK → video(id), NOT NULL | Video returned by the search |

---

## Table: `user_sees_video`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique record identifier |
| user_id | INT | FK → user(id), NOT NULL | User who watched the video |
| video_id | INT | FK → video(id), NOT NULL | Video that was watched |

---

## Table: `playlist`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique playlist identifier |
| title | VARCHAR(255) | NOT NULL | Playlist name |
| user_id | INT | FK → user(id), NOT NULL | Owner/creator of the playlist |

---

## Table: `playlist_has_video`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique record identifier |
| video_id | INT | FK → video(id), NOT NULL | Video included in the playlist |
| playlist_id | INT | FK → playlist(id), NOT NULL | Playlist containing the video |

---

## Table: `comment`

| Field | Type | Constraints | Description |
|---|---|---|---|
| id | INT | PK, IDENTITY | Unique comment identifier |
| content | TEXT | NOT NULL | Text content of the comment |
| user_id | INT | FK → user(id), NOT NULL | User who wrote the comment |
| video_id | INT | FK → video(id), NOT NULL | Video the comment was posted on |