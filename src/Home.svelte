<script>
  import { initializeApp } from "firebase/app";
  import { getDatabase, onValue, ref } from "firebase/database";
  import { onMount } from "svelte";
  import Post from "./components/Post.svelte";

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

  let posts = [];

  onMount(() => {
    onValue(ref(database, '/sell'), (snapshot) => {
      if (snapshot.exists()) {
        posts = Object.values(snapshot.val());
      } else {
        console.log("No data found at /sell");
        posts = [];
      }
    });
  });
</script>


<div class="page-wrapper">
  <!-- Блок преимуществ сервиса -->
  <section class="benefits-section">
    <h2 class="section-title">Почему выбирают нас</h2>
    
    <div class="benefits-grid">
      <!-- Преимущество 1 -->
      <div class="benefit-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z" fill="#007bff"/>
            <path d="M20 8H4V20H20V8Z" stroke="#007bff" stroke-width="2"/>
          </svg>
        </div>
        <h3>Простота</h3>
        <p>Интуитивный интерфейс — начните пользоваться сразу.</p>
      </div>

      <!-- Преимущество 2 -->
      <div class="benefit-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L22 7L12 12L2 7Z" fill="#28a745"/>
            <path d="M12 12L22 17L12 22L2 17Z" stroke="#28a745" stroke-width="2"/>
          </svg>
        </div>
        <h3>Скорость</h3>
        <p>Мгновенный отклик и быстрая загрузка.</p>
      </div>

      <!-- Преимущество 3 -->
      <div class="benefit-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#ffc107" stroke-width="2"/>
            <path d="M12 6V12L16 14" stroke="#ffc107" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3>Надёжность</h3>
        <p>Ваши данные под защитой 24/7.</p>
      </div>

      <!-- Преимущество 4 -->
      <div class="benefit-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 9L12 16L21 9Z" fill="#dc3545"/>
            <path d="M12 16V22" stroke="#dc3545" stroke-width="2"/>
          </svg>
        </div>
        <h3>Поддержка</h3>
        <p>Помощь в любое время — мы всегда рядом.</p>
      </div>
    </div>
  </section>

  <!-- Заголовок новостей -->
  <h1 class="tetr">Свежие новости</h1>

  <!-- Контейнер для карточек новостей -->
  <div class="news-container">
    {#if posts.length > 0}
      <div class="row row-cols-1 row-cols-md-3 g-4">
        {#each posts as post}
          <div class="col">
            <Post {post} class="post-card"/>
          </div>
        {/each}
      </div>
    {:else}
      <div class="no-posts-message text-center">
        <p>Пока нет новостей. Возвращайтесь позже!</p>
      </div>
    {/if}
  </div>
</div>

<style>
  /* Общие стили */
  body {
    background-color: #f8f9fa;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
    padding: 0;
  }

  .page-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  /* Блок преимуществ */
  .benefits-section {
    text-align: center;
    margin-bottom: 50px;
  }

  .section-title {
    color: #2c3e50;
    margin-bottom: 40px;
    font-size: 1.8rem;
    font-weight: 700;
  }

  /* Сетка преимуществ */
  .benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
  }

  /* Карточки преимуществ */
  .benefit-card {
    padding: 30px 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
  }

  .benefit-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  }

  .icon-wrapper {
    width: 60px;
    height: 60px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .benefit-card h3 {
    color: #2c3e50;
    margin: 15px 0 10px;
    font-size: 1.2rem;
  }
    .benefit-card p {
    color: #6c757d;
    margin: 0;
    line-height: 1.5;
    font-size: 0.95rem;
  }

  /* Стили для новостей */
  .tetr {
    text-align: center;
    color: #2c3e50;
    margin: 50px 0 30px;
    font-size: 2.2rem;
    font-weight: 700;
    position: relative;
  }

  .tetr::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #007bff, #667eea);
    margin: 10px auto;
    border-radius: 2px;
  }

  .news-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .post-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    border: 1px solid #e9ecef;
  }

  .post-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
    border-color: #007bff;
  }

  .no-posts-message {
    padding: 40px 20px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  }

  .no-posts-message p {
    font-size: 1.1rem;
    color: #6c757d;
    margin: 0;
  }

  /* Адаптивность */
  @media (max-width: 768px) {
    .page-wrapper {
      padding: 15px;
    }

    .benefits-section {
      margin-bottom: 30px;
    }

    .benefits-grid {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .benefit-card {
      padding: 25px 15px;
    }

    .tetr {
      font-size: 1.8rem;
      margin: 30px 0 20px;
    }

    .news-container {
      padding: 0 10px;
    }
  }
</style>
