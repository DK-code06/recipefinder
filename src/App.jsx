import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");        
  const [recipes, setRecipes] = useState([
    { id: 1, title: "Spaghetti Bolognese" },
    { id: 2, title: "Chicken Curry" },
    { id: 3, title: "Vegetable Stir Fry" },
    { id: 4, title: "Beef Tacos" },
    { id: 5, title: "Grilled Salmon" },
    { id: 6, title: "Caesar Salad" },
  ]);
  const [filteredRecipes, setFilteredRecipes] = useState(recipes); 
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState("");       
  const [newRecipe, setNewRecipe] = useState({ title: "" });

  const handleSearch = () => {
    if (!query) return setFilteredRecipes(recipes);
    setLoading(true);     
    setError("");        
    const result = recipes.filter((recipe) =>
      recipe.title.toLowerCase().includes(query.toLowerCase())
    );
    if (result.length > 0) {
      setFilteredRecipes(result);
    } else {
      setError("No recipes found.");
    }
    setLoading(false);
  };

  const handleAddRecipe = (e) => {
    e.preventDefault();
    if (!newRecipe.title) {
      setError("Please provide a title.");
      return;
    }
    const newId = recipes.length + 1;
    const addedRecipe = { ...newRecipe, id: newId };
    setRecipes([...recipes, addedRecipe]);
    setFilteredRecipes([...recipes, addedRecipe]);
    setNewRecipe({ title: "" });
  };

  return (
    <div className="App">
      <h1>Recipe Finder</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search recipes..."
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Loading..." : "Search"}
      </button>
      {error && <div className="error">{error}</div>}
      <h2>Add a New Recipe</h2>
      <form onSubmit={handleAddRecipe}>
        <input
          type="text"
          value={newRecipe.title}
          onChange={(e) => setNewRecipe({ ...newRecipe, title: e.target.value })}
          placeholder="Recipe Title"
        />
        <button type="submit">Add Recipe</button>
      </form>
      <div className="recipe-list">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="recipe-item">
              <h2>{recipe.title}</h2>
            </div>
          ))
        ) : (
          <p>No recipes to display</p>
        )}
      </div>
    </div>
  );
}

export default App;
