import { useState } from 'react'
import Navbar from './Navbar'
import Search from './Search'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Home = () => {

    const [searchQuery, setSearchQuery] = useState('')
    const [randomMeal, setRandomMeal] = useState(null);
    const handleRandomMeal = async () => {
        // Logic to fetch and display a random meal
        const response = await axios.get('http://localhost:3000/api/meals/randommeal');
        setRandomMeal(response.data.meals[0]);
        window.location.href = `/mealdesc?name=${(response.data.meals[0].strMeal)}`;
    }

    return (
        <>
            <Navbar />
            <div>
                <h1 className='header-home'>Welcome to TheMealDB</h1>
                <div className='header-text'>
                    <h1> Feeling Hungry and Want to Explore Delicious Meals? </h1>
                    <h2>Get ready to discover a world of flavors!</h2>
                    <div className='flex flex-col text-xl mb-2 mt-6'>
                        <span>Try a random meal!</span>
                        <button className='search-button italic rounded-lg w-sm' onClick={handleRandomMeal}>
                            I'm Feeling Hungry</button>

                    </div>
                    <div className='header-text'>
                        <h1>Search and Browse our Extensive Collection of
                            Recipes and Find your Next Favorite Meal.</h1>
                    </div>
                </div>

                <div className='md:flex flex-row md:justify-evenly justify-evenly md:space-y-0 space-y-6'>
                    <Search query={searchQuery} setQuery={setSearchQuery} />
                    <Link className='search-button justify-evenly
                 rounded-lg' to="/categories">Categories</Link>
                </div>
            </div>

        </>
    )
}

export default Home
