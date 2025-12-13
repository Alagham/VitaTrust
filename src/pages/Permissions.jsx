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
import { QRCodeCanvas } from 'qrcode.react';

export function Permissions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activePermissions] = useState([]);
  const [pendingRequests] = useState([]);
  const [accessHistory, setAccessHistory] = useState([]);
  const [qrData, setQrData] = useState('');

  // ✅ Generate Access QR Code
  const handleGenerateQR = () => {
    const qrPayload = {
      access_token: crypto.randomUUID(),
      expires_in: '10m',
      timestamp: new Date().toISOString(),
    };

    const qrString = JSON.stringify(qrPayload);
    setQrData(qrString);

    const newEvent = {
      id: Date.now(),
      action: 'Generated Access QR',
      entity: 'Self',
      timestamp: new Date().toLocaleString(),
    };

    setAccessHistory((prev) => [newEvent, ...prev]);
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground tracking-tight">
            Access Permissions
          </h1>
          <p className="text-muted-foreground text-base lg:text-lg mt-2">
            Manage and share your health records securely
          </p>
        </div>

        {/* QR Generator */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              onClick={handleGenerateQR}
              className="bg-primary text-primary-foreground shadow-md hover:shadow-lg transition-all hover:bg-primary/90 hover:scale-[1.02]"
            >
              <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
              Generate Access QR
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent className="bg-popover text-popover-foreground rounded-2xl border border-border shadow-xl">
            <AlertDialogHeader className="space-y-2">
              <AlertDialogTitle className="text-foreground text-lg font-semibold">
                Temporary Access QR
              </AlertDialogTitle>
              <AlertDialogDescription className="text-muted-foreground text-sm leading-relaxed">
                Scan this QR code to grant <span className="font-medium text-foreground">10-minute temporary access</span> to your health records.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <div className="flex flex-col items-center justify-center py-6">
              {qrData ? (
                <>
                  <div className="p-3 bg-muted rounded-xl shadow-inner">
                    <QRCodeCanvas value={qrData} size={200} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 text-center break-all px-3">
                    Token: <span className="font-mono">{JSON.parse(qrData).access_token}</span>
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Generating QR...</p>
              )}
            </div>

            <AlertDialogFooter className="flex justify-end gap-2">
              <AlertDialogCancel className="bg-transparent text-foreground border border-border hover:bg-accent hover:text-accent-foreground transition">
                Close
              </AlertDialogCancel>
              <AlertDialogAction className="bg-primary text-primary-foreground hover:bg-primary/90 transition">
                Done
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Active Permissions
            </CardTitle>
            <Shield className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{activePermissions.length}</div>
            <p className="text-xs text-muted-foreground mt-1">No permissions granted</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Pending Requests
            </CardTitle>
            <AlertCircle className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{pendingRequests.length}</div>
            <p className="text-xs text-muted-foreground mt-1">No pending requests</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Access Events
            </CardTitle>
            <Clock className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{accessHistory.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total logged access events
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Access History */}
      <Card className="border-border shadow-sm hover:shadow-md transition-all">
        <CardHeader>
          <CardTitle className="text-foreground font-semibold">Access History</CardTitle>
          <CardDescription className="text-muted-foreground">
            Record of QR generations or access attempts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {accessHistory.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center shadow-inner">
                <Clock className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                No access events logged yet
              </p>
              <p className="text-xs text-muted-foreground">
                QR generations or provider access will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {accessHistory.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-accent/20 transition"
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
    </div>
  );
}
