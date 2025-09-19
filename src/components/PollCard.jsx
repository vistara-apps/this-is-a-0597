import React from 'react';
import { Clock, Users, Eye, EyeOff } from 'lucide-react';
import Button from './Button';

const PollCard = ({ poll, onVote, variant = 'interactive' }) => {
  const getPercentage = (votes) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  const formatTimeRemaining = (closesAt) => {
    if (!closesAt) return null;
    const now = new Date();
    const diff = closesAt - now;
    if (diff <= 0) return 'Closed';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${minutes}m remaining`;
    return `${minutes}m remaining`;
  };

  const timeRemaining = formatTimeRemaining(poll.closesAt);
  const isClosed = poll.status === 'closed' || (poll.closesAt && new Date() > poll.closesAt);

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card border border-primary/20">
      {/* Poll Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-textPrimary mb-2">
          {poll.question}
        </h3>
        
        <div className="flex items-center gap-4 text-sm text-textSecondary">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{poll.totalVotes} votes</span>
          </div>
          
          {poll.isAnonymous && (
            <div className="flex items-center gap-1">
              <EyeOff className="w-4 h-4" />
              <span>Anonymous</span>
            </div>
          )}
          
          {timeRemaining && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{timeRemaining}</span>
            </div>
          )}
          
          <span className="text-xs">by {poll.createdBy}</span>
        </div>
      </div>

      {/* Poll Options */}
      <div className="space-y-3">
        {poll.options.map((option) => {
          const percentage = getPercentage(option.votes);
          
          return (
            <div key={option.id} className="relative">
              {variant === 'interactive' && !isClosed ? (
                <Button
                  variant="outline"
                  onClick={() => onVote(option.id)}
                  className="w-full text-left justify-start relative overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{option.text}</span>
                    <span className="text-sm text-textSecondary">
                      {option.votes} ({percentage}%)
                    </span>
                  </div>
                  
                  {/* Progress bar background */}
                  <div 
                    className="absolute inset-0 bg-accent/20 transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </Button>
              ) : (
                <div className="bg-bg rounded-md p-3 relative overflow-hidden">
                  <div className="flex items-center justify-between relative z-10">
                    <span className="font-medium">{option.text}</span>
                    <span className="text-sm text-textSecondary">
                      {option.votes} ({percentage}%)
                    </span>
                  </div>
                  
                  {/* Progress bar */}
                  <div 
                    className="absolute inset-0 bg-accent/30 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Poll Footer */}
      {variant === 'results' && (
        <div className="mt-4 pt-3 border-t border-primary/20">
          <div className="flex items-center justify-between text-xs text-textSecondary">
            <span>Created {poll.createdAt.toLocaleDateString()}</span>
            {isClosed && <span className="text-red-400">Poll Closed</span>}
          </div>
        </div>
      )}
    </div>
  );
};

export default PollCard;