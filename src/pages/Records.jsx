import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { FileText, Download, Eye, Lock, Calendar, User, Building, Shield, QrCode } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

export function Records() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [records] = useState([]);
  const [auditLog] = useState([]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
            Health Records
          </h1>
          <p className="text-muted-foreground text-base lg:text-lg mt-2">
            Secure, encrypted health records on blockchain
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground">
            <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
            Generate QR
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
            <Download className="w-4 h-4 mr-2" strokeWidth={2} />
            Export All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Records</CardTitle>
            <FileText className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              No records yet
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Access</CardTitle>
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
            <CardTitle className="text-sm font-medium text-foreground">Blockchain Verified</CardTitle>
            <Lock className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Start adding records
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Records</CardTitle>
          <CardDescription className="text-muted-foreground">Your latest health records</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <FileText className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-4">No health records yet</p>
              <p className="text-xs text-muted-foreground mb-4">
                Upload your medical records or connect with healthcare providers to get started
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                Upload Record
              </Button>
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full">
              {records.map((record) => (
                <AccordionItem key={record.id} value={`record-${record.id}`} className="border-border">
                  <AccordionTrigger className="hover:no-underline text-foreground">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" strokeWidth={2} />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-medium text-foreground">{record.type}</p>
                        <p className="text-sm text-muted-foreground">{record.date}</p>
                      </div>
                      <Badge className="bg-success text-success-foreground">
                        {record.status}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pl-14 pr-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                          <span className="text-sm text-foreground">{record.hospital}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                          <span className="text-sm text-foreground">{record.doctor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                          <span className="text-sm text-foreground">{record.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                          <span className="text-sm text-foreground">Encrypted</span>
                        </div>
                      </div>

                      <Separator className="bg-border" />

                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Blockchain Hash</p>
                        <code className="text-xs bg-muted p-2 rounded block overflow-x-auto text-foreground">
                          {record.blockchainHash}
                        </code>
                      </div>

                      <div className="flex gap-3">
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                          <Eye className="w-4 h-4 mr-2" strokeWidth={2} />
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
                        >
                          <Download className="w-4 h-4 mr-2" strokeWidth={2} />
                          Download
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Blockchain Audit Trail</CardTitle>
          <CardDescription className="text-muted-foreground">Immutable access and modification history</CardDescription>
        </CardHeader>
        <CardContent>
          {auditLog.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Shield className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground">No activity yet</p>
              <p className="text-xs text-muted-foreground mt-2">
                All access and modifications will be logged here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {auditLog.map((log, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    {log.verified ? (
                      <Shield className="w-4 h-4 text-success" strokeWidth={2} />
                    ) : (
                      <Lock className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-foreground">{log.action}</p>
                      <Badge variant="outline" className="text-muted-foreground border-border">
                        {log.verified ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.user}</p>
                    <p className="text-xs text-muted-foreground mt-1">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-gradient-1 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white">Access Permissions</CardTitle>
          <CardDescription className="text-white/80">
            Manage who can view your records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            Control who has access to your health records with blockchain-verified permissions.
          </p>
          <Link to="/permissions">
            <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
              Manage Permissions
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
