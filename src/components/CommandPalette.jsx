import React, { useState } from 'react';
import { Terminal, Send, HelpCircle } from 'lucide-react';
import Button from './Button';
import Input from './Input';

const CommandPalette = ({ onCreatePoll }) => {
  const [command, setCommand] = useState('');
  const [showHelp, setShowHelp] = useState(false);

  const parseCommand = (cmd) => {
    // Parse slash command: /poll "question" "option1" "option2" --anonymous --timeout 1h --votes 1
    const trimmed = cmd.trim();
    if (!trimmed.startsWith('/poll ')) return null;

    const content = trimmed.slice(6); // Remove '/poll '
    const parts = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < content.length; i++) {
      const char = content[i];
      if (char === '"' && (i === 0 || content[i-1] !== '\\')) {
        inQuotes = !inQuotes;
        if (!inQuotes && current) {
          parts.push(current);
          current = '';
        }
      } else if (char === ' ' && !inQuotes) {
        if (current && !current.startsWith('--')) {
          parts.push(current);
          current = '';
        } else if (current.startsWith('--')) {
          parts.push(current);
          current = '';
        }
      } else {
        current += char;
      }
    }
    
    if (current) parts.push(current);

    if (parts.length < 3) return null; // Need at least question and 2 options

    const question = parts[0];
    const options = parts.slice(1).filter(p => !p.startsWith('--'));
    const flags = parts.filter(p => p.startsWith('--'));

    const settings = {};
    flags.forEach(flag => {
      if (flag === '--anonymous') settings.anonymous = true;
      if (flag.startsWith('--timeout')) {
        const match = flag.match(/--timeout\s+(\d+)([hm]?)/);
        if (match) {
          const value = parseInt(match[1]);
          const unit = match[2] || 'h';
          settings.timeout = unit === 'm' ? value / 60 : value;
        }
      }
      if (flag.startsWith('--votes')) {
        const match = flag.match(/--votes\s+(\d+)/);
        if (match) settings.voteLimit = parseInt(match[1]);
      }
    });

    return { question, options, settings };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = parseCommand(command);
    if (parsed) {
      onCreatePoll(parsed.question, parsed.options, parsed.settings);
      setCommand('');
    }
  };

  const examples = [
    '/poll "Best meeting time?" "Morning" "Afternoon" "Evening"',
    '/poll "Pizza topping?" "Pepperoni" "Mushroom" "Veggie" --anonymous',
    '/poll "Quick vote?" "Yes" "No" --timeout 1h --votes 1'
  ];

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center gap-3 mb-4">
        <Terminal className="w-6 h-6 text-accent" />
        <h2 className="text-xl font-semibold">Create Poll with Slash Command</h2>
        <button 
          onClick={() => setShowHelp(!showHelp)}
          className="p-1 hover:bg-primary/20 rounded transition-colors"
        >
          <HelpCircle className="w-4 h-4 text-textSecondary" />
        </button>
      </div>

      {showHelp && (
        <div className="mb-4 p-4 bg-bg rounded-lg border border-primary/20">
          <h3 className="font-semibold mb-2 text-accent">Command Format:</h3>
          <code className="text-sm text-textSecondary block mb-3">
            /poll "question" "option1" "option2" [flags]
          </code>
          
          <h4 className="font-semibold mb-2 text-accent">Available Flags:</h4>
          <ul className="text-sm text-textSecondary space-y-1 mb-3">
            <li><code>--anonymous</code> - Enable anonymous voting</li>
            <li><code>--timeout 1h</code> - Auto-close poll after 1 hour</li>
            <li><code>--votes 1</code> - Limit votes per user</li>
          </ul>

          <h4 className="font-semibold mb-2 text-accent">Examples:</h4>
          <div className="space-y-2">
            {examples.map((example, i) => (
              <div key={i} className="flex items-center gap-2">
                <code className="text-xs text-textSecondary flex-1 bg-primary/10 p-2 rounded">
                  {example}
                </code>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCommand(example)}
                >
                  Use
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-3">
        <Input
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="/poll &quot;Your question?&quot; &quot;Option 1&quot; &quot;Option 2&quot;"
          className="flex-1 font-mono text-sm"
        />
        <Button type="submit" variant="primary" disabled={!command.trim()}>
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
};

export default CommandPalette;