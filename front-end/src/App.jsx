import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { List } from './components/user/List'
import { Create } from './components/user/Create'
import { Edit } from './components/user/Edit'


function App() {

  return (
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<List />} />
            <Route path="/user/create" element={<Create />} />
            <Route path="/user/edit/:id" element={<Edit />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App;


