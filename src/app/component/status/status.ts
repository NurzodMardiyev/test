import {ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {Card} from 'primeng/card';
import {NgClass} from '@angular/common';
import {TranslatePipe} from '@ngx-translate/core';

export interface CardConfig {
  id: string;
  title: string;
  count: number | string;
  icon: string;
  countColor: string;
  footerColor: string;
  hoverEffect?: boolean;
}

@Component({
  selector: 'app-status',
  imports: [Card,
    NgClass, TranslatePipe,],
  templateUrl: './status.html',
  styleUrl: './status.scss',
})
export class Status implements OnChanges  {
@Input() cards: CardConfig[] = [];
@Input() gridCols: string = 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'; // Grid tuzilishi
@Output() cardClick = new EventEmitter<string>();

  onClick(cardId: string) {
    this.cardClick.emit(cardId);
  }

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cards'] && changes['cards'].currentValue) {
    this.cdr.detectChanges();
  }
}

  shouldHover(card: CardConfig): boolean {
    return card.hoverEffect !== false;
  }
}
