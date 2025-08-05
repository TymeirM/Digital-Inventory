
import { signOut } from '@/auth';
import { auth } from '@/auth';
import {redirect} from "next/navigation";
import {fetchUsersbyEmail} from '@/app/lib/data'

export default async function VerifyPage() 

{
    const session = await auth();
    const user = await fetchUsersbyEmail(session?.user?.email)
    const userpermission = user[0].permissions
    
    if(userpermission && userpermission != "NULL")
        redirect("/navigation/home");

    
    return (
      <div className="flex items-center justify-center min-h-screen px-4 text-center">
        <div className="text-lg text-gray-700 font-medium">
          Please wait to be approved by an admin.
        </div>
        {/* Sign Out */}
              <form
                action={async () => {
                  'use server';
                  await signOut({ redirectTo: '/' });
                }}
               
              >
                <button className="text-sm font-semibold px-3 py-1 rounded-md bg-white border border-gray-300 text-red-600 hover:bg-red-600 hover:text-white transition-all">
                  Sign Out
                </button>
              </form>
      </div>
    );
}

