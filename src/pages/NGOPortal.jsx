import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Heart, Users, DollarSign, TrendingUp, Target, Activity, CheckCircle, Clock } from 'lucide-react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function NGOPortal() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [campaigns] = useState([
    {
      id: 1,
      name: 'Diabetes Care Program',
      beneficiaries: 150,
      fundsAllocated: 50000,
      fundsUsed: 35000,
      status: 'active',
      startDate: '2024-01-01',
    },
    {
      id: 2,
      name: 'Heart Health Initiative',
      beneficiaries: 200,
      fundsAllocated: 75000,
      fundsUsed: 60000,
      status: 'active',
      startDate: '2023-12-01',
    },
    {
      id: 3,
      name: 'Mental Health Support',
      beneficiaries: 100,
      fundsAllocated: 30000,
      fundsUsed: 28000,
      status: 'active',
      startDate: '2024-01-15',
    },
  ]);

  const impactData = [
    { month: 'Jan', patients: 120, funds: 25000 },
    { month: 'Feb', patients: 180, funds: 35000 },
    { month: 'Mar', patients: 220, funds: 42000 },
    { month: 'Apr', patients: 280, funds: 55000 },
    { month: 'May', patients: 320, funds: 68000 },
    { month: 'Jun', patients: 380, funds: 82000 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          NGO & Donor Portal
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Transparent healthcare funding and impact tracking
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Campaigns</CardTitle>
            <Target className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-xs text-muted-foreground mt-1">
              Supporting 450 patients
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Beneficiaries</CardTitle>
            <Users className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">450</div>
            <p className="text-xs text-muted-foreground mt-1">
              +15% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Funds Allocated</CardTitle>
            <DollarSign className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$155K</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all campaigns
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Impact Score</CardTitle>
            <TrendingUp className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">92%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Transparency rating
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Impact chart + donations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Impact Over Time</CardTitle>
            <CardDescription className="text-muted-foreground">Patients supported and funds distributed</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 18%, 90%)" />
                <XAxis dataKey="month" stroke="hsl(220, 15%, 20%)" />
                <YAxis stroke="hsl(220, 15%, 20%)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(0, 0%, 100%)', 
                    border: '1px solid hsl(210, 18%, 90%)',
                    borderRadius: '8px',
                    color: 'hsl(220, 15%, 20%)'
                  }} 
                />
                <Bar dataKey="patients" fill="hsl(162, 65%, 42%)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="funds" fill="hsl(193, 72%, 32%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Donations</CardTitle>
            <CardDescription className="text-muted-foreground">Latest contributions with blockchain verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-medium text-foreground">Anonymous Donor</p>
                  <p className="text-sm text-muted-foreground">$5,000 - Verified</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">2h ago</p>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-medium text-foreground">Corporate Sponsor</p>
                  <p className="text-sm text-muted-foreground">$10,000 - Verified</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">5h ago</p>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-medium text-foreground">Community Fund</p>
                  <p className="text-sm text-muted-foreground">$2,500 - Processing</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">1d ago</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active campaigns */}
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Active Campaigns</CardTitle>
          <CardDescription className="text-muted-foreground">Healthcare programs with transparent funding</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {campaigns.map((campaign) => {
            const percentageUsed = (campaign.fundsUsed / campaign.fundsAllocated) * 100;
            return (
              <div key={campaign.id} className="p-6 bg-muted rounded-lg space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-primary" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground">{campaign.name}</h3>
                        <Badge className="bg-success text-success-foreground">{campaign.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Started: {campaign.startDate}</p>
                    </div>
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                    View Details
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-card rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                      <span className="text-sm text-muted-foreground">Beneficiaries</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">{campaign.beneficiaries}</p>
                  </div>

                  <div className="p-3 bg-card rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                      <span className="text-sm text-muted-foreground">Allocated</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">${campaign.fundsAllocated.toLocaleString()}</p>
                  </div>

                  <div className="p-3 bg-card rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                      <span className="text-sm text-muted-foreground">Utilized</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">${campaign.fundsUsed.toLocaleString()}</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">Fund Utilization</span>
                    <span className="text-sm font-medium text-foreground">{percentageUsed.toFixed(0)}%</span>
                  </div>
                  <Progress value={percentageUsed} />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Blockchain transparency */}
      <Card className="bg-gradient-1 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white">Blockchain Transparency</CardTitle>
          <CardDescription className="text-white/80">Every transaction is verified and immutable</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            All donations and fund allocations are recorded on the blockchain, ensuring complete transparency and accountability. Donors can track exactly how their contributions are being used.
          </p>
          <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
            View Blockchain Ledger
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
