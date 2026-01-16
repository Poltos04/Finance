<script>
export let inputValue = "";
</script>

<style>

#searchInput {
  box-sizing: border-box;
  font-size: 1.2rem;
  padding: 14px 20px 12px 45px;
  border: none;
  border-bottom: 1px solid #ddd;
}
#searchInput:focus {outline: 3px solid #ddd;}
	
#search-icon {
	position: absolute;
	left: 10px;
	top: 10px;
	font-size: 1.2rem;
}	
</style>

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
<input type="text" placeholder="Search..." autocomplete="off" id="searchInput" bind:value={inputValue} on:input>
<span id="search-icon"><i class="fa fa-search"></i></span>