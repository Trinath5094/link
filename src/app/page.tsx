"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/icons";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { placeholderImages } from "@/lib/placeholder-images.json";

function LoginPageContent() {
  const router = useRouter();
  const { user, login } = useAuth();

  const handleLogin = () => {
    login({ name: "Demo User", email: "demo@example.com" });
  };

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const loginImage = placeholderImages.find(p => p.id === "login-hero");

  return (
    <div className="w-full lg:grid lg:min-h-[100vh] lg:grid-cols-2 xl:min-h-[100vh]">
      <div className="relative flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
             <div className="flex items-center justify-center gap-2 mb-4">
                <Logo className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">LearnLink</h1>
            </div>
            <p className="text-balance text-muted-foreground">
              Your personal dashboard to organize and track learning resources.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Login</CardTitle>
              <CardDescription>
                Sign in to access your dashboard. This is a simulated login for demo purposes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={handleLogin}>
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.2 64.5C307.4 99.8 280.7 86 248 86c-84.3 0-152.3 67.8-152.3 151.9s68 151.9 152.3 151.9c92.8 0 135.2-63.5 139.8-95.6h-139.8v-72.2h237.2c2.3 12.7 3.8 26.6 3.8 41.4z"></path></svg>
                Sign in with Google
              </Button>
            </CardContent>
          </Card>
          <div className="mt-4 text-center text-sm">
            Welcome to your new learning journey!
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {loginImage && (
           <Image
            src={loginImage.imageUrl}
            alt={loginImage.description}
            data-ai-hint={loginImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent to-60%"></div>
      </div>
    </div>
  );
}


export default function LoginPage() {
  return (
    <AuthProvider>
      <LoginPageContent />
    </AuthProvider>
  );
}
