import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Body from './components/Body'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
     <Body></Body>
     
     </div>
    </>
  )
}

export default App
