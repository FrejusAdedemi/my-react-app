import { useState } from 'react'
import './App.css'
import Greeting from './components/Greeting.jsx';
import RecipesList from './components/01-starter/RecipesList.jsx';
import Counter from './components/Counter.jsx';
import ScoreBoard from './components/ScoreBoard.jsx';
import SignupForm from './components/SignupForm.jsx';
import { Link } from 'react-router-dom';

function App() {
  return (
    <>
      {/* <Greeting name="John Doe" title="Monsieur" /> */}
      {/* <Counter /><br /> */}
      {/* <ScoreBoard player='john' /> */}
      {/* <ScoreBoard player='jane' /> */}
      <nav>
        <Link to="/">Accueil</Link> | {" "}
        <Link to={"/recipes"}>Recettes</Link> | {" "}
        <Link to="/newRecipe">Ajouter une nouvelle recette</Link>
      </nav>
      <RecipesList />
      {/* <SignupForm /> */}
    </>
  )
}

export default App
