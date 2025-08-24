import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ChartLine, Calendar, CreditCard, Upload, StickyNote, Users } from "lucide-react";

const navigationItems = [
  {
    href: "/",
    icon: ChartLine,
    label: "Dashboard",
    testId: "nav-dashboard"
  },
  {
    href: "/calendar",
    icon: Calendar,
    label: "Calendar",
    testId: "nav-calendar"
  },
  {
    href: "/accounts",
    icon: CreditCard,
    label: "Accounts",
    testId: "nav-accounts"
  },
  {
    href: "/import",
    icon: Upload,
    label: "Import Data",
    testId: "nav-import"
  },
  {
    href: "/notes",
    icon: StickyNote,
    label: "Notes",
    testId: "nav-notes"
  },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900" data-testid="app-title">
          Family Finance
        </h1>
        <p className="text-sm text-gray-500 mt-1">Connected to iCloud</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          
          return (
            <Link key={item.href} href={item.href}>
              <a
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "text-primary bg-blue-50"
                    : "text-gray-700 hover:bg-gray-100"
                )}
                data-testid={item.testId}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </a>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Users className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900" data-testid="family-name">
              Johnson Family
            </p>
            <p className="text-xs text-gray-500">4 accounts linked</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
