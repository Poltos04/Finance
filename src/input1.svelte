<script>
    export let inputValue = "";
</script>
    
<style>
    
#searchInput1 {
    box-sizing: border-box;
    font-size: 1.2rem;
    padding: 14px 20px 12px 45px;
    border: none;
    border-bottom: 1px solid #ddd;
  }
  #searchInput1:focus {outline: 3px solid #ddd;}
       
  #search-icon1 {
      position: relative;
      left: 10px;
       top: 10px;
       font-size: 1.2rem;
   }	
   </style>
   
   <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
   <input type="text" placeholder="Введите марку" autocomplete="off" id="searchInput1" bind:value={inputValue} on:input>
   <span id="search-icon1"><i class="fa fa-search"></i></span>