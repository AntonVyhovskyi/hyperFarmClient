

import { useEffect } from 'react'
import './App.css'
import { useAppDispatch, useAppSelector } from './hooks/hooks'
import { getUserInfoThunk } from './state/slices/userInfoSlice'
import Header from './components/Header/Header'
import { getStatusInfoThunk } from './state/slices/statusSlice'
import Cards from './components/Cards/Cards'
import Control from './components/Control/Control'
import StartStop from './components/StartStop/StartStop'

function App() {
  

  const dispatch = useAppDispatch()


  useEffect(() => {
    dispatch(getUserInfoThunk())
    dispatch(getStatusInfoThunk())
  }, [])

  return (
    <div className="app">
      <Header />
      <Cards/>
      <Control/>
     <StartStop/>
    </div>
  )
}

export default App
