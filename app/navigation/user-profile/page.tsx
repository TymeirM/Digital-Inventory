import { auth } from '@/auth';

export default async function Page() {
  const session = await auth();
  console.log(session)
  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-4">
        {/* Profile information */}
        <h1>Welcome, {session?.user?.first_name ?? 'Guest'}</h1>
            <p>Email: {session?.user?.email}</p>
        <div className = "w-96 h-64 rounded bg-gray-200 p-4 flex flex-col items-center justify-center">
          {/* Will Display email associated with the user */}
          <p className="text-lg font-semibold">Email:</p>
        
        <div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Change Password?
          </button>
        </div>
        </div>
        <div className="rounded bg-gray-100 m-10 w-100">
            Place Holder
            <div className="text-lg font-semibold">
            Example Description 
            </div> 
        </div>
        <div className="rounded bg-gray-100 m-10 w-100">
            Place Holder
            <div className="text-lg font-semibold">
            Example Description 
            </div>        </div>
        <div className="rounded bg-gray-100 m-10 w-100">
            Place Holder
            <div className="text-lg font-semibold">
            Example Description 
            </div>
        </div>
      </div>
    </main>
  );
}