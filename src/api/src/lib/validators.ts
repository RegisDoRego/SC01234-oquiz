export function isValidPassword(password: string) {
    
    // Vérifier que le mot de passe soit compris entre 8 et 16 caractères
    if(password.length < 8 || password.length > 16) {
        return false;
    }

    // Vérifier que le mot de passe ait au moins une majuscule
    // Vérifier que le mot de passe ait au moins une minuscule
    // Vérifier que le mot de passe ait au moins un chiffre
    // Vérifier que le mot de passe ait au moins un caractère spéciale

    return true;
}