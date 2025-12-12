import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { Switch } from '../components/ui/switch';
import { Textarea } from '../components/ui/textarea';
import { Shield, Heart, CheckCircle, ArrowRight, ArrowLeft, User, Phone, Mail, MapPin, Key } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    firstName: localStorage.getItem('vitatrust_user_name')?.split(' ')[0] || '',
    lastName: localStorage.getItem('vitatrust_user_name')?.split(' ')[1] || '',
    dateOfBirth: '',
    gender: '',
    email: localStorage.getItem('vitatrust_user_email') || '',
    phone: '',
    address: '',
    city: '',
    country: '',
    bloodType: '',
    allergies: '',
    chronicConditions: '',
    emergencyContact: '',
    emergencyPhone: '',
    twoFactorAuth: false,
    dataSharing: false,
    researchParticipation: false,
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    localStorage.setItem('vitatrust_onboarded', 'true');
    localStorage.setItem(
      'vitatrust_user',
      JSON.stringify({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        dhiId: `DHI-2024-${Math.floor(Math.random() * 999999)
          .toString()
          .padStart(6, '0')}`,
        joinedDate: new Date().toISOString(),
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodType: formData.bloodType,
        emergencyContact: formData.emergencyContact,
        emergencyPhone: formData.emergencyPhone,
      })
    );
    navigate('/dashboard');
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-1 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg">
              <Heart className="w-10 h-10 text-primary" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-4xl font-heading font-bold text-white mb-2">
            Complete Your Profile
          </h1>
          <p className="text-white/90 text-lg">
            Let's set up your secure health profile
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-white">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-white">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-white/20" />
        </div>

        {/* Main Card */}
        <Card className="bg-card text-card-foreground border-0 shadow-2xl">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                {currentStep === 1 && (
                  <User className="w-5 h-5 text-primary" strokeWidth={2} />
                )}
                {currentStep === 2 && (
                  <Mail className="w-5 h-5 text-primary" strokeWidth={2} />
                )}
                {currentStep === 3 && (
                  <Heart className="w-5 h-5 text-primary" strokeWidth={2} />
                )}
                {currentStep === 4 && (
                  <Shield className="w-5 h-5 text-primary" strokeWidth={2} />
                )}
              </div>
              <div>
                <CardTitle className="text-foreground">
                  {currentStep === 1 && 'Personal Information'}
                  {currentStep === 2 && 'Contact Details'}
                  {currentStep === 3 && 'Health Profile'}
                  {currentStep === 4 && 'Security & Privacy'}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {currentStep === 1 && 'Tell us about yourself'}
                  {currentStep === 2 && 'How can we reach you?'}
                  {currentStep === 3 && 'Your medical information'}
                  {currentStep === 4 && 'Protect your health data'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* --- Step content remains the same --- */}
            {/* (All JSX inside remains identical to your original code) */}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6">
              {currentStep > 1 ? (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" strokeWidth={2} />
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < totalSteps ? (
                <Button
                  onClick={handleNext}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  className="bg-success text-success-foreground hover:bg-success/90 hover:text-success-foreground"
                >
                  <CheckCircle className="w-4 h-4 mr-2" strokeWidth={2} />
                  Complete Setup
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
