'use client';

import { ApiError } from '@/app/types';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  error: ApiError | null;
  onRetry?: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  if (!error) return null;

  return (
    <div className="error-state" role="alert">
      <div className="error-icon">
        <AlertTriangle size={32} />
      </div>
      <h3 className="error-title">Something went wrong</h3>
      <p className="error-message">{error.message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-btn">
          <RefreshCw size={16} style={{ display: 'inline-block', marginRight: '6px' }} /> Try Again
        </button>
      )}
    </div>
  );
}