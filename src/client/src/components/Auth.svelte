<script lang="ts">
  import { parseLoginData, type LoginData } from "../lib/login-data";
  import { api } from "../services/api";

  async function handleLogin(event: SubmitEvent) {
    // TODO remove it
    // indiquer au navigateur de bloquer son comportement par défaut
    event.preventDefault(); // empèche de recharger la page (pas de refresh)

    // récupérer les données saisies dans le formulaire
    const loginForm = event.target as HTMLFormElement;
    const loginFormData = new FormData(loginForm); // stoque les données du formulaire dans un tableau

    try {
      const loginData: LoginData = parseLoginData(loginFormData);
      
      // envoyer une requete vers l'API sur /auth/login
      const logged = await api.login(loginData);
  
      // traiter le résultat de la requete
      if(!logged) {
        alert('Utilisateur pas connecté, recherchez la page');
        throw new Error('Pas connecté');
      }
  
      alert('Utilisateur connecté, vous pouvez recharger la page');
    } catch(e: unknown) {
      // attrape l'erreur de parseLoginData
      console.log(String(e));
    }
  }
</script>

<section>
  <h2>Se connecter</h2>
  <form onsubmit={handleLogin}>
    <label for="email">
      <span>Email :</span>
      <input
        type="email"
        placeholder="alice@oclock.io"
        autocomplete="email"
        name="email"
      />
    </label>

    <label for="password">
      <span>Mot de passe :</span>
      <input
        type="password"
        placeholder="*****"
        autocomplete="current-password"
        name="password"
      />
    </label>

    <button>Se connecter</button>
  </form>
</section>

<style scoped>
  label {
    margin-bottom: 1rem;
    display: block;

    span {
      display: inline-block;
      width: 120px;
    }
  }
</style>
