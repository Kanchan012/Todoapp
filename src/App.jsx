import React from 'react'
import { Routes ,Route} from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ToDo from './pages/ToDo'
import EditTodo from './pages/EditTodo'
function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/todo' element={<ToDo/>}/>
        <Route path='/editTodo' element={<EditTodo/>}/>
      </Routes>
    </div>
  )
}

export default App
