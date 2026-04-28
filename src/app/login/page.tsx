import { LoginForm } from "@/components/auth/LoginForm";
import { FloatingCards } from "@/components/auth/FloatingCards";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-24 z-10">
        <LoginForm />
      </div>
      <div className="hidden lg:block lg:flex-1 relative border-l border-border/50">
        <FloatingCards />
      </div>
    </div>
  );
}
