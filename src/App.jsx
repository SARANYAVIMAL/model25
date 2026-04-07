import { useState } from 'react'
import ModalComponent from './model'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ModalComponent/>
    </>
  )
}

export default App
