<h1>Привет админчик</h1>


    
<script>
    import { initializeApp } from "firebase/app";
         import { getDatabase, push, ref } from "firebase/database";
   import { Posthome } from "./post";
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
 
         
         
     
     let posthome = new Posthome();
     
 </script>
         
 <style>
     body {
         background-color: rgb(186,130,55);
         font-family: Arial, Helvetica, sans-serif;
     }
     .signUp {
     background-color: rgb(78, 39, 1);
     color: white;
     padding: 16px 20px;
     margin: 8px 0;
     border: none;
     cursor: pointer;
     width: 100%;
     opacity: 0.9;
     text-align: center;
 }
     
     * {
         box-sizing: border-box;
     }
     
     .container {
         padding: 16px;
         background-color: white;
     }
     
     input[type=text] {
         width: 100%;
         padding: 15px;
         margin: 5px 0 22px 0;
         display: inline-block;
         border: none;
         background: #f1f1f1;
     }
     
     input[type=text]:focus{
         background-color: #ddd;
         outline: none;
     }
     
     hr {
         border: 1px solid #f1f1f1;
         margin-bottom: 25px;
     }
     
     
     
 
     </style>
 <body>
  
     <form >
       <div class="container">
         <h1>Объявление для продажи машины</h1>
         <p>Пожалуйста, заполните эту форму, чтобы создать анкету продажи машины.</p>
         <hr>
 
         <label for="text"><b>Название объявления</b></label>
         <input  type="text" bind:value={posthome.title} placeholder="Название">

 
         <label for="avatar">Загрузить картинку:</label>
         <input type="text" bind:value={posthome.photo} placeholder="Введите Url обложки" name="avatar" required>
         {#if posthome.photo}
         <img class="w-25 mb-3" src="{posthome.photo}" alt=""/>
         {/if}
 
         
 
         <input type="date" class="form-control mb-2" bind:value={posthome.created}>
 
 
         
         <textarea bind:value={posthome.content} class="form-control mb-2" style="min-height: 13em;" placeholder="Введите информацию о посте"/>
 
         
         
     
 <button  class = "signUp" on:click={() => {
     push(ref(database, '/posthome'), posthome);
     posthome = new Posthome();
     window.location.href = '/';
 }}>Сохранить</button>
       </div>
     </form>
     
     </body>