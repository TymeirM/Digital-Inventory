import LoginForm from '@/app/ui/login-form'; // Import the login form component
import { Suspense } from 'react'; // Import Suspense for async loading
import { lusitana } from '@/app/lib/fonts'; // Import custom font

// Main login page component
export default function LoginPage() {
  return (
    // Main container: centers content both vertically and horizontally, sets background image
    <main
      className="flex items-center justify-center min-h-screen bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('/logo-pha.png')`, // Background image for branding
        backgroundSize: `1000px`, // Size of the background image
      }}
    >
      {/* Login box container */}
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4">
        {/* Header section with welcome message */}
        <div className="flex h-36 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            {/* Title uses custom font */}
            <h1 className={`${lusitana.className} text-2xl center whitespace-nowrap`}>
              PHA Digital Inventory
            </h1>
          </div>
        </div>
        {/* Login form with Suspense for async loading */}
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}