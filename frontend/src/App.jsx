import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import Categories from './Components/Categories'
import Meals from './Components/Meals'
import MealDesc from './Components/MealDesc'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/mealdesc" element={<MealDesc />} />
      </Routes>
    </Router>
  )
}

export default App
