import { useState, useEffect } from 'react';
import CardRecipe from './CardRecipe';

function RecipesList() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                setLoading(true);
                const response = await fetch('/recipes.json');
                
                if (!response.ok) {
                    throw new Error('Erreur lors du chargement des recettes');
                }
                
                const data = await response.json();
                setRecipes(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, []);

    const filteredRecipes = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleRecipeClick = (title) => {
        console.log(`Vous avez cliqué sur : ${title}`);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <h2>⏳ Chargement des recettes...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>❌ Erreur : {error}</h2>
            </div>
        );
    }

    return (
        <div className="recipes-container">
            <h1>🍽️ Nos Délicieuses Recettes</h1>

            <input 
                type="text"
                className="search-input"
                placeholder="🔍 Rechercher une recette ou un ingrédient..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <section>
                {filteredRecipes.map((recipe) => (
                    <CardRecipe 
                        key={recipe.id}
                        title={recipe.title}
                        description={recipe.description}
                        ingredients={recipe.ingredients}
                        imageUrl={recipe.imageUrl}
                        difficulty={recipe.difficulty}
                        category={recipe.category}
                        cliquer={handleRecipeClick}
                    />
                ))}
            </section>

            {filteredRecipes.length === 0 && (
                <p className="no-results">
                    Aucune recette trouvée pour "{searchTerm}"
                </p>
            )}
        </div>
    );
}

export default RecipesList;