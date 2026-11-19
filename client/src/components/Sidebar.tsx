import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Calendar, TrendingUp, BookOpen } from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Progress", href: "/progress", icon: TrendingUp },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 border-r bg-sidebar min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold" data-testid="text-app-title">
            Smart Study
          </h1>
        </div>
        <p className="text-xs text-muted-foreground ml-10">Plan & Track</p>
      </div>

      <nav className="space-y-2 flex-1">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start"
                data-testid={`link-${item.name.toLowerCase()}`}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t">
        <div className="text-xs text-muted-foreground">
          <p className="font-semibold mb-1">Parth N Pawar</p>
          <p>Student Project</p>
        </div>
      </div>
    </aside>
  );
}
