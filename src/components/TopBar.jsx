import { useState } from 'react';
import { Search, Bell, Menu, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';

export function TopBar({ onMenuClick }) {
  const [notifications] = useState([
    { id: 1, message: 'New health record uploaded', time: '5m ago', unread: true },
    { id: 2, message: 'Medication reminder: Take evening dose', time: '1h ago', unread: true },
    { id: 3, message: 'Access permission granted to Dr. Smith', time: '3h ago', unread: false },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="sticky top-0 z-30 h-16 lg:h-20 bg-card border-b border-border px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Menu className="w-5 h-5" strokeWidth={2} />
        </Button>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={2} />
          <Input
            type="search"
            placeholder="Search patient ID or records..."
            className="pl-10 bg-background text-foreground border-border"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground">
              <Bell className="w-5 h-5" strokeWidth={2} />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-warning text-warning-foreground">
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-80 bg-popover text-popover-foreground">
            <DropdownMenuLabel className="text-foreground">Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />

            {notifications.map(notification => (
              <DropdownMenuItem
                key={notification.id}
                className="flex flex-col items-start gap-1 p-3 text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2 w-full">
                  {notification.unread && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                  <span className="text-sm flex-1">{notification.message}</span>
                </div>
                <span className="text-xs text-muted-foreground ml-4">
                  {notification.time}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* USER DROPDOWN */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {(() => {
                    const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                    const name = userData.name || 'User';
                    return name
                      .split(' ')
                      .map(n => n[0])
                      .join('')
                      .toUpperCase()
                      .slice(0, 2);
                  })()}
                </AvatarFallback>
              </Avatar>

              <span className="hidden lg:inline font-normal">
                {(() => {
                  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
                  return userData.name?.split(' ')[0] || 'User';
                })()}
              </span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
            <DropdownMenuLabel className="text-foreground">Switch Role</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />

            <DropdownMenuItem className="text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
              <User className="w-4 h-4 mr-2" strokeWidth={2} /> Patient
            </DropdownMenuItem>

            <DropdownMenuItem className="text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
              <User className="w-4 h-4 mr-2" strokeWidth={2} /> Doctor
            </DropdownMenuItem>

            <DropdownMenuItem className="text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
              <User className="w-4 h-4 mr-2" strokeWidth={2} /> NGO
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
