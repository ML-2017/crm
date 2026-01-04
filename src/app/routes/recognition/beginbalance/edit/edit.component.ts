import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { first, merge } from 'lodash';
import { RecognitionService } from '../../../../service/recognition.service';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-recognition-beginbalance-edit',
  templateUrl: './edit.component.html',
})
export class RecognitionBeginbalanceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** ERP客户名称:用于请求参数 */
  ccusname: string;
  /** ERP配送公司名称:用于请求参数 */
  cpersonname: string;
  fromItemKeys: string[] = ['ccusname', 'cpersonname'];

  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      dept_id: { type: 'string', title: '部门' },
      operator_id: { type: 'string', title: '业务员' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['BEGIN_BALANCE.TYPE'] },
      zk_money: { type: 'number', title: '账款余额', minimum: 0, default: null },
      bzj_money: { type: 'number', title: '保证金', minimum: 0, default: null },
      status: { type: 'string', title: '状态', enum: this.cacheService.getNone('ddl')['BEGIN_BALANCE.STATUS'], default: 2 },
    },
    required: [
      'sys_company_id',
      "dept_id",
      'operator_id',
      'delivery_company_id',
      'type',
      'zk_money',
      'bzj_money',
      'status'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        if (this.sf.getValue('/operator_id')) {
          this.sf.setValue('/operator_id', null);
        }
        if (this.sf.getValue('/delivery_company_id')) {
          this.sf.setValue('/delivery_company_id', null);
        }
        if (value) {
          this.ui.$delivery_company_id.config.params.sys_company_id = value;
          this.ui.$operator_id.config.params.sys_company_id = value;
        }
      },
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._recognitionService.goodsDeptOptions(),
    },
    $operator_id: {
      placeholder: '请选择业务员',
      widget: 'select-modal',
      config: ufCustomerConfig({
        params: {},
        attr: 'operator'
      }),
      change: (item) => {
        this.cpersonname = first(item).name;
      }
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({
        params: { disabled: 1 },
        attr: 'delivery_company',
        showTable: null,
      }),
      change: (item) => {
        this.ccusname = first(item).name;
      }
    },
    $type: {
      placeholder: '请选择类型',
      widget: 'select',
      allowClear: true,
    },
    $zk_money: {
      placeholder: '请填写账款余额',
    },
    $bzj_money: {
      placeholder: '请填写保证金',
    },
    $status: {
      placeholder: '请选择状态',
      widget: 'select',
      allowClear: true,
    },
  };

  constructor(
    private modal: NzModalRef,
    private _recognitionService: RecognitionService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._recognitionService.viewBegin(this.record.id).pipe(
        map((m) => {
          m.data = merge({}, m.data, { customer: { uf_code: m.data.delivery_company_id, name: m.data.ccusname } });
          return m;
        }),
      ).subscribe(res => {
        this.i = res.data
        this._recognitionService.getDeptList().subscribe(res => {
          if (res.code === 0) {
            let list = res.data.map(m => m.id)
            if (list.indexOf(this.i.dept_id) == -1) {
              this.sf.setValue('/dept_id', null);
            }
          }
        });
      });
    }

  }

  save(value: any) {
    value.bzj_money = parseFloat(value.bzj_money);
    value.zk_money = parseFloat(value.zk_money);
    value = this.filterAttribute(Object.assign(value, { ccusname: this.ccusname, cpersonname: this.cpersonname }));
    if (this.record.id > 0) {
      this._recognitionService.editBegin(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._recognitionService.addBegin(value).subscribe(res => {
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
