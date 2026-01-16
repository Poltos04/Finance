
<style>
    body {
        background-color: #008c99;
    }
* {
    box-sizing: border-box;
}

.container {
    padding: 16px;
    background-color: white;
}
form {
    background-color: #008c99;
}

input[type=email], input[type=password], input[type=username] {
    width: 100%;
    padding: 15px;
    margin: 5px 0 22px 0;
    display: inline-block;
    border: none;
    background: #f1f1f1;
}

input[type=email]:focus, input[type=password]:focus, input[type=username]:focus {
    background-color: #ddd;
    outline: none;
}

hr {
    background-color: #008c99;
    margin-bottom: 25px;
}

.signUp {
    background-color: #008c99;
    color: #f1f1f1;
    padding: 16px 20px;
    margin: 8px 0;
    border: none;
    cursor: pointer;
    width: 100%;
    opacity: 0.9;
    text-align: center;
}



a {
    color: rgb(78, 39, 1);
}

.signin {
    background-color: #f1f1f1;
    text-align: center;
}
</style>
<script>

        import { initializeApp } from "firebase/app";
        import { getDatabase, push, ref, set } from "firebase/database";
        import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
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
        
        
        
        function Regist() {
            
            var email = document.getElementById('email').value;
            var username = document.getElementById('username').value;
            var password = document.getElementById('password').value;
            
            createUserWithEmailAndPassword(auth, email, password)
    
            .then((userCredential) => {
                // Signed in
                const user = userCredential.user;
                alert('user create');
                set(ref(database, 'users/' + user.uid),{
                    username: username,
                    email: email,
                    password: password
                })
                
                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorMessage);
                // ..
            });
            
        }
        
</script>
<body>
    <form >
        <div class="container">
          <h1>Регистрация</h1>
          <p>Пожалуйста, заполните эту форму, чтобы создать учетную запись.</p>
          <hr>
          <label for="email"><b>Email *</b></label>
          <input class="form-control" type="email" id = "email" placeholder="Введите Email" name="email" required>

          <label for="username"><b>Логин *</b></label>
          <input class="form-control" type="username" id = "username" placeholder="Введите логин" name="username" required>

      
          <label for="password"><b>Пароль *</b></label>
          <input class="form-control" type="password" id = "password" placeholder="Введите пароль" name="password" required>


      


          <h6>Поля помеченные звездочкой обязательны для заполнения</h6>
          <hr>
          <p>Создавая учетную запись, вы соглашаетесь с нашими Пользовательским соглашением и политикой конфиденциальности.</p>
      
          <input on:click={Regist} class = "signUp" value="Зарегистрироваться">
          
        </div>
        
        <div class="container signin">
          <p>У вас уже есть учетная запись? <a href="#/Entrance">Войти</a>.</p>
        </div>
</form>
</body>

      





