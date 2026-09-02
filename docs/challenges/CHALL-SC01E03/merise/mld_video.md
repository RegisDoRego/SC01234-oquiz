tag: id (PK), name
video_has_tag: id (PK), video_id (fk -> video.id), tag_id (fk -> tag.id)

search: id (PK), content
user_has_search: id (PK), user_id (fk -> user.id), search_id (fk -> search.id)

video: id (PK), title, description, duration, views, likes
search_has_video: id (PK), search_id (fk -> search.id), video_id (fk -> video.id)

user: id (PK), name, email, history
user_sees_video: id (PK), user_id (fk -> user.id), video_id (fk -> video.id)

playlist: id (PK), title
playlist_has_video: id (PK), video_id (fk -> video.id), playlist_id (fk -> playlist.id)

comment: id (PK), content
user_writes_comment: id (PK), user_id (fk -> user.id), comment_id (fk -> comment.id)
