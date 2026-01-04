import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalereqService } from '../../../../service/salereq.service';
import { changeStockAllocationForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-marketing-underwriting-task-cancel',
  templateUrl: './cancel.component.html',
  styleUrls: [],
})
export class MarketingUnderwritingTaskCancelComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      change_reason: { type: 'string', title: '取消原因' },
    },
    required: [
      'change_reason',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $change_reason: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写取消原因',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {changeStockAllocationForm} value 表单数据
   */
  save(value: changeStockAllocationForm): void {
    this._salereqService.changeStockAllocation(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
