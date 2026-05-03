'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { initiateAnonymousSignIn, initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, Mail, Lock, UserPlus, LogIn, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  targetPath: string;
}

export function AuthModal({ isOpen, onOpenChange, targetPath }: AuthModalProps) {
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isProviderPath = targetPath === '/jobs';

  const handleQuickEntry = () => {
    setIsLoading(true);
    initiateAnonymousSignIn(auth);
    // Navigation is handled by auth state observer in layout/provider, 
    // but we'll close and navigate for immediate feedback
    onOpenChange(false);
    router.push(targetPath);
  };

  const handleEmailAuth = (type: 'signin' | 'signup') => {
    setIsLoading(true);
    if (type === 'signin') {
      initiateEmailSignIn(auth, email, password);
    } else {
      initiateEmailSignUp(auth, email, password);
    }
    onOpenChange(false);
    router.push(targetPath);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] rounded-[2rem] border-none shadow-2xl p-0 overflow-hidden">
        <div className="bg-primary/5 p-8 pb-6 text-center">
          <DialogHeader>
            <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="font-headline text-3xl text-primary">Join Mazheti</DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2">
              {isProviderPath 
                ? "Create a provider account to manage jobs and receive payments."
                : "Create an account to connect with verified artisans in your area."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-8 pt-4">
          <Tabs defaultValue={isProviderPath ? "email" : "quick"} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="quick" disabled={isProviderPath} className="rounded-lg">Quick Access</TabsTrigger>
              <TabsTrigger value="email" className="rounded-lg">Email</TabsTrigger>
            </TabsList>

            <TabsContent value="quick" className="space-y-4">
              <div className="text-center space-y-4">
                <p className="text-xs text-muted-foreground">
                  Browse the platform instantly as a guest. You can upgrade your profile later.
                </p>
                <Button 
                  onClick={handleQuickEntry} 
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold"
                  disabled={isLoading}
                >
                  Enter as Guest
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="email" className="space-y-4">
              {isProviderPath && (
                <div className="bg-accent/10 border border-accent/20 p-3 rounded-xl flex gap-3 mb-2">
                  <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                  <p className="text-[10px] text-primary font-bold leading-tight">
                    Service providers must use a verified email account to accept jobs and process payments.
                  </p>
                </div>
              )}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="pl-10 h-11 rounded-xl border-border/50"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10 h-11 rounded-xl border-border/50"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button 
                    variant="outline" 
                    className="h-11 rounded-xl gap-2 font-bold"
                    onClick={() => handleEmailAuth('signin')}
                    disabled={isLoading || !email || !password}
                  >
                    <LogIn className="h-4 w-4" /> Sign In
                  </Button>
                  <Button 
                    className="h-11 rounded-xl bg-primary text-white gap-2 font-bold"
                    onClick={() => handleEmailAuth('signup')}
                    disabled={isLoading || !email || !password}
                  >
                    <UserPlus className="h-4 w-4" /> Sign Up
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="p-4 bg-muted/30 text-center">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            Secure • Trusted • Verified
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
