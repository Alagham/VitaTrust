import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Heart, Shield, Wallet, Bot, Users, Lock, Globe, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

export function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1a818b] flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-heading font-bold text-foreground">VitaTrust</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost" className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#25b187] text-white hover:bg-[#1d8f6f]">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e5f3ee] rounded-full mb-6">
              <Shield className="w-4 h-4 text-[#45bfb0]" strokeWidth={2} />
              <span className="text-sm font-medium text-[#45bfb0]">Blockchain-Secured Health Platform</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              Your Health Data,
              <span className="text-[#2f9f90]"> Your Control</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              VitaTrust is a decentralized health platform that puts you in complete control of your medical records. 
              Secure, private, and empowering healthcare for everyone.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-[#25b187] text-white hover:bg-[#1d8f6f]">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2} />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white text-foreground border border-border hover:bg-accent hover:text-accent-foreground">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Why Choose VitaTrust?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built on blockchain technology to ensure your health data is secure, private, and always accessible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blockchain Security */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#e9f7f2] flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-[#2eb48b]" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">Blockchain Security</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Your health records are encrypted and stored on an immutable blockchain.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Complete Privacy */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#e9f7f2] flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-[#2eb48b]" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">Complete Privacy</CardTitle>
                <CardDescription className="text-muted-foreground">
                  You control who can access your data.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* AI Health Assistant */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#e9f7f2] flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-[#2eb48b]" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">AI Health Assistant</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Personalized reminders and insights powered by AI.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Health Wallet */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#f49d25] flex items-center justify-center mb-4">
                  <Wallet className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">Health Wallet</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Earn VitaTokens and spend on healthcare expenses.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Global Access */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#f4f3fb] flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-[#a498dd]" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">Global Access</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Access records anywhere with your DHI.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* NGO Support */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-[#e9f7f2] flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-[#2eb48b]" strokeWidth={2} />
                </div>
                <CardTitle className="text-foreground">NGO Support</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Connect with NGOs for transparent healthcare support.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              How VitaTrust Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1c8a8a] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step}
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  {step === 1 ? 'Create Account' : step === 2 ? 'Add Health Data' : 'Stay in Control'}
                </h3>
                <p className="text-muted-foreground">
                  {step === 1
                    ? 'Sign up and complete your profile to get your unique Decentralized Health ID (DHI)..'
                    : step === 2
                    ? 'Upload your medical records or connect with healthcare providers to build your health profile.'
                    : 'Manage permissions, track your health, and earn rewards while maintaining complete privacy.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDG Impact */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Aligned with UN Sustainable Development Goals
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              VitaTrust contributes to global health and equality initiatives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* SDG 3 */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e9f7f2] flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[#2eb48b]" strokeWidth={2} />
                  </div>
                  <span className="font-bold text-foreground">SDG 3</span>
                </div>
                <p className="text-sm text-muted-foreground">Good Health and Well-being</p>
              </CardContent>
            </Card>

            {/* SDG 9 */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e9f7f2] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#2eb48b]" strokeWidth={2} />
                  </div>
                  <span className="font-bold text-foreground">SDG 9</span>
                </div>
                <p className="text-sm text-muted-foreground">Industry, Innovation and Infrastructure</p>
              </CardContent>
            </Card>

            {/* SDG 10 */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#2a73cc]" strokeWidth={2} />
                  </div>
                  <span className="font-bold text-foreground">SDG 10</span>
                </div>
                <p className="text-sm text-muted-foreground">Reduced Inequalities</p>
              </CardContent>
            </Card>

            {/* SDG 16 */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#f49d25]" strokeWidth={2} />
                  </div>
                  <span className="font-bold text-foreground">SDG 16</span>
                </div>
                <p className="text-sm text-muted-foreground">Peace, Justice and Strong Institutions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-[#219f88] text-white border-0">
            <CardContent className="pt-12 pb-12">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
                Ready to Take Control of Your Health Data?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join VitaTrust today and experience secure, private, and empowering healthcare.
              </p>
              <Link to="/signup">
                <Button size="lg" className="bg-white text-[#219f88] hover:bg-white/90">
                  Create Your Account
                  <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
      <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-heading font-bold text-foreground">
                VitaTrust
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Decentralized health platform for secure and private medical records.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-foreground mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Features</a></li>
              <li><a href="#" className="hover:text-primary">Security</a></li>
              <li><a href="#" className="hover:text-primary">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">About</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Privacy</a></li>
              <li><a href="#" className="hover:text-primary">Terms</a></li>
              <li><a href="#" className="hover:text-primary">HIPAA Compliance</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 VitaTrust. All rights reserved.</p>
        </div>
      </div>
    </footer>
    </div>
  );
}
