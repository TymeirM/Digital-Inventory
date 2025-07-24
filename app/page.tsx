import LoginForm from '@/app/ui/login-form'; // Import the login form component
import { Suspense } from 'react'; // Import Suspense for async loading
import { lusitana } from '@/app/lib/fonts'; // Import custom font

// Main login page component
export default function LoginPage() {
  return (
   <main
  className="flex items-center justify-center h-screen w-screen bg-no-repeat bg-center"
  style={{
    backgroundImage: `url('/logo-pha.png')`,
    backgroundSize: '1000px',
  }}
>
  <div className="w-full max-w-[400px] flex flex-col space-y-2.5 p-4">
    <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
      <div className="w-32 text-white md:w-36">
        <h1 className={`text-2xl font-bold ${lusitana.className}`}>Login</h1>
        <p className="text-sm text-white/80">
          Please enter your credentials to access the dashboard.
        </p>
      </div>
    </div>
    <Suspense>
      <LoginForm />
    </Suspense>
  </div>
</main>

  );
}