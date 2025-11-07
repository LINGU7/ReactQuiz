import './App.css'
import { Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10 } from './Quiz'
import { Route, Routes } from 'react-router-dom'
import Result from './Result'

function App(props) {
  return (
    <>
      <Routes>
        <Route path="/" element={<Q1 />} />
        <Route path="/Q2" element={<Q2 />} />
        <Route path="/Q3" element={<Q3 />} />
        <Route path="/Q4" element={<Q4 />} />
        <Route path="/Q5" element={<Q5 />} />
        <Route path="/Q6" element={<Q6 />} />
        <Route path="/Q7" element={<Q7 />} />
        <Route path="/Q8" element={<Q8 />} />
        <Route path="/Q9" element={<Q9 />} />
        <Route path="/Q10" element={<Q10 />} />
        <Route path='/Result' element={<Result />}/>
        
      </Routes>
    </>
  )
}

export default App
