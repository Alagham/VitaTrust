import { useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import {
  Shield,
  Pill,
  Wallet,
  Bot,
  Activity,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
  const userName = userData.name?.split(' ')[0] || 'User';

  return (
    <div className="min-h-screen bg-[#f9fafb] px-6 py-10 space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col gap-2 text-center lg:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1a818b]">
          Welcome back, {userName}
        </h1>
        <p className="text-[#4b5563] text-base lg:text-lg">
          Here’s your current VitaTrust health overview
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Permissions */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Active Permissions
            </CardTitle>
            <Shield className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No permissions yet</p>
          </CardContent>
        </Card>

        {/* Medication Adherence */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Medication Adherence
            </CardTitle>
            <Pill className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0%</div>
            <Progress value={0} className="mt-2 bg-[#e5e7eb]" />
          </CardContent>
        </Card>

        {/* Health Wallet */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Health Wallet
            </CardTitle>
            <Wallet className="w-5 h-5 text-[#1a818b]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">VitaTokens available</p>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              AI Insights
            </CardTitle>
            <Bot className="w-5 h-5 text-[#0b5563]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No insights yet</p>
          </CardContent>
        </Card>
      </div>

      {/* Middle Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medication Schedule */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="text-[#111827]">Medication Schedule</CardTitle>
            <CardDescription className="text-[#6b7280]">
              Today’s medications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f3f4f6] mx-auto mb-4 flex items-center justify-center">
                <Pill className="w-8 h-8 text-[#9ca3af]" strokeWidth={2} />
              </div>
              <p className="text-sm text-[#6b7280] mb-4">
                No medications scheduled yet
              </p>
              <Button
                size="sm"
                className="bg-[#25b187] text-white hover:bg-[#1d8f6f]"
              >
                Set Up Reminders
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="text-[#111827]">Recent Activity</CardTitle>
            <CardDescription className="text-[#6b7280]">
              Your health data activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f3f4f6] mx-auto mb-4 flex items-center justify-center">
                <Activity className="w-8 h-8 text-[#9ca3af]" strokeWidth={2} />
              </div>
              <p className="text-sm text-[#6b7280] mb-4">No activity yet</p>
              <p className="text-xs text-[#9ca3af]">
                Start by uploading your health records or connecting with
                providers
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI and Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Care Assistant */}
        <Card className="bg-gradient-to-br from-[#25b187] to-[#1a818b] text-white border-0 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
          <CardHeader>
            <CardTitle className="text-white">AI Care Assistant</CardTitle>
            <CardDescription className="text-white/80">
              Get personalized health insights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-white/90 mb-4">
              Set up your AI assistant to receive personalized care guidance,
              medication reminders, and progress updates.
            </p>
            <Button className="bg-white text-[#1a818b] hover:bg-white/90">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
            </Button>
          </CardContent>
        </Card>

        {/* Appointments */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="text-[#111827]">
              Upcoming Appointments
            </CardTitle>
            <CardDescription className="text-[#6b7280]">
              Your scheduled visits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Calendar
                className="w-12 h-12 text-[#9ca3af] mx-auto mb-3"
                strokeWidth={2}
              />
              <p className="text-sm text-[#6b7280]">
                No appointments scheduled
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Data Sharing */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="text-[#111827]">Data Sharing Status</CardTitle>
            <CardDescription className="text-[#6b7280]">
              Your privacy controls
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#374151]">Anonymized sharing</span>
              <Badge
                variant="outline"
                className="text-[#6b7280] border border-[#d1d5db]"
              >
                Not set
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#374151]">
                Research participation
              </span>
              <Badge
                variant="outline"
                className="text-[#6b7280] border border-[#d1d5db]"
              >
                Not set
              </Badge>
            </div>
            <Button
              variant="outline"
              className="w-full bg-transparent text-[#1a818b] border border-[#1a818b] hover:bg-[#25b187] hover:text-white transition-all"
            >
              Configure Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
