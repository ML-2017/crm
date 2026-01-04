import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DiscountService } from '../../../../service/discount.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { filterSysCompany } from '../../../../utils/utils';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { merge } from 'lodash';
import { filterObjEmpty } from '../../../../utils/utils-function';
import {
  customerConfig,
  companyConfig,
  promoterConfig,
  goodsDgConfig,
  terminalConfig,
} from '../../../../selects/index.select';
import { TicketDiscountLedgerForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-discount-ticket-discount-ledger-edit',
  templateUrl: './edit.component.html',
})
export class DiscountTicketDiscountLedgerEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  mainRecord: any = {};
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
      },
      dept_id: {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
      },
      delivery_company_id: { type: 'string', title: '商业公司' },
      goods_id: { type: 'string', title: '货品' },
    },
    required: [
      'dept_id',
      'goods_id',
      'delivery_company_id',
      "sys_company_id"
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 80,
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
      dropdownStyle: {
        height: '50vh',
        'overflow-y': 'auto',
      },
      change: () => {
        if (this.sf) {
          this.sf.setValue('/goods_id', null);
        }
      },
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: <selectModal>{
        url: '/goods/dg/select',
        params: { disabled: 0 },
        filterId: 'goods.id',
        attr: 'goods',
        modalSize: 700,
        rowClassName: (item, i) => {
          const isdisabled = item.goods.status == 0 ? 'red' : '';
          return i % 2 ? `${isdisabled} even` : isdisabled;
        },
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'goods.id',
          },
          {
            title: '部门信息',
            index: 'goods_dept.name',
          },
          {
            title: '货品名称',
            index: 'goods.name',
          },
          {
            title: '规格',
            index: 'goods.type',
          },
          {
            title: '所属公司',
            index: 'goods.sys_company.name',
            format: (item) => {
              return `${item.goods.sys_company.name} ${item.goods.status == 0 ? '禁用' : ''}`;
            }
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'goods.id',
          },
          {
            title: '货品名称',
            index: 'goods.name',
          },
          {
            title: '规格',
            index: 'goods.type',
          },
          {
            title: '所属公司',
            index: 'goods.sys_company.name',
          }
        ],
      },
      visibleIf: {
        dept_id: (value: any) => {
          this.ui.$goods_id.config.params['dept_id'] = value;
          return value != null && value !== '';
        },
      },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: companyConfig({ params: { disabled: 1 }, attr: 'company' }),
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _discountService: DiscountService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._discountService.viewTicketDiscountLedger(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          // 合并部门货品到货品部门
          res.data.goods = res.data.goods ? merge({ goods: res.data.goods }, res.data.goods) : null;
          this.i = res.data;
        }
      });
    }
  }

  save(value: TicketDiscountLedgerForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._discountService.editTicketDiscountLedger(this.record.id, filterObjEmpty(value)).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._discountService.addTicketDiscountLedger(filterObjEmpty(value)).subscribe(res => {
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
