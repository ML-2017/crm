import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { ControlWidget } from '@delon/form';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { pluck } from 'rxjs/operators';

@Component({
  selector: 'input-widget',
  templateUrl: './input.widget.html',
  styleUrls: ['./input.widget.less'],
})
export class InputWidget extends ControlWidget implements OnInit, OnDestroy {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'input';
  /** rxjs 监听事件流 */
  $fromEvent: Subscription;

  @ViewChild('input', {static: true}) input: any;

  ngOnInit(): void {
    const el = this.input.nativeElement.querySelector('input');
    const $inputEvent: Observable<ElementRef | KeyboardEvent> = fromEvent(el, 'input');
    this.$fromEvent = $inputEvent.pipe(
      pluck('target', 'value'),
    ).subscribe((value: string) => {
      this.change(value);
    });
  }

  change(value: string) {
    this.setValue(value);
    if (this.ui.change) this.ui.change(value);
  }

  ngOnDestroy(): void {
    this.$fromEvent.unsubscribe();
  }
}
