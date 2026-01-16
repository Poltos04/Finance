<script>
	export let menuOpen;
</script>

<style>	
.dropbtn {
  background-color: #333;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
  cursor: pointer;
}
	
.dropbtn:hover, .dropbtn:focus {
  background-color: dodgerblue;
}

</style>

  <button on:click class="dropbtn">{!menuOpen ? "Открыть поиск" : "Закрыть поиск"}</button>
