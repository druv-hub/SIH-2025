import React from 'react';
import { Link } from 'react-router-dom';
import { User, MessageCircle } from 'lucide-react';
import Card from './Card';
import Button from './Button';

const ExpertCard = ({ expert, onViewProfile }) => {
  // Default rating if not provided
  const rating = expert.rating || 4;
  // Handle photo - use placeholder if path doesn't work
  const photoUrl = expert.photo && !expert.photo.startsWith('/static') 
    ? expert.photo 
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(expert.name)}&background=228b3a&color=fff&size=128`;

  return (
    <Card className="text-center group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] group-hover:scale-110 transition-transform duration-300">
            {photoUrl && photoUrl.startsWith('http') ? (
              <img 
                src={photoUrl} 
                alt={expert.name} 
                className="w-full h-full rounded-full object-cover bg-muted"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement?.querySelector('.avatar-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="w-full h-full rounded-full bg-muted flex items-center justify-center avatar-fallback" style={{ display: photoUrl && photoUrl.startsWith('http') ? 'none' : 'flex' }}>
              <User className="w-12 h-12 text-muted-foreground" />
            </div>
          </div>
          {expert.status === 'online' && (
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-[var(--color-accent)] rounded-full border-2 border-card"></div>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-1">{expert.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{expert.category}</p>
        
        {expert.description && (
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{expert.description}</p>
        )}
        
        <div className="flex items-center justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < rating ? 'text-yellow-400' : 'text-muted-foreground'}>
              ⭐
            </span>
          ))}
        </div>
        
        <div className="flex flex-col gap-2 mt-4">
          <Button variant="outline" onClick={onViewProfile} className="w-full">
            View Profile
          </Button>
          <Link to={`/chat/expert/${expert.id}`} className="w-full">
            <Button className="w-full flex items-center justify-center gap-2">
              <MessageCircle size={16} />
              Chat Now
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default ExpertCard;
