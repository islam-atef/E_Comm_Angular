import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectorRef,
} from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: false,
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  constructor(private cdr: ChangeDetectorRef) {}
  @Input() totalCount: number;
  @Input() productParams: any;
  @Output() pageChanged = new EventEmitter<number>(); // Event emitter to notify parent component of page changes
  OnPageChange(event: any) {
    this.productParams.pageNumber = event; // Update the current page number in productParams
    this.pageChanged.emit(event); // Emit the new page number to the parent component
    this.cdr.detectChanges(); // Trigger change detection here
  }
}
