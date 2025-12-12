import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import {
  FileText,
  Download,
  Eye,
  Lock,
  Calendar,
  User,
  Building,
  Shield,
  QrCode
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../components/ui/accordion';

export function Records() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [records] = useState([]);
  const [auditLog] = useState([]);

  return (
    <div className="min-h-screen bg-[#f9fafb] px-6 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#1a818b]">
            Health Records
          </h1>
          <p className="text-[#4b5563] text-base lg:text-lg mt-2">
            Secure, encrypted health records on blockchain
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button className="bg-[#1a818b] text-white hover:bg-[#166d74]">
            <QrCode className="w-4 h-4 mr-2" strokeWidth={2} />
            Generate QR
          </Button>
          <Button className="bg-[#25b187] text-white hover:bg-[#1d8f6f]">
            <Download className="w-4 h-4 mr-2" strokeWidth={2} />
            Export All
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Records */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Total Records
            </CardTitle>
            <FileText className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No records yet</p>
          </CardContent>
        </Card>

        {/* Active Access */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Active Access
            </CardTitle>
            <Shield className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">
              No permissions granted
            </p>
          </CardContent>
        </Card>

        {/* Blockchain Verified */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Blockchain Verified
            </CardTitle>
            <Lock className="w-5 h-5 text-[#1a818b]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0%</div>
            <p className="text-xs text-[#6b7280] mt-1">Start adding records</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Records */}
      <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
        <CardHeader>
          <CardTitle className="text-[#111827]">Recent Records</CardTitle>
          <CardDescription className="text-[#6b7280]">
            Your latest health records
          </CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f3f4f6] mx-auto mb-4 flex items-center justify-center">
                <FileText className="w-8 h-8 text-[#9ca3af]" strokeWidth={2} />
              </div>
              <p className="text-sm text-[#6b7280] mb-3">
                No health records yet
              </p>
              <p className="text-xs text-[#9ca3af] mb-6">
                Upload your medical records or connect with healthcare providers
                to get started.
              </p>
              <Button className="bg-[#25b187] text-white hover:bg-[#1d8f6f]">
                Upload Record
              </Button>
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full">
              {records.map((record) => (
                <AccordionItem
                  key={record.id}
                  value={`record-${record.id}`}
                  className="border-[#e5e7eb]"
                >
                  <AccordionTrigger className="hover:no-underline text-[#111827]">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-[#25b187]/10 flex items-center justify-center">
                        <FileText
                          className="w-5 h-5 text-[#25b187]"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-medium text-[#111827]">
                          {record.type}
                        </p>
                        <p className="text-sm text-[#6b7280]">{record.date}</p>
                      </div>
                      <Badge className="bg-[#25b187] text-white">
                        {record.status}
                      </Badge>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent>
                    <div className="pl-14 pr-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <Building
                            className="w-4 h-4 text-[#9ca3af]"
                            strokeWidth={2}
                          />
                          <span className="text-sm text-[#374151]">
                            {record.hospital}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User
                            className="w-4 h-4 text-[#9ca3af]"
                            strokeWidth={2}
                          />
                          <span className="text-sm text-[#374151]">
                            {record.doctor}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar
                            className="w-4 h-4 text-[#9ca3af]"
                            strokeWidth={2}
                          />
                          <span className="text-sm text-[#374151]">
                            {record.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Lock
                            className="w-4 h-4 text-[#9ca3af]"
                            strokeWidth={2}
                          />
                          <span className="text-sm text-[#374151]">
                            Encrypted
                          </span>
                        </div>
                      </div>

                      <Separator className="bg-[#e5e7eb]" />

                      <div>
                        <p className="text-sm font-medium text-[#111827] mb-2">
                          Blockchain Hash
                        </p>
                        <code className="text-xs bg-[#f3f4f6] p-2 rounded block overflow-x-auto text-[#374151]">
                          {record.blockchainHash}
                        </code>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          size="sm"
                          className="bg-[#25b187] text-white hover:bg-[#1d8f6f]"
                        >
                          <Eye className="w-4 h-4 mr-2" strokeWidth={2} />
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent text-[#1a818b] border border-[#1a818b] hover:bg-[#25b187] hover:text-white"
                        >
                          <Download
                            className="w-4 h-4 mr-2"
                            strokeWidth={2}
                          />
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

      {/* Blockchain Audit Trail */}
      <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
        <CardHeader>
          <CardTitle className="text-[#111827]">Blockchain Audit Trail</CardTitle>
          <CardDescription className="text-[#6b7280]">
            Immutable access and modification history
          </CardDescription>
        </CardHeader>
        <CardContent>
          {auditLog.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f3f4f6] mx-auto mb-4 flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#9ca3af]" strokeWidth={2} />
              </div>
              <p className="text-sm text-[#6b7280] mb-1">No activity yet</p>
              <p className="text-xs text-[#9ca3af]">
                All access and modifications will be logged here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {auditLog.map((log, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-[#f3f4f6] rounded-lg"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25b187]/10 flex items-center justify-center flex-shrink-0">
                    {log.verified ? (
                      <Shield className="w-4 h-4 text-[#25b187]" strokeWidth={2} />
                    ) : (
                      <Lock className="w-4 h-4 text-[#9ca3af]" strokeWidth={2} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-[#111827]">{log.action}</p>
                      <Badge
                        variant="outline"
                        className="text-[#6b7280] border border-[#d1d5db]"
                      >
                        {log.verified ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#6b7280]">{log.user}</p>
                    <p className="text-xs text-[#9ca3af] mt-1">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Access Permissions CTA */}
      <Card className="bg-gradient-to-br from-[#25b187] to-[#1a818b] text-white border-0 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
        <CardHeader>
          <CardTitle className="text-white">Access Permissions</CardTitle>
          <CardDescription className="text-white/80">
            Manage who can view your records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            Control who has access to your health records with blockchain-verified
            permissions.
          </p>
          <Button className="bg-white text-[#1a818b] hover:bg-white/90">
            Manage Permissions
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
