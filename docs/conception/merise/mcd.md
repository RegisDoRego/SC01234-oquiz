NIVEAU: nom
Défini, 0N NIVEAU, 11 QUESTION
:
Joue, 0N UTILISATEUR, 0N QUIZ: horodatage, score
UTILISATEUR: email, nom, prénom, mot de passe, role

Possède, 0N QUESTION, 11 REPONSE

QUESTION: code_question, libellé, anecdote, lien_wiki
Compose, 11 QUESTION, 0N QUIZ
QUIZ:titre, description
Crée, 0N UTILISATEUR, 11 QUIZ

REPONSE: code_réponse, libellé, est_correcte
Caractérise, 0N THÈME, 1N QUIZ
THÈME: nom
Sous-caractérise, 0N THÈME, 01 THÈME
