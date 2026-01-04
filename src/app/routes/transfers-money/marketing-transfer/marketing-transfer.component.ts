import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { TransfersService } from '../../../service/transfers.service';
import { BaseForm } from '../../base-form';
import { TransferYzkBatchForm } from '../../../interface/from.interface';
import { ufCustomerConfig, ufUserConfig, companyConfig } from '../../../selects/index.select';
import { ModalHelper } from '@delon/theme';
@Component({
  selector: 'app-transfers-money-marketing-transfer',
  templateUrl: './marketing-transfer.component.html',
})
export class TransfersMoneyMarketingTransferComponent extends BaseForm implements OnInit {
  confirmModal?: NzModalRef; // For testing by now
  records: any = {};
  i: any;
  modalHelper: ModalHelper;
  schema: SFSchema = {
    properties: {
      manager_id_to: { type: 'string', title: '转入区域经理' },
      delivery_company_id_to: { type: 'string', title: '转入单位' },
      operator_id_to: { type: 'string', title: '转入业务员' },
      memo: { type: 'string', title: '转款原因' },
    },
    required: ['manager_id_to', 'delivery_company_id_to', 'operator_id_to'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $manager_id_to: {
      widget: 'select-modal',
      placeholder: '请选择转入区域经理',
      config: ufUserConfig({ attr: 'manager', params: {} }),
    },
    $delivery_company_id_to: {
      widget: 'select-modal',
      placeholder: '请选择转入单位',
      config: companyConfig({}),
    },
    $operator_id_to: {
      widget: 'select-modal',
      placeholder: '请选择转入业务员',
      config: ufCustomerConfig({ params: {} }),
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写转款原因',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _transfersService: TransfersService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$manager_id_to.config.params = {
      sys_company_id: this.i.sys_company_id
    };
    this.ui.$delivery_company_id_to.config.params = {
      sys_company_id: this.i.sys_company_id,
      disabled: 0
    };
    this.ui.$operator_id_to.config.params = {
      sys_company_id: this.i.sys_company_id
    };
    this.i.manager_id_to = this.settingsService.user.uf_managers ? this.settingsService.user.uf_managers[this.i.sys_company_id].manager_id : null;
    this.i.manager = this.settingsService.user.uf_managers ? this.settingsService.user.uf_managers[this.i.sys_company_id].manager : null;
  }

  /** 检测转出,转入单位,转出,转入业务员,转出,转入区域经理是否一致 */
  get equalFieldAlike(): boolean {
    const value = this.deepGet(this.sf, 'value');
    const items = this.records;
    if (!value || !this.sf.valid) {
      return false;
    }
    return items.some(item => (
      item.delivery_company_id === value.delivery_company_id_to &&
      item.operator_id === value.operator_id_to &&
      item.manager_id === value.manager_id_to
    ));

  }

  /**
   * 提交
   * @param {TransferYzkBatchForm} value
   */
  save(value: TransferYzkBatchForm) {
    delete value.manager
    this._transfersService.yzkBatchAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
