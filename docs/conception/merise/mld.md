user: id (PK), email, firstname, lastname, password, role
quiz: id (PK), title, description, author_id (FK -> user.id)
tag: id (PK), name, parent_tag_id (FK tag.id)
question: id (PK),description, wiki, anecdote, quiz_id (FK quiz.id), level_id (FK -> level.id)
choice: id(PK), description, is_valid, question_id (FK -> question.id)
level: id (PK), name
attempt: id(PK), user_id (FK -> user.id), quiz_id (FK -> quiz.id), date, user_score, max_score
quiz_has_tag: id(PK), quiz_id (FK -> quiz.id), tag_id (FK -> tag.id)
