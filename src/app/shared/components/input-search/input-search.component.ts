import { Component, OnInit, AfterViewInit, OnDestroy, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { filter, pluck, debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
    selector: 'fs-input-search',
    templateUrl: './input-search.component.html',
    styleUrls: ['./input-search.component.less'],
    host: {
        '[class.input-search]': 'true',
    }
})

export class InputSearchComponent implements OnInit, AfterViewInit, OnDestroy {
    /** 开启自动搜索 */
    @Input() auto: boolean;
    /** 模糊查询关键字 */
    @Input() searchField: string = 'keyword';
    /** 占位符 */
    @Input() placeholder: string = '请输入关键字搜索';
    /** 输入间隔时间 */
    @Input() debounce: number = 600;
    /** 自定义搜索按钮文字 */
    @Input() buttonText: string = '高级搜索';
    /** 是否开启高级搜索 */
    @Input() isAdvancedSearch: boolean = true;
    /** emit event */
    @Output() onInput = new EventEmitter<{value: string, type: 'refurbish'|'search'|'clear'|'clearAdvanced', searchField: string}>();
    /** emit event */
    @Output() advanced = new EventEmitter<any>();
    /** input value */
    value: string = '';
    /** rxjs 监听事件流 */
    $fromEvent: Subscription;

    @ViewChild('input', { static: true }) input: ElementRef;

    constructor() {}

    ngOnInit(): void {}

    /** 初始化完组件视图及其子视图之后调用 */
    ngAfterViewInit(): void {
        const eventName = this.auto ? 'input' : 'keyup';
        const el = this.input.nativeElement.querySelector('input');
        const $inputEvent: Observable<ElementRef | KeyboardEvent> = fromEvent(el, eventName);
        if (this.auto) {
            this.$fromEvent = $inputEvent.pipe(
                pluck('target', 'value'),
                distinctUntilChanged(),
                // filter((text) => !!text),
                debounceTime(this.debounce),
            ).subscribe((val: string) => {
                this.onInput.emit({type: 'search', value: val, searchField: this.searchField});
            });
        } else {
            this.$fromEvent = $inputEvent.pipe(
                filter((m: KeyboardEvent) => m.keyCode === 13 || m.keyCode === 27),
            ).subscribe((res) => {
                if (res.keyCode === 13) {
                    this.onInput.emit({type: 'search', value: this.value, searchField: this.searchField});
                } else {
                    this.value = '';
                }
            });
        }
    }

    get queryNum(): number | null {
      return this.buttonText.match(/\(([^)]*)\)/) && parseInt(this.buttonText.match(/\(([^)]*)\)/)[1]);
    }

    /** 组件销毁时回调 */
    ngOnDestroy(): void {
        this.$fromEvent.unsubscribe();
    }

    /** 刷新 */
    refurbish(): void {
        this.onInput.emit({type: 'refurbish', value: this.value, searchField: this.searchField});
    }

    /** 清除 */
    clear($event, type: 'clear'|'clearAdvanced'): void {
        $event.stopPropagation();
        if (type === 'clearAdvanced') {
          this.buttonText = this.buttonText.replace(/\(([^)]*)\)/, '');
        } else {
          this.value = '';
        }
        this.onInput.emit({
          type: type,
          value: type === 'clearAdvanced' ? this.value : '',
          searchField: this.searchField
        });
    }

    /** 搜索 */
    onSearch(): void {
        this.onInput.emit({type: 'search', value: this.value, searchField: this.searchField});
    }

    /** 高级搜索 */
    advancedSearch(): void {
        this.advanced.emit();
    }
}
