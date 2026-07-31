import { Component, inject } from '@angular/core';
import { ConfirmDialogService } from '../../services/confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (dialog.state(); as s) {
      <div class="confirm-overlay" (click)="dialog.cancel()">
        <div class="confirm-box" (click)="$event.stopPropagation()">
          <h3>{{ s.title }}</h3>
          <p>{{ s.message }}</p>
          <div class="confirm-actions">
            <button type="button" class="btn-cancel" (click)="dialog.cancel()">Cancel</button>
            <button type="button" class="btn-yes" (click)="dialog.confirm()">Yes</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .confirm-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      padding: 20px;
    }
    .confirm-box {
      background: #16161f;
      border: 1px solid #2a2a38;
      border-radius: 12px;
      padding: 24px;
      max-width: 400px;
      width: 100%;
      text-align: center;
    }
    h3 {
      font-size: 1.1rem;
      margin-bottom: 12px;
      color: #fff;
    }
    p {
      color: #aaa;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 20px;
    }
    .confirm-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
    }
    button {
      padding: 10px 24px;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
    }
    .btn-cancel {
      background: #2a2a38;
      color: #fff;
      &:hover { background: #3a3a48; }
    }
    .btn-yes {
      background: #e53935;
      color: #fff;
      &:hover { background: #c62828; }
    }
  `],
})
export class ConfirmDialogComponent {
  dialog = inject(ConfirmDialogService);
}
