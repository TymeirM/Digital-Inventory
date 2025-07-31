import AddTypeForm from '@/app/ui/setup/add-type-form';
import { auth } from '@/auth';
import {fetchUsersbyEmail} from '@/app/lib/data';


export default async function AddBrandTypePage()
 {

  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);
  
  const userId = userArray[0].user_id;
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Type</h1>
      <AddTypeForm  userId={userId}/>
    </main>
  );
}
