import { cn } from '../lib/cn';
import styles from './shared-ui.module.css';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn(styles.skeleton, className)} aria-hidden="true" />;
}
