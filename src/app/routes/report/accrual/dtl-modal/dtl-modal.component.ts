import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentFactoryResolver,
} from '@angular/core';
import { NzFormatEmitEvent, NzModalRef } from 'ng-zorro-antd';
import { STColumn } from '@delon/abc';
import { BaseForm } from '../../../base-form';
import { ReportService } from 'app/service/report.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CacheService } from '@delon/cache';

@Component({
  selector: 'app-report-accrual-dtl-modal',
  templateUrl: './dtl-modal.component.html',
  styleUrls: ['./dtl-modal.component.less'],
})
export class ReportAccrualDtlModalComponent extends BaseForm implements OnInit {
  record: any = {};
  keys: any[] = [];
  title: string = '';
  salary_settlement = 'salary_settlement';
  /** 相关模块标签 值 */
  tabNavsData: any = {};

  tabsIndex: number = null;

  // 表格utl
  excelUrl: string = '/attach/preview-attach-for-excel';

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _reportService: ReportService,
    private factory: ComponentFactoryResolver,
    private fb: FormBuilder,
    private _cacheService: CacheService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    console.log("px",this.record)
    const baseUrl = '/attach/preview-attach-for-excel';
    this.keys.forEach(key => {
      this.tabNavsData[key] = this.record[key];
    });
    
    
  }

  close() {
    this.modal.destroy();
  }
}
