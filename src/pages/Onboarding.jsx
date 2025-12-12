import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { Switch } from '../components/ui/switch';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Shield,
  Heart,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Key,
} from 'lucide-react';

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
    setFormData((prev) => ({ ...prev, [field]: value }));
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
        dhiId: `DHI-2025-${Math.floor(Math.random() * 999999)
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
    <div className="min-h-screen bg-[#e9f7f2] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1a818b] flex items-center justify-center shadow-lg">
              <Heart className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-4xl font-heading font-bold text-[#1a818b] mb-2">
            Complete Your Profile
          </h1>
          <p className="text-[#2f9f90] text-lg">
            Let's set up your secure health profile
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-[#1a818b]">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-[#1a818b]">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-[#d1ebe7]" />
        </div>

        {/* Main Card */}
        <Card className="bg-white text-card-foreground border-0 shadow-2xl">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#e9f7f2] flex items-center justify-center">
                {currentStep === 1 && <User className="w-5 h-5 text-[#2eb48b]" />}
                {currentStep === 2 && <Mail className="w-5 h-5 text-[#2eb48b]" />}
                {currentStep === 3 && <Heart className="w-5 h-5 text-[#f49d25]" />}
                {currentStep === 4 && <Shield className="w-5 h-5 text-[#25b187]" />}
              </div>
              <div>
                <CardTitle className="text-[#1a1a1a]">
                  {currentStep === 1 && 'Personal Information'}
                  {currentStep === 2 && 'Contact Details'}
                  {currentStep === 3 && 'Health Profile'}
                  {currentStep === 4 && 'Security & Privacy'}
                </CardTitle>
                <CardDescription className="text-[#666]">
                  {currentStep === 1 && 'Tell us about yourself'}
                  {currentStep === 2 && 'How can we reach you?'}
                  {currentStep === 3 && 'Your medical information'}
                  {currentStep === 4 && 'Protect your health data'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      updateFormData('dateOfBirth', e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    onValueChange={(value) => updateFormData('gender', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 2: Contact Details */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateFormData('address', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => updateFormData('country', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Health Profile */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bloodType">Blood Type</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData('bloodType', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select blood type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Allergies</Label>
                  <Textarea
                    placeholder="List any known allergies"
                    value={formData.allergies}
                    onChange={(e) =>
                      updateFormData('allergies', e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label>Chronic Conditions</Label>
                  <Textarea
                    placeholder="List chronic health conditions"
                    value={formData.chronicConditions}
                    onChange={(e) =>
                      updateFormData('chronicConditions', e.target.value)
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Emergency Contact</Label>
                    <Input
                      value={formData.emergencyContact}
                      onChange={(e) =>
                        updateFormData('emergencyContact', e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <Label>Emergency Phone</Label>
                    <Input
                      value={formData.emergencyPhone}
                      onChange={(e) =>
                        updateFormData('emergencyPhone', e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Security & Privacy */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Enable Two-Factor Authentication</Label>
                  <Switch
                    checked={formData.twoFactorAuth}
                    onCheckedChange={(v) => updateFormData('twoFactorAuth', v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Allow Data Sharing with Providers</Label>
                  <Switch
                    checked={formData.dataSharing}
                    onCheckedChange={(v) => updateFormData('dataSharing', v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Participate in Health Research</Label>
                  <Switch
                    checked={formData.researchParticipation}
                    onCheckedChange={(v) =>
                      updateFormData('researchParticipation', v)
                    }
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6">
              {currentStep > 1 ? (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="bg-transparent text-[#1a818b] border border-[#25b187] hover:bg-[#e9f7f2]"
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
                  className="bg-[#25b187] text-white hover:bg-[#1d8f6f]"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  className="bg-[#25b187] text-white hover:bg-[#1d8f6f]"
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
