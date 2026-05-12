function showStats(){

    const stats = document.getElementById("stats");

    if(stats.style.display === "block"){
        stats.style.display = "none";
    }
    else{
        stats.style.display = "block";
    }
}


const searchInput = document.getElementById("searchInput");
const table = document.getElementById("countriesTable");
const rows = table.getElementsByTagName("tr");

searchInput.addEventListener("keyup", function(){

    const filter = searchInput.value.toLowerCase();

    for(let i = 1; i < rows.length; i++){

        const country = rows[i].getElementsByTagName("td")[1];

        if(country){

            const text = country.textContent || country.innerText;

            if(text.toLowerCase().indexOf(filter) > -1){
                rows[i].style.display = "";
            }
            else{
                rows[i].style.display = "none";
            }
        }
    }
});