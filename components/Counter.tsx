"use client"
import { useUser , useAuth } from "@clerk/nextjs"
import { log } from "console"

export default function Counter() {
    const {isLoaded , userId} = useAuth()
    const {isLoaded , user} = useUser()
  return (
    <div>
      
    </div>
  )
}
