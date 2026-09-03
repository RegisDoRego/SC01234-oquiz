-- ============================
-- TABLE: user
-- ============================
CREATE TABLE
  "user" (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: video
-- ============================
CREATE TABLE
  video (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    media_url TEXT NOT NULL UNIQUE,
    thumbnail_url TEXT,
    author_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: playlist
-- ============================
CREATE TABLE
  playlist (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    is_public BOOLEAN NOT NULL DEFAULT TRUE,
    user_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: comment
-- ============================
CREATE TABLE
  comment (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    content TEXT NOT NULL,
    video_id INTEGER NOT NULL REFERENCES video (id) ON DELETE CASCADE,
    author_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    parent_comment_id INTEGER REFERENCES comment (id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: tag
-- ============================
CREATE TABLE
  tag (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: search
-- ============================
CREATE TABLE
  search (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    query TEXT NOT NULL,
    user_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: video_playlist
-- ============================
CREATE TABLE
  video_playlist (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    video_id INTEGER NOT NULL REFERENCES video (id) ON DELETE CASCADE,
    playlist_id INTEGER NOT NULL REFERENCES playlist (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
  );

-- ============================
-- TABLE: video_tag
-- ============================
CREATE TABLE
  video_tag (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    video_id INTEGER NOT NULL REFERENCES video (id) ON DELETE CASCADE,
    tag_id INTEGER NOT NULL REFERENCES tag (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    PRIMARY KEY (video_id, tag_id)
  );

-- ============================
-- TABLE: subscription
-- ============================
CREATE TABLE
  subscription (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    follower_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    followed_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    PRIMARY KEY (follower_id, followed_id)
  );

-- ============================
-- TABLE: view
-- ============================
CREATE TABLE
  view (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    video_id INTEGER NOT NULL REFERENCES video (id) ON DELETE CASCADE,
    viewer_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
  );

-- ============================
-- TABLE: like
-- ============================
CREATE TABLE
  "like" (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    video_id INTEGER NOT NULL REFERENCES video (id) ON DELETE CASCADE,
    viewer_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
  );