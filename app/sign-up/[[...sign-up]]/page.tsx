import AuthWarrapper from '@/app/components/AuthWarrapper'
import {  SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <AuthWarrapper>
         <SignUp />
    </AuthWarrapper>
  )
}