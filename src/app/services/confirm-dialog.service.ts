import { Injectable, signal } from '@angular/core';

export interface ConfirmState {
  message: string;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  state = signal<ConfirmState | null>(null);
  private resolver: ((confirmed: boolean) => void) | null = null;

  open(message: string, title = 'Confirm Delete'): Promise<boolean> {
    return new Promise((resolve) => {
      this.resolver = resolve;
      this.state.set({ message, title });
    });
  }

  confirm(): void {
    this.resolver?.(true);
    this.close();
  }

  cancel(): void {
    this.resolver?.(false);
    this.close();
  }

  private close(): void {
    this.state.set(null);
    this.resolver = null;
  }
}
