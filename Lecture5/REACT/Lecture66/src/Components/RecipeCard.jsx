import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="block overflow-hidden rounded-lg border border-orange-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      {recipe.image ? (
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-40 w-full object-cover"
        />
      ) : (
        <div className="flex h-40 items-center justify-center bg-orange-100 text-5xl">
          🍽️
        </div>
      )}
      <div className="p-4">
        <p className="text-sm text-orange-700">
          {recipe.cuisine || 'Recipe'} · {recipe.difficulty || 'Easy'}
        </p>
        <h2 className="mt-1 font-serif text-xl font-bold text-slate-900">
          {recipe.name}
        </h2>
        <div className="mt-3 flex justify-between text-sm text-slate-600">
          <span>
            {(recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0)} min
          </span>
          <span>★ {recipe.rating || 'New'}</span>
        </div>
      </div>
    </Link>
  )
}

export default RecipeCard
