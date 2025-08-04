// Main signup page component

import SignupForm from "../ui/signup-form";
export default function SignupPage() {
    return (
     <main
    className="flex items-center justify-center h-screen w-screen bg-no-repeat bg-center"

  >
    <div className="w-full max-w-[400px] flex flex-col space-y-2.5 p-4">
      <div className="flex h-20 w-full items-end rounded-lg p-3 md:h-36">
        
        
      </div>
      <SignupForm />
    </div>
  </main>
  
    );
  }