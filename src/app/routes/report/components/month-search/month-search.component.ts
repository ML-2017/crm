import { formatDate } from '@angular/common';
import { Component, OnInit, AfterViewInit, OnDestroy, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { format } from 'date-fns';

@Component({
  selector: 'app-report-components-month-search',
  templateUrl: './month-search.component.html',
  styleUrls: ['./month-search.component.less'],
})
export class ReportComponentsMonthSearchComponent implements OnInit {
  /** 占位符 */
  @Input() placeholder: string = '请选择';
  /** 占位符 */
  @Input() format: string = 'YYYY-MM';
  /** 自定义搜索按钮文字 */
  @Input() buttonText: string = '高级搜索';
  /** 是否开启高级搜索 */
  @Input() isAdvancedSearch: boolean = true;
  /** emit event */
  @Output() onInput = new EventEmitter<{ value: string, type: 'refurbish' | 'search' | 'clear' }>();
  /** emit event */
  @Output() advanced = new EventEmitter<any>();
  /** input value */
  value: string = '';

  @ViewChild('input', { static: true }) input: ElementRef;

  constructor() { }

  ngOnInit(): void { }

  onChange(event): void {
    const date = event ? format(event, this.format) : '';
    this.onInput.emit({ type: 'search', value: date });
  }

  /** 刷新 */
  refurbish(): void {
    const date = this.value ? format(this.value, this.format) : '';
    this.onInput.emit({ type: 'refurbish', value: date });
  }

  /** 清除 */
  clear(): void {
    this.value = '';
    this.onInput.emit({ type: 'clear', value: '' });
  }

  /** 搜索 */
  onSearch(): void {
    const date = this.value ? format(this.value, this.format) : '';
    this.onInput.emit({ type: 'search', value: date });
  }

}


