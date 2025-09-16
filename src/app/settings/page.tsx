import Link from 'next/link';
import { ChevronLeft, Bell, Lock, User, LogOut, Moon, Sun } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  return (
    <div className="container mx-auto max-w-2xl p-4">
      <div className="relative flex items-center justify-center mb-4">
        <Link href="/profile" className="absolute left-0">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Settings</h1>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col">
            <SettingsItem icon={User} text="Account" />
            <Separator />
            <SettingsItem icon={Lock} text="Privacy" />
            <Separator />
            <SettingsItem icon={Bell} text="Notifications" />
             <Separator />
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                    <Sun className="h-5 w-5" />
                    <span>Light Mode</span>
                </div>
                <Switch disabled/>
             </div>
            <Separator />
            <Button variant="ghost" className="w-full justify-start p-4 text-destructive hover:text-destructive">
              <LogOut className="mr-4 h-5 w-5" />
              Log Out
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsItem({ icon: Icon, text }: { icon: React.ElementType, text: string }) {
  return (
    <Button variant="ghost" className="w-full justify-start p-4">
      <Icon className="mr-4 h-5 w-5" />
      <span>{text}</span>
    </Button>
  );
}
