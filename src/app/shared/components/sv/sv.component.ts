import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    ChangeDetectorRef,
    Input,
    OnInit,
    OnChanges,
    ViewChild,
    Host,
    Optional,
    ViewEncapsulation,
  } from '@angular/core';
  import { ACLService } from '@delon/acl';
  import { SVContainerComponent } from '@delon/abc';
  import { InputBoolean, InputNumber, deepGet } from '@delon/util';
  import { SVColumn } from '../../../interface/component/sv.interface';
  import { SVRowSource, SVColumnSource } from './sv-row.directive';

@Component({
  selector: 'fs-sv, [fs-sv]',
  exportAs: 'fs-sv',
  templateUrl: './sv.component.html',
  styleUrls: ['./sv.component.less'],
  host: {
    '[style.display]': '"block"',
    '[style.padding-left.px]': 'paddingValue',
    '[style.padding-right.px]': 'paddingValue',
  },
  providers: [SVRowSource, SVColumnSource],
  preserveWhitespaces: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SVComponent implements OnInit, AfterViewInit, OnChanges {
  deepGet: Function = deepGet;
  @ViewChild('sv-item', { static: true }) svItem: ElementRef;

  // #region fields
  @Input() data: object = null;
  @Input() columns: SVColumn[] = [];
  @Input() optional: string;
  @Input() optionalHelp: string = '';
  @Input() @InputNumber(null) col: number;
  @Input() @InputBoolean(null) default: boolean;
  @Input() type: 'primary' | 'success' | 'danger' | 'warning';

  get paddingValue(): number {
      return this.parent && this.parent.gutter / 2;
  }

  constructor(
      @Host() @Optional() public parent: SVContainerComponent,
      @Optional() private _acl: ACLService,
      private columnSource: SVColumnSource,
      private cd: ChangeDetectorRef) {}

  ngAfterViewInit() {
    this.columnSource.restoreAllRender(this.columns);
    this.cd.detectChanges();
  }

  ngOnChanges(): void {}

  ngOnInit(): void {
    // 设置列权限过滤
    if (this._acl) {
      this.columns = this.columns.filter(v => this._acl.can(v.acl)).filter(v => v.hidden !== true);
    }
  }

  /**
   * 列显示控制
   * @param {SVColumn} col
   * @returns {boolean}
   */
  colIif(col: SVColumn): boolean {
    return typeof col.iif === undefined || typeof col.iif !== 'function' ? true : col.iif(this.data);
  }
}
