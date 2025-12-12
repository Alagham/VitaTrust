import { useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  TrendingUp,
  Users,
  Activity,
  Heart,
  Pill,
  FileText,
} from "lucide-react";

export function Analytics() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const adherenceData = [
    { month: "Jan", rate: 88 },
    { month: "Feb", rate: 90 },
    { month: "Mar", rate: 92 },
    { month: "Apr", rate: 91 },
    { month: "May", rate: 93 },
    { month: "Jun", rate: 94 },
  ];

  const recordsData = [
    { type: "Lab Results", count: 45 },
    { type: "Prescriptions", count: 32 },
    { type: "Consultations", count: 28 },
    { type: "Diagnoses", count: 15 },
  ];

  const healthMetrics = [
    { name: "Blood Pressure", value: 35, color: "hsl(162, 65%, 42%)" },
    { name: "Blood Sugar", value: 25, color: "hsl(193, 72%, 32%)" },
    { name: "Heart Rate", value: 20, color: "hsl(250, 50%, 70%)" },
    { name: "Weight", value: 20, color: "hsl(35, 90%, 55%)" },
  ];

  const tokenActivity = [
    { month: "Jan", earned: 120, spent: 30 },
    { month: "Feb", earned: 150, spent: 45 },
    { month: "Mar", earned: 180, spent: 60 },
    { month: "Apr", earned: 200, spent: 50 },
    { month: "May", earned: 220, spent: 70 },
    { month: "Jun", earned: 250, spent: 80 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          Analytics Dashboard
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Comprehensive health and system insights
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Adherence */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Adherence Rate
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0%</div>
            <p className="text-xs text-muted-foreground mt-1">No data yet</p>
          </CardContent>
        </Card>

        {/* Records */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Your Records
            </CardTitle>
            <FileText className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No records yet
            </p>
          </CardContent>
        </Card>

        {/* Tokens */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              VitaTokens
            </CardTitle>
            <Activity className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              Start earning tokens
            </p>
          </CardContent>
        </Card>

        {/* Insights */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Health Insights
            </CardTitle>
            <Users className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No insights yet
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medication Adherence */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Medication Adherence Trend
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Track your medication adherence over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                No adherence data yet
              </p>
              <p className="text-xs text-muted-foreground">
                Start tracking your medications to see trends
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Records Distribution */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Record Types Distribution
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Your health records by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                No records yet
              </p>
              <p className="text-xs text-muted-foreground">
                Upload health records to see distribution
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health metrics + token activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Health Metrics */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Health Metrics Tracking</CardTitle>
            <CardDescription className="text-muted-foreground">
              Track your vital health parameters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                No metrics tracked yet
              </p>
              <p className="text-xs text-muted-foreground">
                Start logging health metrics to see insights
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Token Activity */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">VitaToken Activity</CardTitle>
            <CardDescription className="text-muted-foreground">
              Your token earnings and spending
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                No token activity yet
              </p>
              <p className="text-xs text-muted-foreground">
                Earn tokens by sharing data and maintaining adherence
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health Journey Footer */}
      <Card className="bg-gradient-1 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white">Your Health Journey</CardTitle>
          <CardDescription className="text-white/80">
            Track your progress over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            As you add health data, medications, and records, you'll see comprehensive
            analytics and insights here. VitaTrust helps you understand your health
            trends and make informed decisions.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">0</p>
              <p className="text-xs text-white/80 mt-1">Records</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">0</p>
              <p className="text-xs text-white/80 mt-1">Medications</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">0</p>
              <p className="text-xs text-white/80 mt-1">Tokens</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
