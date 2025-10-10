type wrapperProps = {
    children : React.ReactNode
}

import React from 'react'
import NavBar from './NavBar'
import { ToastContainer } from 'react-toastify'

const Wrapper = ({children}: wrapperProps) => {
  return (
    <div>
        <NavBar/>
        <ToastContainer
        hideProgressBar = {false}
        position='top-right'
        draggable
        pauseOnHover
        closeOnClick
        newestOnTop={false}
        />
      <div className='px-5 md:px[10%] '>
        {children}
        </div>
    </div>
  )
}

export default Wrapper
