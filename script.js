var allMeals = []

function connect() { 
    var search = document.getElementById("searchTerm").value;
    var url = `www.themealdb.com/api/json/v1/1/search.php?s=${search}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}


function display(data) {

    allMeals = data.meals ;
    var oldCOntent = document.getElementById("displayArea") ;

    
}


