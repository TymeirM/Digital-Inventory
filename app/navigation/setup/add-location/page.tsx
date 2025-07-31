import AddLocationForm from "@/app/ui/setup/add-location-form";
import { auth } from '@/auth';
import {fetchUsersbyEmail} from '@/app/lib/data';

export default async function AddLocationPage() {

  const session = await auth();

  const userArray =  await fetchUsersbyEmail(session?.user?.email);
  
  const userId = userArray[0].user_id;
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Location</h1>
      <AddLocationForm userId={userId}/>
    </main>
  );
}
