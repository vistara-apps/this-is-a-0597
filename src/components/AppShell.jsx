import React from 'react';
import { MessageSquare, Settings, User } from 'lucide-react';

const AppShell = ({ children, user }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-bg" />
              </div>
              <span className="text-xl font-bold text-textPrimary">Chat Poll Genie</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-textSecondary">
                <User className="w-4 h-4" />
                <span>{user?.username || 'User'}</span>
              </div>
              <button className="p-2 hover:bg-primary/20 rounded-md transition-colors">
                <Settings className="w-5 h-5 text-textSecondary" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-primary/20 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-textSecondary">
          <p>© 2024 Chat Poll Genie. Making polling effortless in your favorite chat platforms.</p>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;