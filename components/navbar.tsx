import Link from "next/link"
import { SignedIn, SignedOut, SignInButton , SignUpButton , SignOutButton, UserButton } from '@clerk/nextjs'

export default function Navbar() {
  return (
    <nav className="p-5 bg-gray-800 text-white border-b-2 border-dotted">
        <div className="flex px-5 justify-around items-center">
            <Link 
            href={'/'}
            className="text-2xl font-bold capitalize"
            > Authentication With Clerk </Link>
            <div className="flex items-center gap-2">
                <SignedIn>
                    <Link href={'/user-profile'} > Profile Page </Link>
                    <div className="py-2 rounded bg-gray-500 cursor-pointer hover:bg-gray-600 hover:scale-90 duration-300 px-3">
                        <SignOutButton  />
                    </div>
                </SignedIn>

                    
                <SignedOut>
                        <SignInButton   >
                            <button className="py-2 rounded bg-blue-500 cursor-pointer hover:bg-blue-600 hover:scale-90 duration-300 px-3"> Sign In </button>
                        </SignInButton>
                        <SignUpButton  >
                            <button className="py-2 rounded bg-blue-500 cursor-pointer hover:bg-blue-600 hover:scale-90 duration-300 px-3"> Sign Up </button>
                        </SignUpButton>
                </SignedOut>
                
                {/* <UserButton/> */}
            </div>
        </div>
    </nav>
  )
}
