import { useEffect, useState } from 'react';
import axios from 'axios';
import RecipeCard from '../Components/RecipeCard';

const dummyRecipes = [
  {
    id: 1,
    name: 'Margherita Pizza',
    image: '',
    cuisine: 'Italian',
    difficulty: 'Easy',
    rating: 4.8,
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
  },
  {
    id: 2,
    name: 'Vegetable Stir-Fry',
    image: '',
    cuisine: 'Asian',
    difficulty: 'Easy',
    rating: 4.6,
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
  },
  {
    id: 3,
    name: 'Chocolate Chip Cookies',
    image: '',
    cuisine: 'American',
    difficulty: 'Medium',
    rating: 4.9,
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
  },
  {
    id: 4,
    name: 'Chicken Alfredo Pasta',
    image: '',
    cuisine: 'Italian',
    difficulty: 'Medium',
    rating: 4.7,
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
  },
  {
    id: 5,
    name: 'Mango Lassi',
    image: '',
    cuisine: 'Indian',
    difficulty: 'Easy',
    rating: 4.9,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
  },
  {
    id: 6,
    name: 'Caprese Salad',
    image: '',
    cuisine: 'Italian',
    difficulty: 'Easy',
    rating: 4.5,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
  },
];

function Home() {
  const [recipes, setRecipes] = useState(dummyRecipes);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingMore, setLoadingMore] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchInitialRecipes(query = '') {
    setLoading(true);

    try {
      const url = query
        ? `https://dummyjson.com/recipes/search?limit=6&skip=0&q=${encodeURIComponent(query)}`
        : 'https://dummyjson.com/recipes?limit=6&skip=0';
      const { data } = await axios.get(url);

      if (Array.isArray(data.recipes)) {
        setRecipes(data.recipes);
      }
    } catch {
      setRecipes(dummyRecipes);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let ignore = false

    async function fetchInitialRecipes() {
      try {
        const { data } = await axios.get(
          'https://dummyjson.com/recipes?limit=6&skip=0',
        )
        if (!ignore && Array.isArray(data.recipes)) {
          setRecipes(data.recipes)
        }
      } catch {
        if (!ignore) {
          setRecipes(dummyRecipes)
        }
      }
    }

    fetchInitialRecipes()
    return () => {
      ignore = true
    }
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    fetchInitialRecipes(searchTerm.trim());
  }

  async function loadMore() {
    setLoadingMore(true);

    try {
      const query = searchTerm.trim();
      const url = query
        ? `https://dummyjson.com/recipes/search?limit=6&skip=${recipes.length}&q=${encodeURIComponent(query)}`
        : `https://dummyjson.com/recipes?limit=6&skip=${recipes.length}`;
      const { data } = await axios.get(url);

      if (Array.isArray(data.recipes) && data.recipes.length > 0) {
        setRecipes((current) => {
          const existingIds = new Set(current.map((recipe) => recipe.id));
          const newRecipes = data.recipes.filter(
            (recipe) => !existingIds.has(recipe.id),
          );
          return [...current, ...newRecipes];
        });
      } else {
        setLoadingMore(false);
      }
    } catch {
      setLoadingMore(false);
    } finally {
      setLoadingMore(false);
    }
  }

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <form
        className="flex gap-2 max-w-md mx-auto mb-8"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
      <button type="submit" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
          Search
        </button>
      </form>

      {loading ? (
        <p className="py-12 text-center text-slate-600">Loading recipes...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      {filteredRecipes.length === 0 && (
        <p className="py-12 text-center text-slate-600">
          No recipes found. Try another search.
        </p>
      )}

      {!searchTerm.trim() && recipes.length > 0 && (
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={loadMore}
            disabled={loadingMore}
            className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
          >
            {loadingMore ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;


