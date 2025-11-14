import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'

const router=createBrowserRouter([
  {
    path:'/',
    element:
    <div className='w-full h-full flex flex-col '>
      <Navbar/>
      <Home/>

    </div>
  },
  {
    path:'/pastes',
    element:
    <div className='w-full h-full flex flex-col'>
      <Navbar/>
      <Paste/>

    </div>
  },
  {
    path:'/paste/:id',
    element:
    <div className='w-full h-full flex flex-col'>
      <Navbar/>
      <ViewPaste/>

    </div>
  },
])

function App() {
  

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
