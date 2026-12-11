import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainOutlet from './components/mainOutlet/MainOutlet'
import Home from './components/pages/Home/Home'
import Services from './components/pages/services/Services'
import About from './components/pages/abouts/About'
import Contact from './components/pages/formPages/FormPage'
import Register from './components/pages/register/Register'
import Error from './components/errorLoadPage/Error'
import ClientInfo from './components/clientDesplay/ClientInfo'
import DigitalClients from './components/pages/digitalClients/DigitalClients'
import HelpPost from './components/pages/partnerWith/HelpPost'
const App = () => {



  const router = createBrowserRouter([
    {
      path: '/',
      element: <MainOutlet />,
      errorElement: <Error />,
      children: [{
        index: true,
        element: <Home />
      },
      {path:'about',
        element:<About/>
      },
      {path:'services',
        element:<Services/>
      },
      {
        path:'clientDesplay',
        element:<ClientInfo/>
      },
      {path:'contact',
      element:<Contact/>
      },
      {
        path:'register',
        element:<Register/>,
      },
      {
        path:'DigitalClients',
        element:<DigitalClients/>
      },
      {
        path:'HelpPost',
        element:<HelpPost/>
      }
    ]
    }
  ])

  return (

    <RouterProvider router={router} />
  )
}

export default App