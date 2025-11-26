document.addEventListener("DOMContentLoaded", () => {
  const recipeGrid = document.querySelector(".recipes-grid");
  const searchButton = document.getElementById("searchButton");
  const vegetarianToggle = document.getElementById("vegetarian-filter");

    vegetarianToggle.addEventListener("change", () => {
        if (vegetarianToggle.checked) {
            displayRecipes("Vegetarian");
        } else {
            displayRecipes();
        }
  });

  displayRecipes();
  searchButton.addEventListener("click", searchRecipe);

  function searchRecipe() {
    const recipeName = document.getElementById("search").value;

    console.log(recipeName);

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + recipeName)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTPS request failed. Status : ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        if (data.meals) {
          recipeGrid.innerHTML = data.meals
            .map((meal) => {
              return `
                    <div class="recipe-item">
                    <img
                    class="recipe-thumbnail"
                    src="${meal.strMealThumb}"
                    alt="recipe thumbnail"
                    />
                    <h3 class="recipe-title">${meal.strMeal}</h3>
                    </div>
                    `;
            })
            .join("");
        } else {
          console.log("No Data meals found !");
        }
      })
      .catch((error) => {
        console.error("Error : ", error);
      });
  }

  function displayRecipes(category = "all") {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status : ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        if (data.meals) {
          if (category === "Vegetarian") {
            recipeGrid.innerHTML = data.meals
              .filter((meal) => {
                if (meal.strCategory === "Vegetarian") {
                  return meal;
                }
              })
              .map((meal) => {
                return `
                  <div class="recipe-item">
                  <img
                  class="recipe-thumbnail"
                  src="${meal.strMealThumb}"
                  alt="recipe thumbnail"
                  />
                  <h3 class="recipe-title">${meal.strMeal}</h3>
                  </div>
                  `;
              })
              .join("");
          } else {
            recipeGrid.innerHTML = data.meals
              .map((meal) => {
                return `
                  <div class="recipe-item">
                  <img
                  class="recipe-thumbnail"
                  src="${meal.strMealThumb}"
                  alt="recipe thumbnail"
                  />
                  <h3 class="recipe-title">${meal.strMeal}</h3>
                  </div>
                  `;
              })
              .join("");
          }
        } else {
          console.log("No Data meals found !");
        }
      })
      .catch((error) => {
        console.error("fetch error : ", error);
      });
  }
});
