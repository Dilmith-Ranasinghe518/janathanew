'use client';

import React, { useEffect } from 'react';
import {
  AlertTriangle,
  Trash2,
  Database,
  RefreshCw,
  X,
  Check,
} from 'lucide-react';

export interface CustomConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string | React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  type?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const CustomConfirmDialog: React.FC<CustomConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  type = 'danger',
  isLoading = false,
  onConfirm,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="relative w-full max-w-md bg-[#161B22] border border-gray-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-gray-100 animate-scaleUp overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Ambient Top Glow */}
        <div
          className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-25 ${
            type === 'danger'
              ? 'bg-[#E51D24]'
              : type === 'warning'
              ? 'bg-amber-500'
              : 'bg-blue-500'
          }`}
        />

        {/* Header with Icon & Close */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0 ${
                type === 'danger'
                  ? 'bg-red-950/80 border border-red-800 text-[#E51D24] shadow-red-950/50'
                  : type === 'warning'
                  ? 'bg-amber-950/80 border border-amber-800 text-amber-400 shadow-amber-950/50'
                  : 'bg-blue-950/80 border border-blue-800 text-blue-400 shadow-blue-950/50'
              }`}
            >
              {type === 'danger' ? (
                <Trash2 className="w-5 h-5" />
              ) : type === 'warning' ? (
                <Database className="w-5 h-5" />
              ) : (
                <AlertTriangle className="w-5 h-5" />
              )}
            </div>

            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                {title}
              </h3>
              <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">
                Action Confirmation
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isLoading}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Message */}
        <div className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-gray-900/50 p-4 rounded-2xl border border-gray-800/80">
          {message}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs transition-all active:scale-98 border border-gray-700"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex-1 py-2.5 px-4 rounded-xl text-white font-bold text-xs transition-all shadow-lg active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50 ${
              type === 'danger'
                ? 'bg-[#E51D24] hover:bg-[#C8141A] shadow-red-900/40'
                : type === 'warning'
                ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/40'
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/40'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{confirmLabel}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
