import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Shield, Pill, Wallet, Bot, Activity, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
  const userName = userData.name?.split(' ')[0] || 'User';

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          Welcome back, {userName}
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Your health dashboard overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Permissions</CardTitle>
            <Shield className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No permissions yet</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Medication Adherence</CardTitle>
            <Pill className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0%</div>
            <Progress value={0} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Health Wallet</CardTitle>
            <Wallet className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">VitaTokens available</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">AI Insights</CardTitle>
            <Bot className="w-5 h-5 text-tertiary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No insights yet</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Medication Schedule</CardTitle>
            <CardDescription className="text-muted-foreground">Today's medications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Pill className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-4">No medications scheduled yet</p>
              <Link to="/ai-assistant">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                  Set Up Reminders
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
            <CardDescription className="text-muted-foreground">Your health data activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Activity className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-4">No activity yet</p>
              <p className="text-xs text-muted-foreground">
                Start by uploading your health records or connecting with healthcare providers
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-1 text-white border-0">
          <CardHeader>
            <CardTitle className="text-white">AI Care Assistant</CardTitle>
            <CardDescription className="text-white/80">Get personalized health insights</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-white/90 mb-4">
              Set up your AI assistant to get medication reminders and personalized health recommendations.
            </p>
            <Link to="/ai-assistant">
              <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Upcoming Appointments</CardTitle>
            <CardDescription className="text-muted-foreground">Your scheduled visits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" strokeWidth={2} />
              <p className="text-sm text-muted-foreground">No appointments scheduled</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Data Sharing Status</CardTitle>
            <CardDescription className="text-muted-foreground">Your privacy controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Anonymized sharing</span>
              <Badge variant="outline" className="text-muted-foreground border-border">Not set</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Research participation</span>
              <Badge variant="outline" className="text-muted-foreground border-border">Not set</Badge>
            </div>
            <Link to="/settings">
              <Button variant="outline" className="w-full bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
                Configure Settings
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
