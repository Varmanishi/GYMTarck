import React from 'react';
import { Mail, UserCircle } from 'lucide-react';

const TopBar = () => {
  return (
    <div style={{
      backgroundColor: 'var(--bg-dark)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      padding: '8px 0',
      fontSize: '0.85rem'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Mail size={14} />
          <a href="mailto:support@gmail.com" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            support@gmail.com
          </a>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="hide-on-mobile">
            Visit our social pages
          </span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>FB</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>TW</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>LI</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>IG</a>
          </div>
          <div style={{ height: '16px', width: '1px', backgroundColor: 'var(--glass-border)', margin: '0 4px' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <UserCircle size={18} />
            <span>Photos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
