import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar'
import { useNavigate } from 'react-router-dom';

const Categories = () => {

    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    useEffect(() => {
        const fetchCategories = async () => {
            const response = await axios.get('http://localhost:3000/api/meals/categories');
            console.log(response.data);
            setCategories(response.data.categories);
        };

        fetchCategories();
    },[]);

    const handleCateogoryClick = (categoryName) => {
        //console.log(`Category Clicked: ${categoryName}`);
        navigate(`/meals?category=${categoryName}`);
    }

  return (
    <div>
      <Navbar />
      <div>
        <h1 className='header-home justify-center'>Select Your Favourite Category</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
            {categories.map((category) => (
                <div key={category.idCategory} className="border rounded-lg overflow-hidden shadow-lg cursor-pointer" onClick={() => handleCateogoryClick(category.strCategory)}>
                    <img src={category.strCategoryThumb} alt={category.strCategory} className="w-full min-h-48 p-6 object-cover"/>
                    <div className="p-4">
                        <h2 className="text-3xl text-primary-light font-bold mb-2">{category.strCategory}</h2>
                        <p className="text-secondary text-base">{category.strCategoryDescription}</p>
                    </div>
                </div>
            ))}
      </div>
    </div>
    </div>
  )
}

export default Categories
