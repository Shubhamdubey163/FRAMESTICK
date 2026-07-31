import { Injectable, inject, signal } from '@angular/core';
import { FaqItem } from '../models/admin.model';
import { StorageService } from './storage.service';

const FAQ_KEY = 'poster_art_faqs';

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What sizes are available for posters?',
    answer:
      'Our posters come in multiple sizes: A4, A3, A2, and custom sizes. All prints are 8K quality with premium glossy finish.',
    order: 0,
  },
  {
    id: 'faq-2',
    question: 'How do I stick posters on the wall?',
    answer:
      'Each order includes free wall-friendly glue dots. Simply peel and stick — no nails or tape needed.',
    order: 1,
  },
  {
    id: 'faq-3',
    question: 'Do you offer bulk discounts?',
    answer:
      'Yes! Buy 6 get 20% off, Buy 10 get 30% off, Buy 14 get 40% off, and Buy 20 get 50% off.',
    order: 2,
  },
  {
    id: 'faq-4',
    question: 'What is the delivery time?',
    answer:
      'We deliver across India in 3-7 business days. International shipping is also available.',
    order: 3,
  },
  {
    id: 'faq-5',
    question: 'Can I return or exchange?',
    answer:
      'We accept returns within 7 days if the product is damaged or defective. Contact our support team for assistance.',
    order: 4,
  },
];

@Injectable({ providedIn: 'root' })
export class FaqStoreService {
  private storage = inject(StorageService);
  private items = signal<FaqItem[]>(this.load());

  readonly allFaqs = this.items.asReadonly();

  private load(): FaqItem[] {
    const saved = this.storage.get<FaqItem[]>(FAQ_KEY);
    if (saved?.length) return saved.sort((a, b) => a.order - b.order);
    this.storage.set(FAQ_KEY, DEFAULT_FAQS);
    return [...DEFAULT_FAQS];
  }

  private persist(): void {
    this.storage.set(FAQ_KEY, this.items());
  }

  getAll(): FaqItem[] {
    return [...this.items()].sort((a, b) => a.order - b.order);
  }

  addFaq(question: string, answer: string): FaqItem {
    const list = this.getAll();
    const item: FaqItem = {
      id: `faq-${Date.now()}`,
      question: question.trim(),
      answer: answer.trim(),
      order: list.length,
    };
    this.items.set([...list, item]);
    this.persist();
    return item;
  }

  updateFaq(id: string, patch: Partial<Pick<FaqItem, 'question' | 'answer'>>): void {
    this.items.update((list) =>
      list.map((f) =>
        f.id === id
          ? {
              ...f,
              question: patch.question?.trim() ?? f.question,
              answer: patch.answer?.trim() ?? f.answer,
            }
          : f
      )
    );
    this.persist();
  }

  deleteFaq(id: string): void {
    this.reorder(this.getAll().filter((f) => f.id !== id));
  }

  moveUp(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((f) => f.id === id);
    if (idx <= 0) return;
    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
    this.reorder(list);
  }

  moveDown(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((f) => f.id === id);
    if (idx < 0 || idx >= list.length - 1) return;
    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
    this.reorder(list);
  }

  private reorder(list: FaqItem[]): void {
    this.items.set(list.map((f, i) => ({ ...f, order: i })));
    this.persist();
  }

  resetDefaults(): void {
    this.items.set([...DEFAULT_FAQS]);
    this.persist();
  }
}
