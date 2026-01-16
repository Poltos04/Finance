<style>
  .odys {
    background-color: #008c99;
    margin: auto;
  }
    * {
        box-sizing: border-box;
    }
    
    .container {
        padding: 16px;
        background-color: white;
    }
    
    input[type=email], input[type=password]{
        width: 100%;
        padding: 15px;
        margin: 5px 0 22px 0;
        display: inline-block;
        border: none;
        background: #f1f1f1;
    }
    
    input[type=email]:focus, input[type=password]:focus{
        background-color: #f1f1f1;
        outline: none;
    }
    
    hr {
      background-color: #008c99;
        margin-bottom: 25px;
    }
    
    .signUp {
      background-color: #008c99;
        color: white;
        padding: 16px 20px;
        margin: 8px 0;
        border: none;
        cursor: pointer;
        width: 100%;
        opacity: 0.9;
        text-align: center;
    }
    

    </style>

<script>
    import { initializeApp } from "firebase/app";
    import { getDatabase, ref, update } from "firebase/database";
    import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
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
    const database = getDatabase(app);
    const auth = getAuth();

    

    
    function login() {
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;
        signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    const dt = new Date();
    update(ref(database, 'users/' + user.uid),{
        last_login: dt,
    })
    window.location.href = '/';
    
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
  });
  
    }

    
    


</script>
<form >
  <div class="odys">
    <div class="container">
        <h1>Вход</h1>
        <p>Пожалуйста, заполните эту форму, чтобы войти в учетную запись.</p>
        <hr>
    
        <label for="email"><b>Email</b></label>
        <input class="form-control" type="email" id = "email" placeholder="Введите Email" name="email" required>
        
    
        <label for="password"><b>Пароль</b></label>
        <input class="form-control" type="password" id = "password" placeholder="Введите пароль" name="password" required>
        <hr>
    
        <input on:click={login} class = "signUp" value="Войти">
        
      </div>
    </div>
        
</form>