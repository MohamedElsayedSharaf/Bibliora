import { Routes, Route } from 'react-router-dom';
import ShowBooks from './pages/ShowBooks';
import CreateBooks from './pages/CreateBooks';
import EditBooks from './pages/EditBooks';
import DeleteBooks from './pages/DeleteBooks';
import Home from './pages/Home';
import Layout from './components/Layout';
import Signup from './components/Auth/Signup';
import Login from './components/Auth/Login';

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/books/create/' element={<CreateBooks />} />
        <Route path='/books/details/:id' element={<ShowBooks />} />
        <Route path='/books/edit/:id' element={<EditBooks />} />
        <Route path='/books/delete/:id' element={<DeleteBooks />} />
      </Route>
    </Routes>
  )
}

export default App