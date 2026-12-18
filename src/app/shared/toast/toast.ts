import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ToastItem } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container" *ngIf="(toastService.toasts$ | async) as toasts">
      <div 
        *ngFor="let toast of toasts" 
        class="toast-item"
        [ngClass]="'toast-' + toast.type"
      >
        <div class="toast-content">
          <!-- Success Icon -->
          <div *ngIf="toast.type === 'success'" class="toast-icon toast-icon-success">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>

          <!-- Error Icon -->
          <div *ngIf="toast.type === 'error'" class="toast-icon toast-icon-error">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>

          <!-- Warn Icon -->
          <div *ngIf="toast.type === 'warn'" class="toast-icon toast-icon-warn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>

          <!-- Info Icon -->
          <div *ngIf="toast.type === 'info'" class="toast-icon toast-icon-info">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </div>

          <!-- Message Body -->
          <div class="toast-text">
            <div class="toast-title">{{ getToastTitle(toast.type) }}</div>
            <div class="toast-message">{{ toast.message }}</div>
          </div>
        </div>

        <!-- Dismiss Button -->
        <button 
          (click)="toastService.remove(toast.id)" 
          class="toast-dismiss"
          title="Dismiss notification"
          aria-label="Dismiss notification"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 24px;
      right: 24px;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 440px;
      width: calc(100vw - 48px);
      pointer-events: none;
    }

    .toast-item {
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 16px;
      border-radius: 12px;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border-light);
      box-shadow: var(--shadow-lg);
      animation: slideInRight 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      transition: border-color 0.15s ease, transform 0.15s ease;
    }

    .toast-item:hover {
      transform: translateY(-1px);
    }

    .toast-content {
      display: flex;
      align-items: flex-start;
      gap: 11px;
      flex: 1;
      min-width: 0;
    }

    .toast-icon {
      width: 28px;
      height: 28px;
      border-radius: 7px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .toast-text {
      flex: 1;
      min-width: 0;
    }

    .toast-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text);
      line-height: 1.3;
      margin-bottom: 3px;
    }

    .toast-message {
      font-size: 12.5px;
      line-height: 1.45;
      color: var(--text2);
      word-break: break-word;
    }

    .toast-dismiss {
      background: transparent;
      border: 1px solid transparent;
      color: var(--muted);
      padding: 4px;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }

    .toast-dismiss:hover {
      background: var(--surface2);
      border-color: var(--border);
      color: var(--text);
    }

    /* Type-specific semantic left accents & icons */
    .toast-success { border-left: 3px solid var(--accent); }
    .toast-icon-success {
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
    }

    .toast-error { border-left: 3px solid var(--danger); }
    .toast-icon-error {
      background: var(--danger-soft);
      color: var(--danger);
      border: 1px solid var(--danger-border);
    }

    .toast-warn { border-left: 3px solid var(--warn); }
    .toast-icon-warn {
      background: var(--warn-soft);
      color: var(--warn);
      border: 1px solid var(--warn-border);
    }

    .toast-info { border-left: 3px solid var(--accent2); }
    .toast-icon-info {
      background: var(--accent2-soft);
      color: var(--accent2);
      border: 1px solid var(--accent2-border);
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(40px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateX(0) scale(1);
      }
    }
  `]
})
export class ToastComponent {
  public toastService = inject(ToastService);

  getToastTitle(type: string): string {
    switch (type) {
      case 'success': return 'Success';
      case 'error': return 'Error';
      case 'warn': return 'Warning';
      case 'info': return 'Notice';
      default: return 'Notification';
    }
  }
}
