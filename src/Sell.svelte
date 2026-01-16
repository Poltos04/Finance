<script>
    import { onMount } from 'svelte';
    import Chart from 'chart.js/auto';
  
    let profitChart;
    let expensesChart;
  
    onMount(() => {
      const profitCtx = document.getElementById('profitChart').getContext('2d');
      const expensesCtx = document.getElementById('expensesChart').getContext('2d');
  
      // Средние суммы доходов и расходов (примерные значения)
      const averageIncome = [5000, 6000, 5500, 6500, 7000, 7500, 8000];
      const averageExpenses = [2000, 2500, 2200, 2300, 2400, 2700, 2800];
  
      const data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      };
  
      const options = {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      };
  
      profitChart = new Chart(profitCtx, {
        type: 'bar',
        data: {
          ...data,
          datasets: [{
            label: 'Доходы',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
            data: averageIncome
          }]
        },
        options: options
      });
  
      expensesChart = new Chart(expensesCtx, {
        type: 'bar',
        data: {
          ...data,
          datasets: [{
            label: 'Расходы',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
            data: averageExpenses
          }]
        },
        options: options
      });
    });
  </script>
  
  <div class="container mt-4">
    <h2 class="text-center">Диаграмма доходов</h2>
    <div class="row justify-content-center">
      <div class="col-md-6">
        <canvas id="profitChart"></canvas>
      </div>
    </div>
  </div>
  
  <div class="container mt-4">
    <h2 class="text-center">Диаграмма расходов</h2>
    <div class="row justify-content-center">
      <div class="col-md-6">
        <canvas id="expensesChart"></canvas>
      </div>
    </div>
  </div>
  
  <style>
    @import url('https://maxcdn.bootstrapcdn.com/bootstrap/5.3.0/css/bootstrap.min.css');
  </style>
  