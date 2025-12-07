import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumb = ({ paths }) => {
  return (
    <nav className="flex items-center text-sm text-muted-foreground mb-4">
      {paths.map((path, index) => (
        <React.Fragment key={index}>
          <Link 
            to={path.path} 
            className={`hover:text-primary transition-colors duration-200 ${
              index === paths.length - 1 ? 'text-foreground font-semibold' : ''
            }`}
          >
            {path.name}
          </Link>
          {index < paths.length - 1 && (
            <ChevronRight size={16} className="mx-2 text-muted-foreground" />
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
