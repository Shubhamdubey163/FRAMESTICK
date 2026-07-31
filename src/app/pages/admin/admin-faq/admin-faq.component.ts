import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaqStoreService } from '../../../services/faq-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { FaqItem } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-faq',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-faq.component.html',
  styleUrl: './admin-faq.component.scss',
})
export class AdminFaqComponent {
  private store = inject(FaqStoreService);
  private confirm = inject(ConfirmDialogService);

  faqs: FaqItem[] = this.store.getAll();
  newQuestion = '';
  newAnswer = '';
  success = '';
  error = '';

  editingId: string | null = null;
  editQuestion = '';
  editAnswer = '';

  refresh(): void {
    this.faqs = this.store.getAll();
  }

  addFaq(): void {
    this.error = '';
    if (!this.newQuestion.trim() || !this.newAnswer.trim()) {
      this.error = 'Both question and answer are required';
      return;
    }
    this.store.addFaq(this.newQuestion, this.newAnswer);
    this.newQuestion = '';
    this.newAnswer = '';
    this.success = 'FAQ added successfully';
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  startEdit(faq: FaqItem): void {
    this.editingId = faq.id;
    this.editQuestion = faq.question;
    this.editAnswer = faq.answer;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editQuestion = '';
    this.editAnswer = '';
  }

  saveEdit(id: string): void {
    if (!this.editQuestion.trim() || !this.editAnswer.trim()) {
      this.error = 'Both question and answer are required';
      return;
    }
    this.store.updateFaq(id, {
      question: this.editQuestion,
      answer: this.editAnswer,
    });
    this.success = 'FAQ updated successfully';
    this.cancelEdit();
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  isEditing(id: string): boolean {
    return this.editingId === id;
  }

  async deleteFaq(faq: FaqItem): Promise<void> {
    const ok = await this.confirm.open(
      `Are you sure you want to delete this FAQ?\n"${faq.question}"`,
      'Confirm Delete'
    );
    if (!ok) return;
    if (this.editingId === faq.id) this.cancelEdit();
    this.store.deleteFaq(faq.id);
    this.refresh();
    this.success = 'FAQ deleted';
    setTimeout(() => (this.success = ''), 2000);
  }

  moveUp(id: string): void {
    this.store.moveUp(id);
    this.refresh();
  }

  moveDown(id: string): void {
    this.store.moveDown(id);
    this.refresh();
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open(
      'Are you sure you want to reset FAQs to default?',
      'Confirm Reset'
    );
    if (!ok) return;
    this.store.resetDefaults();
    this.cancelEdit();
    this.refresh();
    this.success = 'FAQs reset to default';
    setTimeout(() => (this.success = ''), 2000);
  }
}
