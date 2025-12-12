import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { User, Bell, Shield, Palette, Globe, Key, Mail, Phone } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function Settings() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [medicationReminders, setMedicationReminders] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          Settings
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card text-card-foreground border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <User className="w-5 h-5" strokeWidth={2} />
              Profile Information
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Update your personal details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {(() => {
                    const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                    const name = userData.name || 'User';
                    return name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()
                      .slice(0, 2);
                  })()}
                </AvatarFallback>
              </Avatar>

              <div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                  Change Photo
                </Button>
                <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>

            <Separator className="bg-border" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name" className="text-foreground">First Name</Label>
                <Input
                  id="first-name"
                  defaultValue={(() => {
                    const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                    return userData.name ? userData.name.split(' ')[0] : '';
                  })()}
                  className="bg-background text-foreground border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="last-name" className="text-foreground">Last Name</Label>
                <Input
                  id="last-name"
                  defaultValue={(() => {
                    const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                    return userData.name ? userData.name.split(' ')[1] : '';
                  })()}
                  className="bg-background text-foreground border-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                <Mail className="w-4 h-4" strokeWidth={2} />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                defaultValue={(() => {
                  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                  return userData.email || '';
                })()}
                className="bg-background text-foreground border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground flex items-center gap-2">
                <Phone className="w-4 h-4" strokeWidth={2} />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                defaultValue={(() => {
                  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                  return userData.phone || '';
                })()}
                className="bg-background text-foreground border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dhi-id" className="text-foreground">Decentralized Health ID</Label>
              <Input
                id="dhi-id"
                defaultValue={(() => {
                  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                  return userData.dhiId || '';
                })()}
                disabled
                className="bg-muted text-muted-foreground border-border"
              />
              <p className="text-xs text-muted-foreground">
                Your unique health identifier on the blockchain
              </p>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Globe className="w-5 h-5" strokeWidth={2} />
                Language & Region
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language" className="text-foreground">Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger id="language" className="bg-background text-foreground border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone" className="text-foreground">Timezone</Label>
                <Select defaultValue="est">
                  <SelectTrigger id="timezone" className="bg-background text-foreground border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="est">Eastern Time (ET)</SelectItem>
                    <SelectItem value="cst">Central Time (CT)</SelectItem>
                    <SelectItem value="pst">Pacific Time (PT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card text-card-foreground border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Palette className="w-5 h-5" strokeWidth={2} />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme" className="text-foreground">Theme</Label>
                <Select defaultValue="light">
                  <SelectTrigger id="theme" className="bg-background text-foreground border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Bell className="w-5 h-5" strokeWidth={2} />
            Notifications
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage how you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="email-notifications" className="text-foreground">
                Email Notifications
              </Label>
              <p className="text-sm text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch
              id="email-notifications"
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>

          <Separator className="bg-border" />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="push-notifications" className="text-foreground">
                Push Notifications
              </Label>
              <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>
            </div>
            <Switch
              id="push-notifications"
              checked={pushNotifications}
              onCheckedChange={setPushNotifications}
            />
          </div>

          <Separator className="bg-border" />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="medication-reminders" className="text-foreground">
                Medication Reminders
              </Label>
              <p className="text-sm text-muted-foreground">Get reminders for your medications</p>
            </div>
            <Switch
              id="medication-reminders"
              checked={medicationReminders}
              onCheckedChange={setMedicationReminders}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5" strokeWidth={2} />
            Security
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage your security settings
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="two-factor" className="text-foreground flex items-center gap-2">
                <Key className="w-4 h-4" strokeWidth={2} />
                Two-Factor Authentication
              </Label>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Switch
              id="two-factor"
              checked={twoFactorAuth}
              onCheckedChange={setTwoFactorAuth}
            />
          </div>

          <Separator className="bg-border" />

          <div className="space-y-4">
            <div>
              <Label className="text-foreground">Change Password</Label>
              <p className="text-sm text-muted-foreground mb-3">
                Update your password regularly for security
              </p>
              <Button
                variant="outline"
                className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                Change Password
              </Button>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="space-y-4">
            <div>
              <Label className="text-foreground">Active Sessions</Label>
              <p className="text-sm text-muted-foreground mb-3">
                Manage your active sessions across devices
              </p>
              <Button
                variant="outline"
                className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                View Sessions
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-1 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white">Blockchain Wallet</CardTitle>
          <CardDescription className="text-white/80">
            Your decentralized identity
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-white/90 mb-4">
            Your health data and VitaTokens are secured on the blockchain. Manage your wallet and view transaction history.
          </p>
          <Button className="bg-white text-primary hover:bg-white/90 hover:text-primary">
            View Wallet Details
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
