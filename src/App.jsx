
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage'
import AgeCalculator from './Pages/AgeCalculator'
import Countries from './Pages/Countries'
import CountriesView from './Pages/CountriesView'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/agecalculator' element={<AgeCalculator/>}/>
      <Route path='/countries' element={<Countries/>}/>
      <Route path='/countriesview' element={<CountriesView/>}/>
    </Routes>
    </>
  )
}

export default App
