<script>
  import { Post } from "../post";
  
  
  export let post=new Post();
  </script>
  
  <!-- Карточка товара -->
  <div class="card">
  <!-- Верхняя часть -->
  <div class="card__top">
  <!-- Изображение-ссылка товара -->
  <div class="card__image">
  <img
  src={post.photo}
  alt=""
  />
  </div>
  </div>
  <!-- Нижняя часть -->
  <div class="card__bottom">
  
  <div class="card__title">
  {post.title}
  </div>
  <!-- Цены на товар (с учетом скидки и без)-->
 
  <!-- Ссылка-название товара -->
  

  
  <!-- Кнопка добавить в корзину -->
  <div class="dropdown">
    <button class="dropbtn">Больше информации</button>
    <div class="dropdown-content">
      
      <li>{post.title}</li>
    </div>
  </div>
  
  </div>
  </div>
  
  
  
  
  <style>
    /* Кнопка выпадающего списка */
.dropbtn {
  display: block;
  width: 100%;
  font-weight: 400;
  font-size: 17px;
  color: rgb(78, 39, 1);
  padding: 10px;
  text-align: center;
  border: 1px solid rgb(78, 39, 1);
  border-radius: 4px;
  cursor: pointer; /* Меняем курсор при наведении */
  transition: 0.2s;
  margin-top: auto; /* Прижимаем кнопку к низу карточки */
}

/* Контейнер <div> - необходим для размещения выпадающего содержимого */
.dropdown {
  width: 100%;
  position: relative;
  display: inline-block;
}

/* Выпадающее содержимое (скрыто по умолчанию) */
.dropdown-content {
  width: 100%;
  display: none;
  position: absolute;
  background-color: #f1f1f1;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 1;
}

/* Ссылки внутри выпадающего списка */
.dropdown-content li {
  width: 100%;
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
}

/* Изменение цвета выпадающих ссылок при наведении курсора */
.dropdown-content li:hover {background-color: #ddd;}

/* Показать выпадающее меню при наведении курсора */
.dropdown:hover .dropdown-content {display: block;}

  .card {
  width: 100%;
  min-height: 350px;
  box-shadow: 1px 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column; /* Размещаем элементы в колонку */
  border-radius: 4px;
  transition: 0.2s;
  position: relative;
  }
  
  /* При наведении на карточку - меняем цвет тени */
  .card:hover {
  box-shadow: 4px 8px 16px rgba(255, 102, 51, 0.2);
  }
  
  .card__top {
  flex: 0 0 220px; /* Задаем высоту 220px, запрещаем расширение и сужение по высоте */
  position: relative;
  overflow: hidden; /* Скрываем, что выходит за пределы */
  }
  
  /* Контейнер для картинки */
  .card__image {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  }
  
  .card__image > img {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Встраиваем картинку в контейнер card__image */
  transition: 0.2s;
  }
  
  /* При наведении - увеличиваем картинку */
  .card__image:hover > img {
  transform: scale(1.1);
  }
  
  
  .card__bottom {
  display: flex;
  flex-direction: column;
  flex: 1 0 auto; /* Занимаем всю оставшуюся высоту карточки */
  padding: 10px;
  }
  
  .card__prices {
  display: flex;
  margin-bottom: 10px;
  }
  
  .card__price::after {
  content: "₽";
  margin-left: 4px;
  position: relative;
  }
  
  .card__price--discount {
  font-weight: 700;
  font-size: 19px;
  color: #414141;
  display: flex;
  flex-wrap: wrap-reverse;
  }
  
  .card__price--discount::before {
  content: "Цена:";
  font-weight: 400;
  font-size: 13px;
  color: #bfbfbf;
  font-size: 1em;
  }
  
  
  
  .card__title {
  display: block;
  margin-bottom: 10px;
  font-weight: 400;
  font-size: 17px;
  line-height: 150%;
  color: #414141;
  }
  
  
  </style>