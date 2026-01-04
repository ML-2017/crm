import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DiscountService } from '../../../../service/discount.service';
import { AdjustDeptParams } from '../../../../interface/params.interface';

@Component({
  selector: 'app-discount-generate-ticket-bargain-adjust-dept-edit',
  templateUrl: './edit.component.html',
})
export class DiscountGenerateTicketBargainAdjustDeptEditComponent extends BaseForm
  implements OnInit {
  items: any = [];
  i: any;
  ids: any = [];
  code: string = '';
  schema: SFSchema = {
    properties: {
      dept_id: { type: 'string', title: '部门信息' },
    },
    required: ['dept_id'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 16 },
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._discountService.goodsDeptOptions(),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _discountService: DiscountService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {AdjustDeptParams} value
   */
  save(value: AdjustDeptParams) {
    this._discountService.adjustDept(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
