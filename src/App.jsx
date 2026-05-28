
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
 import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'


const App = () => {
  
  return (
    <div className='min-h-screen w-full bg-gray-950 text-white'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>} /> 
        <Route path='/collection' element={<CollectionPage />} />
      </Routes>

      <ToastContainer />
    </div> 
  )
}

export default App