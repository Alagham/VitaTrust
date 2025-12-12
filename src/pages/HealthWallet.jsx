import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import {
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Gift,
  Share2,
  Coins,
  ShoppingBag,
  Heart
} from 'lucide-react';

export function HealthWallet() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [anonymousSharing, setAnonymousSharing] = useState(true);
  const [transactions] = useState([]);

  const totalEarned = 0;
  const totalSpent = 0;

  return (
    <div className="min-h-screen bg-[#f9fafb] px-6 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1a818b]">
          Health Wallet
        </h1>
        <p className="text-[#4b5563] text-base lg:text-lg">
          Manage your VitaTokens and rewards
        </p>
      </div>

      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Summary */}
        <Card className="bg-gradient-to-br from-[#25b187] to-[#1a818b] text-white border-0 shadow-xl rounded-2xl lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white text-2xl">
                  VitaToken Balance
                </CardTitle>
                <CardDescription className="text-white/80">
                  Your current balance
                </CardDescription>
              </div>
              <Wallet className="w-12 h-12 text-white/80" strokeWidth={1.5} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-white mb-6">0</div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-white/80 mb-1">Total Earned</p>
                <p className="text-2xl font-bold text-white">{totalEarned}</p>
              </div>
              <div>
                <p className="text-sm text-white/80 mb-1">Total Spent</p>
                <p className="text-2xl font-bold text-white">{totalSpent}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="text-[#111827]">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full bg-[#25b187] text-white hover:bg-[#1d8f6f] rounded-lg">
              <ShoppingBag className="w-4 h-4 mr-2" strokeWidth={2} />
              Redeem Tokens
            </Button>
            <Button className="w-full bg-[#1a818b] text-white hover:bg-[#166d75] rounded-lg">
              <Heart className="w-4 h-4 mr-2" strokeWidth={2} />
              Donate to NGO
            </Button>
            <Button
              variant="outline"
              className="w-full bg-transparent text-[#1a818b] border border-[#25b187]/30 hover:bg-[#e6f8f5]"
            >
              <Gift className="w-4 h-4 mr-2" strokeWidth={2} />
              View Rewards
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              This Month
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">+0</div>
            <Progress value={0} className="mt-2" />
            <p className="text-xs text-[#6b7280] mt-2">
              Start earning tokens
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Data Sharing
            </CardTitle>
            <Share2 className="w-5 h-5 text-[#1a818b]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No tokens yet</p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Adherence Bonus
            </CardTitle>
            <Coins className="w-5 h-5 text-[#25b187]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No bonus yet</p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Donations
            </CardTitle>
            <Heart className="w-5 h-5 text-[#eab308]" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No donations yet</p>
          </CardContent>
        </Card>
      </div>

      {/* Privacy Settings */}
      <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
        <CardHeader>
          <CardTitle className="text-[#111827]">Privacy Settings</CardTitle>
          <CardDescription className="text-[#6b7280]">
            Control your data sharing preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="anonymous-sharing" className="text-[#111827]">
                Anonymized Data Sharing
              </Label>
              <p className="text-sm text-[#6b7280]">
                Share your health data anonymously for research and earn tokens
              </p>
            </div>
            <Switch
              id="anonymous-sharing"
              checked={anonymousSharing}
              onCheckedChange={setAnonymousSharing}
            />
          </div>
          <Separator className="bg-[#e5e7eb]" />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="research-participation" className="text-[#111827]">
                Research Participation
              </Label>
              <p className="text-sm text-[#6b7280]">
                Participate in approved health research studies
              </p>
            </div>
            <Switch id="research-participation" defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="text-[#111827]">Recent Transactions</CardTitle>
          <CardDescription className="text-[#6b7280]">
            Your VitaToken activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f3f4f6] mx-auto mb-4 flex items-center justify-center">
                <Wallet className="w-8 h-8 text-[#9ca3af]" strokeWidth={2} />
              </div>
              <p className="text-sm text-[#6b7280] mb-4">No transactions yet</p>
              <p className="text-xs text-[#9ca3af]">
                Start earning VitaTokens by sharing data, staying adherent, or
                joining research.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-4 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        t.type === 'earned'
                          ? 'bg-[#25b187]/10'
                          : t.type === 'spent'
                          ? 'bg-[#eab308]/10'
                          : 'bg-[#1a818b]/10'
                      }`}
                    >
                      {t.type === 'earned' ? (
                        <ArrowDownRight
                          className="w-5 h-5 text-[#25b187]"
                          strokeWidth={2}
                        />
                      ) : t.type === 'spent' ? (
                        <ArrowUpRight
                          className="w-5 h-5 text-[#eab308]"
                          strokeWidth={2}
                        />
                      ) : (
                        <Heart
                          className="w-5 h-5 text-[#1a818b]"
                          strokeWidth={2}
                        />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-[#111827]">
                        {t.description}
                      </p>
                      <p className="text-sm text-[#6b7280]">{t.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold ${
                        t.type === 'earned'
                          ? 'text-[#25b187]'
                          : t.type === 'spent'
                          ? 'text-[#eab308]'
                          : 'text-[#1a818b]'
                      }`}
                    >
                      {t.type === 'earned' ? '+' : '-'}
                      {t.amount}
                    </p>
                    <Badge
                      variant="outline"
                      className="text-[#6b7280] border border-[#e5e7eb]"
                    >
                      {t.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Earn More Tokens */}
      <Card className="bg-gradient-to-br from-[#25b187] to-[#1a818b] text-white border-0 rounded-2xl shadow-xl">
        <CardHeader>
          <CardTitle className="text-white">Earn More Tokens</CardTitle>
          <CardDescription className="text-white/80">
            Complete these actions to earn VitaTokens
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div>
              <p className="font-medium text-white">Complete health survey</p>
              <p className="text-sm text-white/80">5 minutes</p>
            </div>
            <Badge className="bg-white text-[#1a818b]">+25</Badge>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div>
              <p className="font-medium text-white">Share lab results</p>
              <p className="text-sm text-white/80">Anonymized</p>
            </div>
            <Badge className="bg-white text-[#1a818b]">+50</Badge>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div>
              <p className="font-medium text-white">Maintain 7-day adherence</p>
              <p className="text-sm text-white/80">Take all medications</p>
            </div>
            <Badge className="bg-white text-[#1a818b]">+100</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
