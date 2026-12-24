import { useState } from 'react'

import './App.css'
import BuyList from './BuyList.jsx/BuyList'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BuyList/>
    </>
  )
}

export default App
