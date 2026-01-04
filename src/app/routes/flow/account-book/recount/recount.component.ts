import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { recountForm } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/index.select';
import { format } from 'date-fns';
import { DataSendService } from '../../../../service/data-send.service';
@Component({
  selector: 'app-flow-account-book-recount',
  templateUrl: './recount.component.html',
})
export class FlowAccountBookRecountComponent extends BaseForm
  implements OnInit {
  record: any = {};
  /**计时器 */
  timer: any = null;
  i: any;
  schema: SFSchema = {
    properties: {
      delivery_company_id: { type: 'string', title: '商业公司' },
      date: { type: 'string', title: '重算开始月份', default: format(new Date(), 'YYYY-MM'), },
    },
    required: ['delivery_company_id', 'date'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({ params: { is_my: 1 }, attr: 'company' }),
    },
    $date: {
      widget: 'date',
      mode: 'month',
      placeholder: '请选择开发月份',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
    public msg: NzMessageService,
    public dataSend: DataSendService,
    private notification: NzNotificationService
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {any} recountForm
   */
  save(value: recountForm) {
    this._flowService.batchCalculate(this.filterAttribute(value)).subscribe(res => {
      if (res.code === 0) {
        this.msg.success(res.msg);
        this.modal.close();
        this.timer = setInterval(() => {
          this._flowService
            .getBatchCalculateStatus(res.data.calc_key)
            .subscribe(res => {
              if (res.code === 0) {
                if (res.data.status === '2') {
                  clearInterval(this.timer);
                  this.deleteCalcCacheKey(res.data.calc_key);
                  this.dataSend.notify('batchCalculate');
                  this.notification.create('success', '商业进销存计算完成', '', { nzDuration: 0 });
                }
              }
            });
        }, 10000);
      }
    });
  }

  // 删除缓存
  deleteCalcCacheKey(calc_key: string): void {
    this._flowService.deleteCalcCacheKey(calc_key).subscribe(res => {});
  }

  close() {
    this.modal.destroy();
  }
}
