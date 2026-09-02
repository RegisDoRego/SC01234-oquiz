-- Script de création des tables PostgreSQL
-- Généré à partir du MLD (docs/conception/merise/mld.md)
CREATE TABLE
    "level" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE
    );

CREATE TABLE
    "user" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        firstname VARCHAR(100) NOT NULL,
        lastname VARCHAR(100) NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'user'
    );

CREATE TABLE
    "tag" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        parent_tag_id INTEGER REFERENCES "tag" (id) ON DELETE SET NULL
    );

CREATE TABLE
    "quiz" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        author_id INTEGER NOT NULL REFERENCES "user" (id) ON
        SET
            NULL
    );

CREATE TABLE
    "question" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        description TEXT NOT NULL,
        wiki VARCHAR(255),
        anecdote TEXT,
        quiz_id INTEGER NOT NULL REFERENCES "quiz" (id) ON DELETE CASCADE,
        level_id INTEGER NOT NULL REFERENCES "level" (id) ON DELETE RESTRICT
    );

CREATE TABLE
    "choice" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        description TEXT NOT NULL,
        is_valid BOOLEAN NOT NULL DEFAULT FALSE,
        question_id INTEGER NOT NULL REFERENCES "question" (id) ON DELETE CASCADE
    );

CREATE TABLE
    "attempt" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
        quiz_id INTEGER NOT NULL REFERENCES "quiz" (id) ON DELETE CASCADE,
        date TIMESTAMPTZ NOT NULL DEFAULT NOW (),
        user_score INTEGER NOT NULL,
        max_score INTEGER NOT NULL
    );

CREATE TABLE
    "quiz_has_tag" (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        quiz_id INTEGER NOT NULL REFERENCES "quiz" (id) ON DELETE CASCADE,
        tag_id INTEGER NOT NULL REFERENCES "tag" (id) ON DELETE CASCADE,
        UNIQUE (quiz_id, tag_id)
    );

CREATE TABLE
    "table_name" (
        "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        "created_at" TIMESTAMPTZ NOT NULL default (now ()),
        "updated_at" TIMESTAMPTZ
    );