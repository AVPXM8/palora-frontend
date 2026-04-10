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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Leaf, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

import { authService } from '@/lib/services/authService';
import { useAuthStore } from '@/store/authStore';

const signupSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
  role: z.enum(['SEEKER', 'PROFESSIONAL'] as const, {
    error: 'Please select an account type.',
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function Signup() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: 'SEEKER'
    }
  });

  const pwd = watch('password', '');
  
  // Calculate password strength
  const calculateStrength = (p: string) => {
    let score = 0;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return score; // 0 to 4
  };

  const currentStrength = calculateStrength(pwd);

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    try {
      const response = await authService.register(data);
      setUser(response.user);
      toast.success('Account created! Welcome to Palora.');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-surface to-[#FFF9F0] relative overflow-hidden py-12 px-4">
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#F7DC6F]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="bg-surface-container-lowest p-10 md:p-12 rounded-xl tinted-shadow max-w-md w-full relative z-10 transition-all animate-in fade-in zoom-in-95 duration-500 delay-150 fill-mode-both">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 text-primary">
            <Leaf className="w-8 h-8" />
            <span className="font-headline text-3xl font-black tracking-tighter">Palora</span>
          </div>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="font-headline text-3xl font-bold text-on-surface mb-2">Create your account</h1>
          <p className="text-on-surface-variant">Start your wellness journey today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-on-surface-variant">Full Name</Label>
            <Input 
              id="name" 
              placeholder="Jane Doe" 
              className={`bg-surface-container-low border-transparent focus:border-primary focus:ring-1 focus:ring-primary ${errors.name ? 'border-destructive focus:border-destructive focus:ring-destructive' : ''}`}
              {...register('name')}
            />
            {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
          </div>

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
            <Label htmlFor="password" className="text-on-surface-variant">Password</Label>
            <Input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              className={`bg-surface-container-low border-transparent focus:border-primary focus:ring-1 focus:ring-primary ${errors.password ? 'border-destructive focus:border-destructive focus:ring-destructive' : ''}`}
              {...register('password')}
            />
            {/* Password Strength Indicator */}
            {pwd.length > 0 && (
              <div className="flex gap-1 mt-2">
                {[1, 2, 3, 4].map((index) => (
                  <div 
                    key={index} 
                    className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                      index <= currentStrength 
                        ? currentStrength < 2 ? 'bg-[#F39C12]' : currentStrength < 4 ? 'bg-[#F7DC6F]' : 'bg-[#27AE60]' 
                        : 'bg-surface-container-high'
                    }`}
                  />
                ))}
              </div>
            )}
            {errors.password && <p className="text-destructive text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="role" className="text-on-surface-variant">I'm looking for</Label>
            <Select onValueChange={(val) => setValue('role', val as any)} defaultValue="SEEKER">
              <SelectTrigger className="bg-surface-container-low border-transparent focus:ring-1 focus:ring-primary">
                <SelectValue placeholder="Select account type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SEEKER" className="cursor-pointer">
                  <div className="flex items-center gap-2">Personal Support (Seeker)</div>
                </SelectItem>
                <SelectItem value="PROFESSIONAL" className="cursor-pointer">
                  <div className="flex items-center gap-2">Professional Account (Therapist)</div>
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.role && <p className="text-destructive text-sm mt-1">{errors.role.message}</p>}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
            <input type="checkbox" id="terms" className="rounded text-primary focus:ring-primary border-outline" required />
            <label htmlFor="terms">I agree to the <Link href="/terms" className="text-secondary font-bold hover:underline">Terms of Service</Link></label>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary text-on-primary rounded-full py-6 text-lg font-bold tinted-shadow hover:bg-primary-container transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </Button>
        </form>

        <div className="mt-8 text-center text-on-surface-variant">
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-secondary hover:underline underline-offset-4 transition-all">
            Login
          </Link>
        </div>
        
        {/* Decorative corner element */}
        <div className="absolute top-10 left-[-20px] text-[#F7DC6F]/20 pointer-events-none">
           <Leaf className="w-24 h-24 rotate-[30deg] opacity-60" />
        </div>
      </div>
    </div>
  );
}
