import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Shield, Building, User, Clock, QrCode, XCircle, CheckCircle, AlertCircle } from 'lucide-react';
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

export function Permissions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activePermissions] = useState([]);
  const [pendingRequests] = useState([]);
  const [accessHistory] = useState([]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
            Access Permissions
          </h1>
          <p className="text-muted-foreground text-base lg:text-lg mt-2">
            Manage who can access your health records
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
          <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
          Generate Access QR
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Permissions</CardTitle>
            <Shield className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No permissions granted
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Pending Requests</CardTitle>
            <AlertCircle className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No pending requests
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Access Events</CardTitle>
            <Clock className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No activity yet
            </p>
          </CardContent>
        </Card>
      </div>

      {pendingRequests.length > 0 && (
        <Card className="bg-warning/10 border-warning/20 text-card-foreground">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning" strokeWidth={2} />
              Pending Access Requests
            </CardTitle>
            <CardDescription className="text-foreground/80">Review and approve access requests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-card rounded-lg border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Building className="w-6 h-6 text-primary" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{request.name}</p>
                    <p className="text-sm text-muted-foreground">Requested by: {request.requestedBy}</p>
                    <p className="text-sm text-muted-foreground">Reason: {request.reason}</p>
                    <p className="text-xs text-muted-foreground mt-1">{request.requestDate}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90 hover:text-success-foreground">
                    <CheckCircle className="w-4 h-4 mr-2" strokeWidth={2} />
                    Approve
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
                    <XCircle className="w-4 h-4 mr-2" strokeWidth={2} />
                    Deny
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Active Permissions</CardTitle>
          <CardDescription className="text-muted-foreground">Organizations with access to your records</CardDescription>
        </CardHeader>
        <CardContent>
          {activePermissions.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Shield className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-4">No active permissions</p>
              <p className="text-xs text-muted-foreground mb-4">
                Grant access to healthcare providers when you visit them or share your records
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
                Generate Access QR
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {activePermissions.map((permission) => (
                <div
                  key={permission.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-muted rounded-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {permission.type === 'Hospital' ? (
                        <Building className="w-6 h-6 text-primary" strokeWidth={2} />
                      ) : (
                        <User className="w-6 h-6 text-secondary" strokeWidth={2} />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-foreground">{permission.name}</p>
                        <Badge variant="outline" className="text-muted-foreground border-border">
                          {permission.type}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" strokeWidth={2} />
                          <span>Granted: {permission.grantedDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" strokeWidth={2} />
                          <span>Expires: {permission.expiryDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="w-3 h-3" strokeWidth={2} />
                          <span>{permission.accessLevel}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
                      Edit
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          Revoke
                        </Button>
                      </AlertDialogTrigger>

                      <AlertDialogContent className="bg-popover text-popover-foreground">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-foreground">
                            Revoke Access Permission
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-muted-foreground">
                            Are you sure you want to revoke access for {permission.name}? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:text-destructive-foreground">
                            Revoke Access
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Access History</CardTitle>
          <CardDescription className="text-muted-foreground">Recent access to your health records</CardDescription>
        </CardHeader>
        <CardContent>
          {accessHistory.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Clock className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground">No access history</p>
              <p className="text-xs text-muted-foreground mt-2">
                All access to your records will be logged here with blockchain verification
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {accessHistory.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-primary" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{event.action}</p>
                      <p className="text-xs text-muted-foreground">{event.entity}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{event.timestamp}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-gradient-1 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white">Generate Time-Limited Access</CardTitle>
          <CardDescription className="text-white/80">Create a QR code for temporary access</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            Generate a secure QR code that grants temporary access to your health records.
            Perfect for emergency situations or one-time consultations.
          </p>
          <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
            <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
            Generate QR Code
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
