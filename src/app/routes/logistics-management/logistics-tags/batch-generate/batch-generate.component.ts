import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { LogisticsTagsBatchForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-logistics-management-logistics-tags-batch-generate',
  templateUrl: './batch-generate.component.html',
  styleUrls: [],
})
export class LogisticsManagementLogisticsTagsBatchGenerateComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      ddate_start: { type: 'string', title: '发货日期' },
      ddate_end: { type: 'string', title: '发货日期' },
    },
    required: [
      'ddate_start',
      'ddate_end',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $ddate_start: {
      widget: 'date',
      end: 'ddate_end',
    },
    $ddate_end: {
      widget: 'date',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  /**
   * 提交
   * @param {LogisticsTagsBatchForm} value 表单数据
   */
  save(value: LogisticsTagsBatchForm): void {
    this._logisticsManagementService.expressLabelBatchGenerate(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
