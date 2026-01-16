<script>
  import Router from "svelte-spa-router";
  import Buy from "./Buy.svelte";
  import Chat from "./Chat.svelte";
  import Entrance from "./Entrance.svelte";
  import Home from "./Home.svelte";
  import NotFound from "./NotFound.svelte";
  import Registration from "./Registration.svelte";
  import Sell from "./Sell.svelte";
  import Admin from "./admin.svelte";
  import { initializeApp } from "firebase/app";
  import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
  import { onMount } from "svelte";

  const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    databaseURL: "https://my-svelte-project-8afb2-default-rtdb.firebaseio.com",
    projectId: "my-svelte-project-8afb2",
    storageBucket: "my-svelte-project-8afb2.appspot.com",
    messagingSenderId: "616208052265",
    appId: "1:616208052265:web:e4967e10475be11310ac38"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  let user = null;

  onAuthStateChanged(auth, (currentUser) => {
    user = currentUser;
  });

  function logout() {
    signOut(auth).then(() => {
      user = null;
    }).catch((error) => {
      console.error("Ошибка выхода", error);
    });
  }

  let routes = {
    "/": Home,
    "/Buy": Buy,
    "/Sell": Sell,
    "/Chat": Chat,
    "/Registration": Registration,
    "/Entrance": Entrance,
    "/Admin": Admin,
    "*": NotFound
  };

  let dropdownOpen = false;

  function toggleDropdown() {
    dropdownOpen = !dropdownOpen;
  }

  function handleClickOutside(event) {
    if (!event.target.closest('.profile-dropdown')) {
      dropdownOpen = false;
    }
  }

  onMount(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  });
</script>

<head>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.0/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-KyZXEAg3QhqLMpG8r+8fhAXLRk2vvoC2f3B09zVXn8CA5QIVfZOJ3BCsw2P0p/We" crossorigin="anonymous">
</head>

<body>
  <nav>
    <ul class="topnav">
      <li class="eb">
        <a href="#/">
          <img src="icon.png" alt="Icon" style="width: 20px; height: 20px;"> SMFinance
        </a>
      </li>
      <li class="cb"><a href="#/Buy">Отчеты</a></li>
      <li class="cb"><a href="#/Sell">Диаграммы</a></li>
      <li class="cb"><a href="#/Chat">Тарифы</a></li>
      <div class="right-nav">
        {#if user}
          <li class="profile-dropdown">
            <button on:click={toggleDropdown} class="profile-btn">Профиль</button>
            {#if dropdownOpen}
              <div class="dropdown-content">
                <a>{user.email}</a>
                
                <a on:click={logout}>Выйти</a>
              </div>
            {/if}
          </li>
        {:else}
          <li class="eb"><a href="#/registration">Регистрация</a></li>
        {/if}
      </div>
    </ul>
  </nav>

  <main>
    <Router {routes} />
  </main>

  <footer>
    <div class="footer-content">
      <p>&copy; 2024 SMFinance. Все права защищены.</p>
      <ul>
        <li><a href="#">Про нас</a></li>
        <li><a href="#">Связаться с нами</a></li>
        <li><a href="#">Политика конфиденциальности</a></li>
        <li><a href="#">Условия обслуживания</a></li>
      </ul>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.0/dist/js/bootstrap.bundle.min.js" integrity="sha384-U1DAWAznBHeqEIlVSCgzq+c9gqGAJn5c/t99JyeKa9xxaYpSvHU5awsuZVVFIhvj" crossorigin="anonymous"></script>
</body>

<style>
  body {
    margin: auto;
  }
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
    background-color: #008c99;
    margin: auto;
  }
  li {
    float: left;
    margin: auto;
  }
  li a, .profile-btn {
    display: block;
    color: white;
    text-align: center;
    padding: 14px 16px;
    text-decoration: none;
    font-size: 1.5em;
    margin: auto;
  }
  .profile-btn {
    background-color: transparent;
    border: none;
    cursor: pointer;
    font-size: 1.5em;
  }
  li a:hover, .profile-btn:hover {
    background-color: rgb(156, 151, 59);
  }
  * {
    box-sizing: border-box;
  }
  .cb {
    margin-top: 0.5em;
  }
  .cb a {
    margin: 0;
    height: 100%;
    text-decoration: underline;
    font-size: 1em;
  }
  .cb a:hover {
    color: rgb(138, 138, 238);
  }
  .eb:first-child { padding-right: 30px; }
  .right-nav {
    float: right;
  }
  .dropdown-content {
    display: block;
    position: absolute;
    right: 0;
    background-color: #008c99;
    min-width: 160px;
    box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
    z-index: 1;
  }
  .dropdown-content a {
    color: white;
    padding: 12px 16px;
    text-decoration: none;
    display: block;
  }
  .dropdown-content a:hover {
    background-color: rgb(156, 151, 59);
  }
</style>
