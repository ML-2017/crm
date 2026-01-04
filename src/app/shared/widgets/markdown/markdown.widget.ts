import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { ControlWidget } from '@delon/form';

@Component({
  selector: 'sf-md',
  templateUrl: './markdown.widget.html',
  styleUrls: ['./markdown.widget.less'],
})
// tslint:disable-next-line:component-class-suffix
export class MarkdownWidget extends ControlWidget implements OnInit {
  static readonly KEY = 'md';
  public ins = null;

  ngOnInit(): void {}

  _change(value: string): void {
    this.setValue(value);
    if (this.ui.change) this.ui.change(value);
  }
}