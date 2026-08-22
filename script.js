var allMeals = [];

function connect() { 
    var search = document.getElementById("searchTerm").value;
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`;


    document.getElementById("displayArea").innerHTML = "" ;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}


function display(data) {

    allMeals = data.meals ;
    var oldContent = document.getElementById("displayArea") ;

    if (data.meals == null) {
        oldContent.innerHTML = "No meals data found" ;
        return ;
    }

    var limit = 5;

    if (data.meals.length < 5) {
        limit = data.meals.length ;
    }

    for (var i = 0 ; i < limit; i++) {
        var newDiv = document.createElement("div");

        newDiv.innerHTML = `<img src = "${data.meals[i].strMealThumb}" width = "200">
                            <h2>${data.meals[i].strMeal} </h2>
                            <p>Meal ID : ${data.meals[i].idMeal} </p>
                            <p> Meal Title : ${data.meals[i].strMeal} </p>
                            <p> Cooking Instruction : ${data.meals[i].strInstructions} </p>`;

                            oldContent.appendChild(newDiv) ;

    }

    if (data.meals.length > 5) {
        document.getElementById("showAll").style.display = "block" ;
    }

}

function showAll() {
    var oldContent = document.getElementById("displayArea") ;
    oldContent.innerHTML = "" ;

    for (var i = 0; i < allMeals.length; i++) {
        var newDiv = document.createElement("div");

        newDiv.innerHTML = `<img src = "${allMeals[i].strMealThumb}" width = "200">
                            <h2>${allMeals[i].strMeal} </h2>
                            <p> Meal ID : ${allMeals[i].idMeal} </p>
                            <p> Meal Title : ${allMeals[i].strMeal} </p>
                            <p> Cooking Instruction : ${allMeals[i].strInstructions} </p>`;

                            oldContent.appendChild(newDiv) ;
    }

    document.getElementById("showAll").style.display = "none" ;
}


