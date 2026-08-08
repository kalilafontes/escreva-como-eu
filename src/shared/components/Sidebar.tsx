import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

import { useTheme } from '../hooks/use-theme';
import { cn } from '../lib/cn';
import { Button } from './Button';
import styles from './Sidebar.module.css';

const navigationItems = [
  { label: 'Nova mensagem', to: '/', icon: '＋', end: true },
  { label: 'Histórico', to: '/historico', icon: '↺' },
  { label: 'Favoritos', to: '/favoritos', icon: '♡' },
  { label: 'Meu estilo', to: '/meu-estilo', icon: '◎' },
  { label: 'Modelos', to: '/modelos', icon: '▦' },
] as const;

interface SidebarProps {
  footer?: ReactNode;
}

export function Sidebar({ footer }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandRow}>
        <NavLink to="/" className={styles.brand} aria-label="Escreva Como Eu — início">
          <span className={styles.brandMark} aria-hidden="true">
            ✦
          </span>
          <span className={styles.brandName}>Escreva Como Eu</span>
        </NavLink>
        <Button
          variant="ghost"
          size="sm"
          className={styles.themeButton}
          aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          onClick={toggleTheme}
        >
          <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
        </Button>
      </div>

      <nav className={styles.navigation} aria-label="Navegação principal">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={'end' in item ? item.end : undefined}
            className={({ isActive }) => cn(styles.navItem, isActive && styles.navItemActive)}
          >
            <span className={styles.navIcon} aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>{footer}</div>
    </aside>
  );
}
