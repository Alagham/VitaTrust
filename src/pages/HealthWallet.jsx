import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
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
  Heart,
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
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
          Health Wallet
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg">
          Manage your VitaTokens and rewards
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Balance */}
        <Card className="bg-gradient-1 text-white border-0 lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white text-2xl">VitaToken Balance</CardTitle>
                <CardDescription className="text-white/80">Your current balance</CardDescription>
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
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
              <ShoppingBag className="w-4 h-4 mr-2" strokeWidth={2} />
              Redeem Tokens
            </Button>
            <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground">
              <Heart className="w-4 h-4 mr-2" strokeWidth={2} />
              Donate to NGO
            </Button>
            <Button variant="outline" className="w-full bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground">
              <Gift className="w-4 h-4 mr-2" strokeWidth={2} />
              View Rewards
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">This Month</CardTitle>
            <TrendingUp className="w-5 h-5 text-success" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">+0</div>
            <Progress value={0} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Start earning tokens</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Data Sharing</CardTitle>
            <Share2 className="w-5 h-5 text-primary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No tokens yet</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Adherence Bonus</CardTitle>
            <Coins className="w-5 h-5 text-secondary" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No bonus yet</p>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Donations</CardTitle>
            <Heart className="w-5 h-5 text-warning" strokeWidth={2} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No donations yet</p>
          </CardContent>
        </Card>
      </div>

      {/* Privacy Settings */}
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Privacy Settings</CardTitle>
          <CardDescription className="text-muted-foreground">
            Control your data sharing preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="anonymous-sharing" className="text-foreground">
                Anonymized Data Sharing
              </Label>
              <p className="text-sm text-muted-foreground">
                Share your health data anonymously for research and earn tokens
              </p>
            </div>
            <Switch
              id="anonymous-sharing"
              checked={anonymousSharing}
              onCheckedChange={setAnonymousSharing}
            />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="research-participation" className="text-foreground">
                Research Participation
              </Label>
              <p className="text-sm text-muted-foreground">
                Participate in approved health research studies
              </p>
            </div>
            <Switch id="research-participation" defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Transactions</CardTitle>
          <CardDescription className="text-muted-foreground">
            Your VitaToken activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Wallet className="w-8 h-8 text-muted-foreground" strokeWidth={2} />
              </div>
              <p className="text-sm text-muted-foreground mb-4">No transactions yet</p>
              <p className="text-xs text-muted-foreground">
                Start earning VitaTokens by sharing health data, maintaining medication adherence, or participating in research
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'earned'
                          ? 'bg-success/10'
                          : transaction.type === 'spent'
                          ? 'bg-warning/10'
                          : 'bg-primary/10'
                      }`}
                    >
                      {transaction.type === 'earned' ? (
                        <ArrowDownRight className="w-5 h-5 text-success" strokeWidth={2} />
                      ) : transaction.type === 'spent' ? (
                        <ArrowUpRight className="w-5 h-5 text-warning" strokeWidth={2} />
                      ) : (
                        <Heart className="w-5 h-5 text-primary" strokeWidth={2} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold ${
                        transaction.type === 'earned'
                          ? 'text-success'
                          : transaction.type === 'spent'
                          ? 'text-warning'
                          : 'text-primary'
                      }`}
                    >
                      {transaction.type === 'earned' ? '+' : '-'}
                      {transaction.amount}
                    </p>
                    <Badge variant="outline" className="text-muted-foreground border-border">
                      {transaction.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Earn More Tokens */}
      <Card className="bg-gradient-2 text-white border-0">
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
            <Badge className="bg-white text-tertiary">+25</Badge>
          </div>
          <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div>
              <p className="font-medium text-white">Share lab results</p>
              <p className="text-sm text-white/80">Anonymized</p>
            </div>
            <Badge className="bg-white text-tertiary">+50</Badge>
          </div>
          <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div>
              <p className="font-medium text-white">Maintain 7-day adherence</p>
              <p className="text-sm text-white/80">Take all medications</p>
            </div>
            <Badge className="bg-white text-tertiary">+100</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
