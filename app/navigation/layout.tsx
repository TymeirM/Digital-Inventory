import NavLinks from "@/app/ui/navigation/nav-links";
import {auth} from "@/auth"
import { fetchUsersbyEmail } from '@/app/lib/data';

export default async function Layout({children}: {children: React.ReactNode})
{
     const session = await auth();
    
      const userArray =  await fetchUsersbyEmail(session?.user?.email);

      
      const userpermission = userArray[0].permissions;
    return(
        <div className="flex h-screen flex-col">
            <div className="w-full flex-none">
                    <NavLinks userpermission = {userpermission}/>
            </div>
            <div className="flex-grow overflow-y-auto p-6 md:p-12">
                {children}
            </div>
        </div>
    )
}