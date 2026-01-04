import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { ArrayService } from '@delon/util';
import { RestLogForm } from '../../../../interface/from.interface';
import { customerConfig, promoterConfig, userConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-settlement-rest-log-edit',
  templateUrl: './edit.component.html',
})
export class SettlementRestLogEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: this.cacheService.getNone('companies') },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      dept_name: { type: 'string', title: '部门名称' },
      customer_id: { type: 'string', title: '业务员' },
      customer_name: { type: 'string', title: '业务员名称' },
      creator_id: { type: 'string', title: '区域经理' },
      creator_name: { type: 'string', title: '区域经理名称' },
      promoter_id: { type: 'string', title: '推广人' },
      promoter_name: { type: 'string', title: '推广人名称' },
      amount: { type: 'number', title: '金额' },
      memo: { type: 'string', title: '备注', default: '期初' },
    },
    required: [
      'sys_company_id',
      'dept_id',
      'dept_name',
      'customer_id',
      'customer_name',
      'creator_id',
      'creator_name',
      'promoter_id',
      'promoter_name',
      'amount',
      'memo',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      allowClear: true,
    },
    $dept_id: {
      widget: 'tree-select',
      placeholder: '请选择部门',
      defaultExpandAll: true,
      allowClear: true,
      showSearch: true,
      dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
      change: (value) => {
        const dept = this._injector.get(ArrayService).treeToArr(this.cacheService.getNone('dept')).filter(v => v.key == value);
        if (this.sf) {
          this.sf.setValue('/dept_name', this.deepGet(first(dept), 'title'));
        }
      }
    },
    $dept_name: {
      hidden: true,
      placeholder: '请填写部门名称',
    },
    $customer_id: {
      widget: 'select-modal',
      config: customerConfig({ params: { formal: 1 }, attr: 'customer', showTable: null }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/customer_name', this.deepGet(first(item), 'name'));
        }
      }
    },
    $customer_name: {
      hidden: true,
      placeholder: '请填写业务员名称',
    },
    $creator_id: {
      widget: 'select-modal',
      placeholder: '请选择区转入域经理',
      config: userConfig({ params: { bind_uf: 1 }, attr: 'creator' }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/creator_name', this.deepGet(first(item), 'name'));
        }
      }
    },
    $creator_name: {
      hidden: true,
      placeholder: '请填写区域经理名称',
    },
    $promoter_id: {
      widget: 'select-modal',
      config: promoterConfig({ params: { disabled: 0, favor: 1, is_need_idcard: '1' }, attr: 'promoter' }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/promoter_name', this.deepGet(first(item), 'name'));
        }
      }
    },
    $promoter_name: {
      hidden: true,
      placeholder: '请选择推广人名称',
    },
    $amount: {
      placeholder: '请填写金额',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 6, maxRows: 15 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyService.restLogView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: RestLogForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._settlementApplyService.restLogEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementApplyService.restLogAdd(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
