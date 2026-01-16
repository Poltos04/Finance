<script>
    import { onMount } from "svelte";
    import { initializeApp } from "firebase/app";
    import { getDatabase, ref, onValue, set } from "firebase/database";
    import { getAuth, onAuthStateChanged } from "firebase/auth";
  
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
  
    let isAuthenticated = false;
  
    // Отслеживаем изменение состояния авторизации
    onAuthStateChanged(auth, (user) => {
        if (user) {
            isAuthenticated = true;
        } else {
            isAuthenticated = false;
        }
    });
  
    let tableData1 = [];
  
    // Функция для проверки авторизации
    function ensureAuthenticated() {
        if (!isAuthenticated) {
            alert("Пожалуйста, авторизуйтесь для выполнения этого действия.");
            return false;
        }
        return true;
    }
  
    // Функция для сохранения данных в Firebase
    function saveDataToFirebase() {
        if (!ensureAuthenticated()) return;
  
        set(ref(database, 'tableData'), tableData1)
            .then(() => {
                alert("Таблица успешно обновлена!");
                console.log(tableData1); // Use console.log to check the data
            })
            .catch((error) => {
                alert("Error saving data: " + error.message);
            });
    }
  
    // Функция для редактирования ячейки
    function editCell(rowIndex, cellIndex) {
        tableData1[rowIndex][cellIndex] = prompt("Введите новое значение:", tableData1[rowIndex][cellIndex]);
    }
  
    // Функции для суммирования значений
    function sumValues() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 0; i <= 2; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Расчет статистических данных по доходам предприятия за год: " + result);
    }
  
    function sumValues1() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 3; i <= 6; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Расчет статистических данных по расходам предприятия за год: " + result);
    }
  
    function sumValues2() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 7; i < 8; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Среднее количество проданных единиц: " + result);
    }
  
    function sumValues3() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 8; i < 9; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Средняя выручка от продаж за год: " + result);
    }
  
    function sumValues4() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 9; i < 10; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Средняя себестоимость продаж: " + result);
    }
  
    function sumValues5() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 10; i < 11; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Средняя чистая прибыль за год: " + result);
    }
  
    function sumValues6() {
        if (!ensureAuthenticated()) return;
  
        let sum = 0;
        for (let i = 0; i <= 2; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result = sum / 4;
        alert("Расчет статистических данных по доходам предприятия за год: " + result);
  
        let sum1 = 0;
        for (let i = 3; i <= 6; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum1 += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result1 = sum1 / 4;
        alert("Расчет статистических данных по расходам предприятия за год: " + result1);
  
        let sum2 = 0;
        for (let i = 7; i < 8; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum2 += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result2 = sum2 / 4;
        alert("Среднее количество проданных единиц: " + result2);
  
        let sum3 = 0;
        for (let i = 8; i < 9; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum3 += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result3 = sum3 / 4;
        alert("Средняя выручка от продаж за год: " + result3);
  
        let sum4 = 0;
        for (let i = 9; i < 10; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum4 += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result4 = sum4 / 4;
        alert("Средняя себестоимость продаж: " + result4);
  
        let sum5 = 0;
        for (let i = 10; i < 11; i++) {
            for (let j = 2; j < tableData1[i].length; j++) {
                sum5 += parseFloat(tableData1[i][j]) || 0;
            }
        }
        let result5 = sum5 / 4;
        alert("Средняя чистая прибыль за год: " + result5);
    }
  
    // Функция получения данных из Firebase
    onMount(() => {
        onValue(ref(database, 'tableData'), (snapshot) => {
            tableData1 = snapshot.val() || [];
        });
    });
  </script>
  
  <table>
    <thead>
        <!-- Заголовки таблицы -->
        <tr>
            <th>Показатель</th>
            <th>Код показателя</th>
            <th>31.12.2020</th>
            <th>31.12.2021</th>
            <th>31.12.2022</th>
            <th>31.12.2023</th>
        </tr>
    </thead>
    <tbody>
        {#each tableData1 as row, rowIndex}
            <tr>
                {#each row as cell, cellIndex}
                <td on:click={() => (cellIndex > 0 ? editCell(rowIndex, cellIndex) : null)}>{cell}</td>
                {/each}
            </tr>
        {/each}
    </tbody>
  </table>
  
  <div class="buttons-container">
  <button class="stats-btn btn-save" on:click={saveDataToFirebase}>
    Сохранить таблицу в Firebase
  </button>
  
  <button class="stats-btn btn-stats" on:click={sumValues}>
    Доходы за год
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues1}>
    Расходы за год
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues2}>
    Среднее количество проданных единиц
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues3}>
    Средняя выручка от продаж за год
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues4}>
    Средняя себестоимость продаж
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues5}>
    Средняя чистая прибыль за год
  </button>
  <button class="stats-btn btn-stats" on:click={sumValues6}>
    Все статистические данные
  </button>
</div>

  

<style>
/* Контейнер для кнопок */
.buttons-container {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
  justify-content: center;
}

/* Базовый стиль кнопок */
.stats-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: none;
  white-space: nowrap;
}

/* Кнопка сохранения — акцентная */
.btn-save {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  box-shadow: 0 4px 8px rgba(40, 167, 69, 0.2);
}

.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(40, 167, 69, 0.3);
  background: linear-gradient(135deg, #20c997 0%, #1e7e34 100%);
}

/* Кнопки статистики — нейтральные */
.btn-stats {
  background-color: #f8f9fa;
  color: #495057;
  border: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.btn-stats:hover {
  background-color: #e9ecef;
  border-color: #adb5bd;
  transform: translateY(-1px);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
}

/* Активная кнопка (опционально) */
.btn-active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

  /* Table Styles */
  table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
  }

  th, td {
      border: 1px solid #dee2e6;
      padding: 8px;
      text-align: center;
  }

  th {
      background-color: #343a40;
      color: #ffffff;
  }

  /* Select Styles */
  #company-selector {
      padding: 8px;
      font-size: 16px;
      width: 200px; /* Add a fixed width to prevent jumping */
  }

  #save-button {
      position: relative;
  }

  /* Input base styles */
  input {
      display: block;
      width: 30px;
      height: 8px;
      padding: 0.75rem 1.5rem;
      color: #333;
      background-color: #f5f5f5;
      border: 1px solid #ccc;
      border-radius: 0.25rem;
      transition: all 0.15s ease;
  }

  /* Input hover styles */
  input:hover {
      border-color: #333;
  }

  /* Input focus styles */
  input:focus {
      outline: none;
      box-shadow: 0 0 2px 1px rgba(51, 51, 51, 0.3);
  }

  /* Input disabled styles */
  input:disabled {
      opacity: 0.7;
      cursor: not-allowed;
  }

  .skip {
      position: relative;
      top: 100px;
  }
</style>
