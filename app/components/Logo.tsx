import { Cable, Share } from 'lucide-react'
import React, { FC } from 'react'

interface LogoProps {
    theme ? : string
}

const Logo: FC<LogoProps> = ({theme}) => {
    return (
        <div className='flex items-center bg-transparent' data-theme={`${theme}` || 'cmyk'}>
            <div className=''>
              <Share className="h-8 w-8 text-primary font-extrabold" />
            </div>
            <div className='text-xl font-bold'>
                Sharing <span className='text-2xl text-primary font-extrabold'>link </span>
            </div>
        </div>
    )
}

export default Logo