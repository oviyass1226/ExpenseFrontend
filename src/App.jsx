import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import ExpenseContainer from './Component/ExpenseContainer'
import Open from './Component/Open'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Open/>}/>
        <Route path='/form' element={<ExpenseContainer/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App