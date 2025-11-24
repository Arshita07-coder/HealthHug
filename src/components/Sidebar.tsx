import { 
  Home, 
  FileText, 
  Pill, 
  Brain, 
  ClipboardCheck, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Use your uploaded logo
import logoImage from 'figma:asset/601ac68f3b72bcf52b1c805f917335916673a4e8.png';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'records', label: 'Records & Check-ups', icon: FileText },
  { id: 'medication', label: 'Medication Routine', icon: Pill },
  { id: 'insights', label: 'Behavior Insights', icon: Brain },
  { id: 'checkin', label: 'Daily Check-in', icon: ClipboardCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ currentPage, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <aside
      className="bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col relative transition-all duration-300"
      style={{ width: collapsed ? '80px' : '280px' }}
    >
      {/* Logo Section */}
      <div className="h-16 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6">

        {!collapsed && (
          <div className="flex items-center gap-3">
            {/* Logo (Clean, centered with no extra white space) */}
            <div className="h-10 w-10 flex items-center justify-center">
              <img 
                src={logoImage} 
                alt="HealthHug Logo"
                className="w-10 h-10 object-contain"
              />
            </div>

            {/* Website name */}
            <span
              style={{
                fontFamily: 'Georgia, serif',
                color: '#9B1C0E',
                fontWeight: 700,
                fontSize: '22px',
              }}
            >
              HealthHug
            </span>
          </div>
        )}

        {collapsed && (
          <div className="h-8 w-8 mx-auto flex items-center justify-center">
            <img 
              src={logoImage} 
              alt="HealthHug"
              className="w-8 h-8 object-contain"
            />
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 py-6 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100'
                    }
                    ${collapsed ? 'justify-center' : ''}
                  `}
                >
                  <Icon className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5'} flex-shrink-0`} />
                  {!collapsed && (
                    <span className="text-sm font-medium truncate">{item.label}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse Toggle Button */}
      <button
        onClick={onToggleCollapse}
        className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-slate-600 dark:text-slate-300" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-slate-600 dark:text-slate-300" />
        )}
      </button>
    </aside>
  );
}