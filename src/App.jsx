import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import AppShell from './components/AppShell';
import CommandPalette from './components/CommandPalette';
import PollCard from './components/PollCard';
import Modal from './components/Modal';
import Button from './components/Button';
import { Crown, Zap, BarChart3 } from 'lucide-react';

const SUBSCRIPTION_TIERS = {
  FREE: { name: 'Free', pollLimit: 5, features: ['Basic polls', 'Real-time voting'] },
  PRO: { name: 'Pro', pollLimit: Infinity, features: ['Unlimited polls', 'Advanced features', 'Basic analytics'] },
  PREMIUM: { name: 'Premium', pollLimit: Infinity, features: ['Enhanced analytics', 'Audience insights', 'API access'] }
};

function App() {
  const [polls, setPolls] = useState([]);
  const [user, setUser] = useState({
    id: 'user_123',
    username: 'ChatMaster',
    subscriptionTier: 'FREE',
    pollsCreated: 0
  });
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, type: 'message', user: 'Sarah', content: 'Hey everyone! What should we do for the team lunch?' },
    { id: 2, type: 'message', user: 'Mike', content: 'Good question! Let\'s create a poll' },
  ]);

  const createPoll = (question, options, settings = {}) => {
    const currentTier = SUBSCRIPTION_TIERS[user.subscriptionTier];
    
    if (user.pollsCreated >= currentTier.pollLimit) {
      setShowUpgradeModal(true);
      return;
    }

    const poll = {
      id: uuidv4(),
      question,
      options: options.map((option, index) => ({
        id: index,
        text: option,
        votes: 0,
        voters: []
      })),
      createdAt: new Date(),
      closesAt: settings.timeout ? new Date(Date.now() + settings.timeout * 60 * 60 * 1000) : null,
      isAnonymous: settings.anonymous || false,
      voteLimit: settings.voteLimit || null,
      status: 'open',
      totalVotes: 0,
      createdBy: user.username
    };

    setPolls(prev => [poll, ...prev]);
    setUser(prev => ({ ...prev, pollsCreated: prev.pollsCreated + 1 }));

    // Add poll to chat messages
    setChatMessages(prev => [...prev, {
      id: Date.now(),
      type: 'poll',
      poll: poll,
      user: user.username
    }]);
  };

  const vote = (pollId, optionId, userId = user.id) => {
    setPolls(prev => prev.map(poll => {
      if (poll.id !== pollId) return poll;
      
      // Check if user already voted
      const hasVoted = poll.options.some(option => option.voters.includes(userId));
      if (hasVoted && !poll.isAnonymous) return poll;
      
      const updatedOptions = poll.options.map(option => {
        if (option.id === optionId) {
          return {
            ...option,
            votes: option.votes + 1,
            voters: poll.isAnonymous ? option.voters : [...option.voters, userId]
          };
        }
        return option;
      });

      return {
        ...poll,
        options: updatedOptions,
        totalVotes: poll.totalVotes + 1
      };
    }));

    // Update chat messages with new poll state
    setChatMessages(prev => prev.map(msg => {
      if (msg.type === 'poll' && msg.poll.id === pollId) {
        const updatedPoll = polls.find(p => p.id === pollId);
        return { ...msg, poll: updatedPoll };
      }
      return msg;
    }));
  };

  const upgradeSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }));
    setShowUpgradeModal(false);
  };

  return (
    <AppShell user={user}>
      <div className="max-w-4xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">
            Chat Poll Genie
          </h1>
          <p className="text-lg text-textSecondary mb-6">
            Instantly create interactive polls in your chat. Engage your community, effortlessly.
          </p>
          
          {/* Subscription Status */}
          <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-lg border border-primary/20">
            {user.subscriptionTier === 'FREE' && <Zap className="w-4 h-4 text-accent" />}
            {user.subscriptionTier === 'PRO' && <Crown className="w-4 h-4 text-yellow-500" />}
            {user.subscriptionTier === 'PREMIUM' && <BarChart3 className="w-4 h-4 text-purple-500" />}
            <span className="text-sm font-medium">
              {SUBSCRIPTION_TIERS[user.subscriptionTier].name} Plan
            </span>
            <span className="text-xs text-textSecondary">
              ({user.pollsCreated}/{SUBSCRIPTION_TIERS[user.subscriptionTier].pollLimit === Infinity ? '∞' : SUBSCRIPTION_TIERS[user.subscriptionTier].pollLimit} polls)
            </span>
          </div>
        </div>

        {/* Command Palette */}
        <div className="mb-8">
          <CommandPalette onCreatePoll={createPoll} />
        </div>

        {/* Chat Simulation */}
        <div className="bg-surface rounded-lg p-6 mb-8 shadow-card">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            #general
          </h3>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {chatMessages.map(msg => (
              <div key={msg.id} className="animate-slideUp">
                {msg.type === 'message' ? (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-sm font-medium">
                      {msg.user[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-textPrimary">{msg.user}</span>
                        <span className="text-xs text-textSecondary">now</span>
                      </div>
                      <p className="text-textSecondary">{msg.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center text-sm font-medium">
                      {msg.user[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-textPrimary">{msg.user}</span>
                        <span className="text-xs text-textSecondary">now</span>
                      </div>
                      <PollCard 
                        poll={msg.poll} 
                        onVote={(optionId) => vote(msg.poll.id, optionId)}
                        variant="interactive"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Polls */}
        {polls.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6">Recent Polls</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {polls.slice(0, 4).map(poll => (
                <PollCard 
                  key={poll.id} 
                  poll={poll} 
                  onVote={(optionId) => vote(poll.id, optionId)}
                  variant="results"
                />
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <Zap className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Instant Creation</h3>
            <p className="text-textSecondary text-sm">
              Create polls with simple slash commands. No setup required.
            </p>
          </div>
          
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <BarChart3 className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Real-time Results</h3>
            <p className="text-textSecondary text-sm">
              Watch votes come in live with beautiful visualizations.
            </p>
          </div>
          
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <Crown className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Advanced Features</h3>
            <p className="text-textSecondary text-sm">
              Anonymous voting, timers, and detailed analytics.
            </p>
          </div>
        </div>

        {/* Upgrade Modal */}
        {showUpgradeModal && (
          <Modal onClose={() => setShowUpgradeModal(false)}>
            <div className="text-center">
              <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Upgrade Your Plan</h2>
              <p className="text-textSecondary mb-6">
                You've reached your poll limit. Upgrade to create unlimited polls and unlock advanced features.
              </p>
              
              <div className="grid gap-4 mb-6">
                <div className="bg-surface p-4 rounded-lg border border-primary/20">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">Pro Plan</h3>
                    <span className="text-accent font-bold">$5/mo</span>
                  </div>
                  <ul className="text-sm text-textSecondary text-left space-y-1">
                    {SUBSCRIPTION_TIERS.PRO.features.map(feature => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                  <Button 
                    variant="primary" 
                    className="w-full mt-3"
                    onClick={() => upgradeSubscription('PRO')}
                  >
                    Upgrade to Pro
                  </Button>
                </div>
                
                <div className="bg-surface p-4 rounded-lg border border-purple-500/20">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">Premium Plan</h3>
                    <span className="text-purple-500 font-bold">$15/mo</span>
                  </div>
                  <ul className="text-sm text-textSecondary text-left space-y-1">
                    {SUBSCRIPTION_TIERS.PREMIUM.features.map(feature => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                  <Button 
                    variant="secondary" 
                    className="w-full mt-3"
                    onClick={() => upgradeSubscription('PREMIUM')}
                  >
                    Upgrade to Premium
                  </Button>
                </div>
              </div>
              
              <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
                Maybe Later
              </Button>
            </div>
          </Modal>
        )}
      </div>
    </AppShell>
  );
}

export default App;