import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Bot,
  Wallet,
  Shield,
  Heart,
  Stethoscope,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { ScrollArea } from '../components/ui/scroll-area';

const navigationItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/records', label: 'Records', icon: FileText },
  { path: '/ai-assistant', label: 'AI Assistant', icon: Bot },
  { path: '/health-wallet', label: 'Health Wallet', icon: Wallet },
  { path: '/permissions', label: 'Permissions', icon: Shield },
  { path: '/ngo-portal', label: 'NGO Portal', icon: Heart },
  { path: '/doctor-portal', label: 'Doctor Portal', icon: Stethoscope },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 }
];

const bottomItems = [
  { path: '/settings', label: 'Settings', icon: Settings }
];

export function Sidebar({ isOpen, onToggle, mobileOpen, onMobileToggle }) {
  const location = useLocation();

  const NavContent = () => (
    <>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" strokeWidth={2} />
            </div>

            {isOpen && (
              <div>
                <h1 className="text-xl font-heading font-bold text-foreground">
                  VitaTrust
                </h1>
                <p className="text-xs text-muted-foreground">Health Platform</p>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="hidden lg:flex bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            {isOpen ? (
              <ChevronLeft className="w-5 h-5" strokeWidth={2} />
            ) : (
              <ChevronRight className="w-5 h-5" strokeWidth={2} />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onMobileToggle}
            className="lg:hidden bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </Button>
        </div>
      </div>

      <Separator className="bg-border" />

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={`w-full justify-start gap-3 bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground ${
                    isActive
                      ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                      : ''
                  } ${!isOpen ? 'px-3' : ''}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  {isOpen && <span className="font-normal">{item.label}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="mt-auto">
        <Separator className="bg-border" />

        <div className="p-3 space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={`w-full justify-start gap-3 bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground ${
                    isActive
                      ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                      : ''
                  } ${!isOpen ? 'px-3' : ''}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  {isOpen && <span className="font-normal">{item.label}</span>}
                </Button>
              </Link>
            );
          })}

          <Button
            variant="ghost"
            className={`w-full justify-start gap-3 bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground ${
              !isOpen ? 'px-3' : ''
            }`}
            onClick={() => {
              localStorage.removeItem('vitatrust_authenticated');
              localStorage.removeItem('vitatrust_onboarded');
              localStorage.removeItem('vitatrust_user');
              localStorage.removeItem('vitatrust_user_email');
              localStorage.removeItem('vitatrust_user_name');
              window.location.href = '/';
            }}
          >
            <LogOut className="w-5 h-5" strokeWidth={2} />
            {isOpen && <span className="font-normal">Logout</span>}
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-screen bg-card border-r border-border flex-col transition-all duration-300 ease-in-out z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
            onClick={onMobileToggle}
          />

          <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-50 lg:hidden">
            <NavContent />
          </aside>
        </>
      )}
    </>
  );
}
