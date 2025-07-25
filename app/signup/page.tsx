// Main signup page component

import SignupForm from "../ui/signup-form";
export default function SignupPage() {
    return (
     <main
    className="flex items-center justify-center h-screen w-screen bg-no-repeat bg-center"

  >
    <div className="w-full max-w-[400px] flex flex-col space-y-2.5 p-4">
      <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
        <div className="w-32 text-white md:w-36">
          <h1 className={`text-2xl font-bold`}>SignUp</h1>
          <p className="text-sm text-white/80">
            Please create an account to continue.
          </p>
        </div>
        
      </div>
      <SignupForm />
    </div>
  </main>
  
    );
  }