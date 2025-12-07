import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const EquipmentCard = ({ icon, name, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`group relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
        isSelected 
          ? 'border-primary bg-primary/5 shadow-lg scale-105' 
          : 'border-border bg-card hover:border-primary/30 hover:shadow-md hover:scale-102'
      }`}
    >
      <div className="flex flex-col items-center justify-center">
        {icon && (
          <div className={`mb-3 transform transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>
            {icon}
          </div>
        )}
        <span className="text-center text-sm font-medium text-foreground mb-2">{name}</span>
        {isSelected && (
          <div className="flex items-center gap-1 text-xs text-primary mt-1">
            <CheckCircle2 size={14} />
            <span>Selected</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EquipmentCard;
