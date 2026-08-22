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

    var limit = 5;

    if (data.meals.length < 5) {
        limit = data.meals.length ;
    }

    for (var i = 0 ; i < data.meals.length; i++) {
        var newDiv = document.createElement("div");

        newDiv.innerHTML = `<img scr = "${data.meals[i].strMealThumb}" width = "200">
                            <h2>${data.meals[i].strMeal} </h2>
                            <p>Meal ID : ${data.meals[i].idMeal} </p>


        
        
        
        
        
        `




    }

}


