'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Leaf, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { authService } from '@/lib/services/authService';
import { useAuthStore } from '@/store/authStore';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      setUser(response.user);
      toast.success('Welcome back to your Sanctuary!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-surface to-[#E8F5E9] relative overflow-hidden px-4">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="bg-surface-container-lowest p-10 md:p-12 rounded-xl tinted-shadow max-w-md w-full relative z-10 transition-all">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 text-primary">
            <Leaf className="w-8 h-8" />
            <span className="font-headline text-3xl font-black tracking-tighter">Palora</span>
          </div>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="font-headline text-3xl font-bold text-on-surface mb-2">Welcome back</h1>
          <p className="text-on-surface-variant">Continue your wellness journey</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-on-surface-variant">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="you@example.com" 
              className={`bg-surface-container-low border-transparent focus:border-primary focus:ring-1 focus:ring-primary ${errors.email ? 'border-destructive focus:border-destructive focus:ring-destructive' : ''}`}
              {...register('email')}
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="text-on-surface-variant">Password</Label>
              <Link href="#" className="text-sm font-bold text-tertiary hover:text-tertiary-container transition-colors">
                Forgot password?
              </Link>
            </div>
            <Input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              className={`bg-surface-container-low border-transparent focus:border-primary focus:ring-1 focus:ring-primary ${errors.password ? 'border-destructive focus:border-destructive focus:ring-destructive' : ''}`}
              {...register('password')}
            />
            {errors.password && <p className="text-destructive text-sm mt-1">{errors.password.message}</p>}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary text-on-primary rounded-full py-6 text-lg font-bold tinted-shadow hover:bg-primary-container transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign in'}
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </Button>
        </form>

        <div className="mt-8 text-center text-on-surface-variant">
          Don't have an account?{' '}
          <Link href="/signup" className="font-bold text-tertiary hover:underline underline-offset-4 transition-all">
            Sign up
          </Link>
        </div>
        
        {/* Decorative corner element */}
        <div className="absolute bottom-4 right-4 text-primary/20 pointer-events-none">
           <Leaf className="w-12 h-12 rotate-[-15deg] opacity-50" />
        </div>
      </div>
    </div>
  );
}
