import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { useLocation } from 'react-router-dom';

const MealDesc = () => {

    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const mealName = queryParams.get('name');

    useEffect(() => {
        const fetchMealById = async () => {
            setLoading(true);
            try {
                const response = await fetch(`http://localhost:3000/api/meals/searchname?name=${mealName}`);
                const data = await response.json();
                setMeal(data.meals[0]);
                //console.log(data)
            } catch (error) {
                console.error('Error fetching meal by ID:', error);
            } finally{
                setLoading(false);
            }
        };

        fetchMealById();
    }, [mealName]);

  return (
    <div>
      <Navbar />
      <div>
        
        <h1 className='header-home justify-center text-secondary'>Description</h1>
         {loading && <p className="text-primary text-lg">Loading...</p>}
        <div className='p-4'>
            {!loading && meal && (
                <div className='text-secondary text-left'>
                    <h2 className="text-3xl text-primary-light text-center font-bold mb-2">{meal.strMeal}</h2>
                    <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full max-w-md mx-auto rounded-lg" />
                    <p className="mt-4 text-xl">
                        {meal.strInstructions.split('\n').map((line, index) => (
                            <span key={index}>{line}<br /></span>
                        ))}
                    </p>
                    <p className="mt-4 text-xl"><strong>Category:</strong> {meal.strCategory}</p>
                    <p className="mt-4 text-xl"><strong>Area:</strong> {meal.strArea}</p>
                    <p className="mt-4 text-lg"><strong>Youtube:</strong> <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer" className="text-yellow-500 underline">{meal.strYoutube}</a></p>
                    <p className="mt-4 text-xl"><strong>Ingredients:</strong></p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                        {Array.from({ length: 20 }, (_, index) => index + 1).map((i) => {
                            const ingredient = meal[`strIngredient${i}`];
                            const measure = meal[`strMeasure${i}`];
                            if (ingredient && ingredient.trim() !== '') {
                                return (
                                    <div key={i} className="flex items-center">
                                        <span className="mr-2">{ingredient}</span>
                                        <span>{measure}</span>
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </div>
                </div>
            )}
            {!loading && !meal && ( <p className='text-red-600 text-3xl text-center'>No Meal Found...Try another meal</p>)}
        </div>
      </div>
    </div>
  )
}

export default MealDesc
