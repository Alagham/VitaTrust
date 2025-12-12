import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Stethoscope, Users, FileText, Shield, AlertTriangle, Clock, CheckCircle, Search } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function DoctorPortal() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [patients] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      dhiId: 'DHI-2024-001234',
      lastVisit: '2024-01-15',
      condition: 'Diabetes Type 2',
      status: 'stable',
    },
    {
      id: 2,
      name: 'Michael Chen',
      dhiId: 'DHI-2024-001235',
      lastVisit: '2024-01-18',
      condition: 'Hypertension',
      status: 'monitoring',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      dhiId: 'DHI-2024-001236',
      lastVisit: '2024-01-10',
      condition: 'Asthma',
      status: 'stable',
    },
  ]);

  const [recentUpdates] = useState([
    { id: 1, patient: 'Sarah Johnson', action: 'Lab results uploaded', timestamp: '2024-01-18 14:30:00', verified: true },
    { id: 2, patient: 'Michael Chen', action: 'Prescription updated', timestamp: '2024-01-18 10:15:00', verified: true },
    { id: 3, patient: 'Emily Rodriguez', action: 'Consultation notes added', timestamp: '2024-01-17 16:45:00', verified: true },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          Doctor Portal
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Secure patient record management
        </p>
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Patients</CardTitle>
            <Users className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">24</div>
            <p className="text-xs text-muted-foreground mt-1">Under your care</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Records Updated</CardTitle>
            <FileText className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">8</div>
            <p className="text-xs text-muted-foreground mt-1">Today</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Pending Reviews</CardTitle>
            <Clock className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-xs text-muted-foreground mt-1">Require attention</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Verified Records</CardTitle>
            <Shield className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">100%</div>
            <p className="text-xs text-muted-foreground mt-1">Blockchain secured</p>
          </CardContent>
        </Card>
      </div>

      {/* Patient Records Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Search */}
          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Patient Search</CardTitle>
              <CardDescription className="text-muted-foreground">Search by DHI ID or patient name</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={2} />
                  <Input placeholder="Enter DHI ID or patient name..." className="pl-10 bg-background text-foreground border-border" />
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* My Patients */}
          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground">My Patients</CardTitle>
              <CardDescription className="text-muted-foreground">Patients under your care</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {patients.map((patient) => (
                <div key={patient.id} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-muted rounded-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="w-6 h-6 text-primary" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-foreground">{patient.name}</p>
                        <Badge className={patient.status === 'stable' ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'}>
                          {patient.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">DHI: {patient.dhiId}</p>
                      <p className="text-sm text-muted-foreground">{patient.condition}</p>
                      <p className="text-xs text-muted-foreground mt-1">Last visit: {patient.lastVisit}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                      View Records
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
                      Update
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Update Patient Record */}
          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Update Patient Record</CardTitle>
              <CardDescription className="text-muted-foreground">Add new information to patient records</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="patient-select" className="text-foreground">Select Patient</Label>
                <Select>
                  <SelectTrigger id="patient-select" className="bg-background text-foreground border-border">
                    <SelectValue placeholder="Choose a patient" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.dhiId} className="text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                        {patient.name} - {patient.dhiId}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="record-type" className="text-foreground">Record Type</Label>
                <Select>
                  <SelectTrigger id="record-type" className="bg-background text-foreground border-border">
                    <SelectValue placeholder="Select record type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="consultation">Consultation Notes</SelectItem>
                    <SelectItem value="prescription">Prescription</SelectItem>
                    <SelectItem value="lab-results">Lab Results</SelectItem>
                    <SelectItem value="diagnosis">Diagnosis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="record-notes" className="text-foreground">Notes</Label>
                <Textarea id="record-notes" placeholder="Enter detailed notes..." className="min-h-32 bg-background text-foreground border-border" />
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                <CheckCircle className="w-4 h-4 mr-2" strokeWidth={2} />
                Save & Verify on Blockchain
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Updates */}
          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Updates</CardTitle>
              <CardDescription className="text-muted-foreground">Latest record changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentUpdates.map((update) => (
                <div key={update.id} className="p-3 bg-muted rounded-lg">
                  <div className="flex items-start gap-2 mb-2">
                    <Shield className="w-4 h-4 text-success mt-0.5" strokeWidth={2} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{update.action}</p>
                      <p className="text-xs text-muted-foreground">{update.patient}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{update.timestamp}</p>
                    {update.verified && <Badge className="bg-success text-success-foreground">Verified</Badge>}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Emergency Access */}
          <Card className="bg-warning/10 border-warning/20 text-card-foreground">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" strokeWidth={2} />
                Emergency Access
              </CardTitle>
              <CardDescription className="text-foreground/80">Break-glass protocol</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground mb-4">
                In emergency situations, you can access patient records without prior permission. This action will be logged on the blockchain.
              </p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="w-full bg-warning text-warning-foreground hover:bg-warning/90 hover:text-warning-foreground">
                    <AlertTriangle className="w-4 h-4 mr-2" strokeWidth={2} />
                    Emergency Access
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-popover text-popover-foreground">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-foreground">Emergency Access Protocol</AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                      This action will grant you immediate access to patient records. All emergency access is logged and audited on the blockchain. Are you sure you want to proceed?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-warning text-warning-foreground hover:bg-warning/90 hover:text-warning-foreground">
                      Confirm Emergency Access
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>

          {/* DHI Verification */}
          <Card className="bg-gradient-1 text-white border-0">
            <CardHeader>
              <CardTitle className="text-white">DHI Verification</CardTitle>
              <CardDescription className="text-white/80">Decentralized Health ID system</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/90 mb-4">
                All patient records are linked to their unique DHI, ensuring portable and secure medical identity across healthcare providers.
              </p>
              <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
                Verify DHI
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
