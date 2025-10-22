function CardRecipe({ title, description, ingredients, imageUrl, difficulty, category, cliquer }) {
  
  const getDifficultyStars = (level) => {
    return '⭐'.repeat(level);
  };

  return (
    <article onClick={() => cliquer(title)}>
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title} 
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '15px'
          }}
        />
      )}
      
      <h3>{title}</h3>
      
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '15px',
        flexWrap: 'wrap'
      }}>
        <span className="badge-category">
          🏷️ {category}
        </span>
        <span className="badge-difficulty">
          {getDifficultyStars(difficulty)}
        </span>
      </div>
      
      <p>{description}</p>
      
      <div>
        <strong style={{ color: '#667eea' }}>Ingrédients :</strong>
        <ul>
          {ingredients
            .filter(ing => ing !== "")
            .slice(0, 4)
            .map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))
          }
          {ingredients.filter(ing => ing !== "").length > 4 && (
            <li style={{ fontStyle: 'italic', color: '#999' }}>
              ...et {ingredients.filter(ing => ing !== "").length - 4} autres
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}

export default CardRecipe;