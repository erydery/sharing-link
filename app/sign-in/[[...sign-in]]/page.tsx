import AuthWarrapper from '@/app/components/AuthWarrapper'
import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <AuthWarrapper>
        <SignIn/>

    </AuthWarrapper>
  )
}