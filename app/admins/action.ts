'use server'
import { Roles } from "@/types/globals";
import { auth , clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
    

export async function setRole(formData: FormData) {
  const { sessionClaims ,userId } = await auth();
  console.log(sessionClaims);
  

  // Check that the user trying to set the role is an admin
  if (sessionClaims?.metadata?.role !== "admin") {
    throw new Error("Not Authorized");
  }

  const client = await clerkClient();
  const id = formData.get("id") as string;
  const role = formData.get("role") as Roles;

    await client.users.updateUser(id, {
      publicMetadata: { role },
    });
    if (userId === id && role !== "admin") {
        const sessions = await client.sessions.getSessionList({ userId });
        await Promise.all(
        sessions.data.map(s =>
            client.sessions.revokeSession(s.id)
        )
        );
        redirect("/");
    }
    revalidatePath("/admins");
    
}

export async function removeRole(FormData:FormData) {
    
    const  {sessionClaims } = await auth()
    
    if( sessionClaims?.metadata.role !== 'admin' ){
        throw new Error('go to hell u are not admin ')
    }


    const id = FormData.get('id') as string
    const client = await clerkClient()


    try {
        await client.users.updateUser( id , {
            publicMetadata : {role : null}
        })
        revalidatePath('/admins')
    } catch (error) {
        console.log( error );
    }



}