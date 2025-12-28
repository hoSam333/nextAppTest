import { UserProfile } from "@clerk/nextjs";

export default function page() {

  return (
    <div className="flex justify-center items-center p-8">
      <UserProfile path="/user-profile"/>
    </div>
    )
}
