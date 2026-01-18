import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  output,
} from '@angular/core';

@Component({
  selector: 'app-pagination-component',
  imports: [],
  templateUrl: './pagination-component.html',
  styleUrl: './pagination-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent implements OnInit {
  constructor(private cdr: ChangeDetectorRef) {}

  @Input() totalCount: number = 1;
  pageChanged = output<number>();
  currentPage: number = 1;
  displayPageFlag: boolean = false;
  displayedPages: number[] = [];
  directionFlag: boolean = true; //true for next, false for prev

  ngOnInit(): void {
    if (this.totalCount > 5) {
      this.displayPageFlag = true;
      this.displayedPages = new Array(5).fill(0).map((_, index) => index + 1);
    } else {
      this.displayPageFlag = false;
      this.displayedPages = new Array(this.totalCount)
        .fill(0)
        .map((_, index) => index + 1);
    }
  }

  changePage(arg0: any) {
    // get the direction
    if (this.currentPage < arg0) this.directionFlag = true;
    else if (this.currentPage > arg0) this.directionFlag = false;
    else return;

    // update the current page
    this.currentPage = arg0;

    // update the displayed pages
    if (this.displayPageFlag) this.calculateArrayElements(this.currentPage);

    this.pageChanged.emit(this.currentPage);
  }

  calculateArrayElements(currentPage: number) {
    let startPoint: number;
    let changeFlag: boolean = false;
    switch (this.directionFlag) {
      case true: {
        if (currentPage + 2 >= this.totalCount!)
          startPoint = this.totalCount! - 4;
        else if (currentPage - 2 <= 0) return;
        else startPoint = currentPage - 2;
        changeFlag = true;
        break;
      }
      case false: {
        if (currentPage - 2 <= 1) startPoint = 1;
        else if (currentPage + 3 >= this.totalCount!) return;
        else startPoint = currentPage - 2;
        changeFlag = true;
        break;
      }
    }
    if (changeFlag)
      this.displayedPages = new Array(5)
        .fill(0)
        .map((_, index) => startPoint + index);
  }
}
