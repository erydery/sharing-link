type wrapperProps = {
    children : React.ReactNode
}
import { Share, Share2 } from 'lucide-react'
import React from 'react'

const AuthWarrapper = ({children}:wrapperProps) => {
  return (
    <div className='flex flex-col justify-center items-center h-screen '>
      <div className='flex items-center mb-2'>
         <div><Share className='h-8 w-8 text-primary font-extrabold'/> </div>
        <div className='ml-2'>
            <span className='font-bold text-2xl '>sharing <span className='text-primary'>links</span></span>
        </div>
       
      </div>
      <div>
        {children}
      </div>
    </div>
  )
}

export default AuthWarrapper
