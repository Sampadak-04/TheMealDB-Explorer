import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const Meals = () => {
    const [meals, setMeals] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const category = queryParams.get('category');

   // console.log(category);

   const handleMealClick = (meal) => {
        navigate(`/mealdesc?name=${meal.strMeal}`);
    }
    useEffect(() => {
        const fetchMealsByCategory = async () => {
            try {
                const response = await fetch(`http://localhost:3000/api/meals/mealsbycategory?category=${category}`);
                const data = await response.json();
                //console.log(data);
                setMeals(data.meals);
            } catch (error) {
                console.error('Error fetching meals by category:', error);
            }
        };

        fetchMealsByCategory();
    }, [category]);

  return (
    <div>
      <Navbar />
      <div>
        <h1 className='header-home justify-center'>Meals in {category} Category</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
            {meals.map((meal) => (
                <div key={meal.idMeal} className="border rounded-lg overflow-hidden shadow-lg cursor-pointer" onClick={()=> handleMealClick(meal)}>
                    <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full min-h-48 p-6 object-cover"/>
                    <div className="p-4">
                        <h2 className="text-3xl text-primary-light font-bold mb-2">{meal.strMeal}</h2>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Meals
