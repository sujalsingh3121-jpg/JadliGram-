import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function RecipeDetails() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    async function fetchRecipe() {
      setLoading(true)
      setRecipe(null)

      try {
        const { data } = await axios.get(`https://dummyjson.com/recipes/${id}`)
        if (!ignore) setRecipe(data)
      } catch {
        if (!ignore) setRecipe(null)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchRecipe()
    return () => {
      ignore = true
    }
  }, [id])

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center">
        Loading recipe...
      </main>
    )
  }

  if (!recipe) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-bold">Recipe not found</h1>
        <Link to="/" className="mt-4 inline-block text-orange-700 underline">
          Back to Home
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1 text-orange-700 hover:underline"
      >
        &larr; Back to Home
      </Link>

      <div className="mb-8 flex flex-col gap-8 md:flex-row">
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.name}
            className="h-80 w-full rounded-md border border-orange-200 object-cover md:w-1/2"
          />
        ) : (
          <div className="flex h-80 w-full items-center justify-center rounded-md border border-orange-200 bg-orange-100 text-7xl md:w-1/2">
            🍽️
          </div>
        )}

        <div className="flex flex-col justify-center md:w-1/2">
          <h1 className="mb-2 font-serif text-3xl font-bold">
            {recipe.name}
          </h1>
          <p className="mb-4 text-slate-600">
            {recipe.cuisine} · {recipe.difficulty}
          </p>
          <p className="mb-4 font-medium">
            ★ {recipe.rating}
          </p>

          <div className="grid grid-cols-2 gap-2 border-t border-orange-200 pt-4 text-sm">
            <p><strong>Prep time:</strong> {recipe.prepTimeMinutes || 0} mins</p>
            <p><strong>Cook time:</strong> {recipe.cookTimeMinutes || 0} mins</p>
            <p><strong>Servings:</strong> {recipe.servings || 'Not listed'}</p>
            <p><strong>Calories:</strong> {recipe.caloriesPerServing || 'Not listed'} kcal</p>
          </div>

          {recipe.tags?.length > 0 && (
            <p className="mt-4 text-sm">
              <strong>Tags:</strong> {recipe.tags.join(', ')}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-orange-200 pt-8 md:grid-cols-2">
        {recipe.ingredients?.length > 0 && (
          <div>
            <h2 className="mb-4 font-serif text-xl font-bold">Ingredients</h2>
            <ul className="list-disc space-y-1 pl-5">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
        )}

        {recipe.instructions?.length > 0 && (
          <div>
            <h2 className="mb-4 font-serif text-xl font-bold">Instructions</h2>
            <ol className="list-decimal space-y-2 pl-5">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </main>
  )
}

export default RecipeDetails
