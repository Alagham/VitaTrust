import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Heart, Mail, Lock, CheckCircle, ArrowLeft } from 'lucide-react';

export function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.email && formData.password && formData.firstName && formData.lastName) {
      localStorage.removeItem('vitatrust_onboarded');
      localStorage.removeItem('vitatrust_user');

      localStorage.setItem('vitatrust_authenticated', 'true');
      localStorage.setItem('vitatrust_user_email', formData.email);
      localStorage.setItem('vitatrust_user_name', `${formData.firstName} ${formData.lastName}`);

      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#25b187] mb-8 hover:opacity-80 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          <span>Back to Home</span>
        </Link>

        <Card className="bg-card text-card-foreground border-0 shadow-2xl">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-[#1a818b] flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
            </div>
            <CardTitle className="text-2xl text-foreground">Create Your Account</CardTitle>
            <CardDescription className="text-muted-foreground">
              Join VitaTrust and take control of your health data
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                    className="bg-background text-foreground border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                    className="bg-background text-foreground border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4" strokeWidth={2} />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background text-foreground border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground flex items-center gap-2">
                  <Lock className="w-4 h-4" strokeWidth={2} />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="bg-background text-foreground border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  className="bg-background text-foreground border-border"
                />
              </div>

              {/* Terms Section */}
              <div className="p-4 bg-[#e9f7f2] rounded-lg border border-[#ccefe4]">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2eb48b] mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <p className="text-xs text-foreground">
                    By creating an account, you agree to our Terms of Service and Privacy Policy. <br />
                    Your data will be encrypted and secured on blockchain.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-[#25b187] text-white hover:bg-[#1d8f6f] transition-colors"
              >
                Create Account
              </Button>
            </form>

            <Separator className="my-6 bg-border" />

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-[#25b187] hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
