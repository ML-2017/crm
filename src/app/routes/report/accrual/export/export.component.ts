import { Component, OnInit, Injector } from '@angular/core';
import { NzFormatEmitEvent, NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { ReportService } from 'app/service/report.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CacheService } from '@delon/cache';

@Component({
  selector: 'app-report-accrual-export',
  templateUrl: './export.component.html',
})
export class ReportAccrualExportComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;
  nodes = [
    {
      title: '表1 未结算金额',
      key: 'key-1',
      selectable: false,
      children: [
        {
          title: '发货单回款结算表',
          key: 'unsettled-fhd',
          isLeaf: true,
          selectable: false,
        },
        {
          title: 'JS明细表',
          key: 'unsettled-settle',
          isLeaf: true,
          selectable: false,
        },
        {
          title: '剩余尾款',
          key: 'unsettled-remain',
          isLeaf: true,
          selectable: false,
        },
        {
          title: '票折金额',
          key: 'unsettled-ticket',
          isLeaf: true,
          selectable: false,
        },
      ],
    },
    {
      title: '表2 入职应付工资金额',
      key: 'key-2',
      selectable: false,
      children: [
        {
          title: 'JS申请',
          key: 'salary-settlement',
          isLeaf: true,
          selectable: false,
        },
        {
          title: '付款明细',
          key: 'salary-ticket',
          isLeaf: true,
          selectable: false,
        },
      ],
    },
    {
      title: '表3 待计提推广费',
      key: 'promotion-fhd',
      selectable: false,
    },
    {
      title: '表4 已审未付款金额',
      key: 'key-3',
      selectable: false,
      children: [
        {
          title: 'JS申请',
          key: 'audited-unpaid-settlement',
          isLeaf: true,
          selectable: false,
        },
        {
          title: '付款明细',
          key: 'audited-unpaid-payment',
          isLeaf: true,
          selectable: false,
        },
        {
          title: '付款汇总',
          key: 'audited-unpaid-merge',
          isLeaf: true,
          selectable: false,
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _reportService: ReportService,
    private fb: FormBuilder,
    private _cacheService: CacheService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      plan_at: [null, [Validators.required]],
      types: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record) {
      this.validateForm.patchValue(this.record);
    }
  }

  /** 结束日期禁用条件 */
  disabledDate = (endValue: Date): boolean => {
    if (!endValue) {
      return false;
    }
    return endValue > new Date();
  };

  /** 提交生成表单 */
  submitForm(value: any) {
    this.dateFormat(value, 'plan_at', 'YYYY-MM');
    //过滤
    value.types = value.types.filter((item: any) => {
      return item.indexOf('key-') != 0;
    });
    this._cacheService.set('accrual_edit_val', value);

    this._reportService.generateAccrual(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  /**
   * 选择树
   * @param {NzFormatEmitEvent} e
   */
  treeCheckChange(event: NzFormatEmitEvent): void {
    const keys = event.keys || [];
    //添加选中的子节点
    event.checkedKeys.forEach(item => {
      if (item.level == 0) {
        if (item.children.length) {
          item.children.forEach(element => {
            keys.push(element.key);
          });
        }
      }
    });
    this.validateForm.get('types').setValue(keys);
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
    console.log(this.validateForm.value);
  }

  close() {
    this.modal.destroy();
  }
}
