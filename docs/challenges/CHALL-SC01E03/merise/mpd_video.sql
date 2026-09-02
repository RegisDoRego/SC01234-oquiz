-- =========================================
-- Table: "user"
-- =========================================
CREATE TABLE "user" (
    "id"      INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name"    VARCHAR(100) NOT NULL,
    "email"   VARCHAR(150) NOT NULL UNIQUE,
    "history" TEXT
);

-- =========================================
-- Table: "tag"
-- =========================================
CREATE TABLE "tag" (
    "id"   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" VARCHAR(100) NOT NULL
);

-- =========================================
-- Table: "video"
-- =========================================
CREATE TABLE "video" (
    "id"          INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "title"       VARCHAR(255) NOT NULL,
    "description" TEXT,
    "duration"    INT,              -- duration in seconds
    "views"       INT DEFAULT 0,
    "likes"       INT DEFAULT 0
);

-- =========================================
-- Table: "video_has_tag" (association: video <-> tag)
-- =========================================
CREATE TABLE "video_has_tag" (
    "id"       INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "video_id" INT NOT NULL,
    "tag_id"   INT NOT NULL,
    CONSTRAINT "fk_video_has_tag_video"
        FOREIGN KEY ("video_id") REFERENCES "video"("id"),
    CONSTRAINT "fk_video_has_tag_tag"
        FOREIGN KEY ("tag_id") REFERENCES "tag"("id")
);

-- =========================================
-- Table: "search"
-- =========================================
CREATE TABLE "search" (
    "id"      INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "content" VARCHAR(255) NOT NULL,
    "user_id" INT NOT NULL,
    CONSTRAINT "fk_search_user"
        FOREIGN KEY ("user_id") REFERENCES "user"("id")
);

-- =========================================
-- Table: "search_has_video" (association: search <-> video)
-- =========================================
CREATE TABLE "search_has_video" (
    "id"        INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "search_id" INT NOT NULL,
    "video_id"  INT NOT NULL,
    CONSTRAINT "fk_search_has_video_search"
        FOREIGN KEY ("search_id") REFERENCES "search"("id"),
    CONSTRAINT "fk_search_has_video_video"
        FOREIGN KEY ("video_id") REFERENCES "video"("id")
);

-- =========================================
-- Table: "user_sees_video" (association: user <-> video)
-- =========================================
CREATE TABLE "user_sees_video" (
    "id"       INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "user_id"  INT NOT NULL,
    "video_id" INT NOT NULL,
    CONSTRAINT "fk_user_sees_video_user"
        FOREIGN KEY ("user_id") REFERENCES "user"("id"),
    CONSTRAINT "fk_user_sees_video_video"
        FOREIGN KEY ("video_id") REFERENCES "video"("id")
);

-- =========================================
-- Table: "playlist"
-- =========================================
CREATE TABLE "playlist" (
    "id"      INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "title"   VARCHAR(255) NOT NULL,
    "user_id" INT NOT NULL,
    CONSTRAINT "fk_playlist_user"
        FOREIGN KEY ("user_id") REFERENCES "user"("id")
);

-- =========================================
-- Table: "playlist_has_video" (association: playlist <-> video)
-- =========================================
CREATE TABLE "playlist_has_video" (
    "id"          INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "video_id"    INT NOT NULL,
    "playlist_id" INT NOT NULL,
    CONSTRAINT "fk_playlist_has_video_video"
        FOREIGN KEY ("video_id") REFERENCES "video"("id"),
    CONSTRAINT "fk_playlist_has_video_playlist"
        FOREIGN KEY ("playlist_id") REFERENCES "playlist"("id")
);

-- =========================================
-- Table: "comment"
-- =========================================
CREATE TABLE "comment" (
    "id"       INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "content"  TEXT NOT NULL,
    "user_id"  INT NOT NULL,
    "video_id" INT NOT NULL,
    CONSTRAINT "fk_comment_user"
        FOREIGN KEY ("user_id") REFERENCES "user"("id"),
    CONSTRAINT "fk_comment_video"
        FOREIGN KEY ("video_id") REFERENCES "video"("id")
);