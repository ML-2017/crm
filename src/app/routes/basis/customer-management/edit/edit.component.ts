import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { first } from 'lodash';
import { SFSchema, SFUISchema } from '@delon/form';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { regionExcision, mergeAttribute } from '../../../../utils/utils';
import { CustomerForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { idCard } from '../../../../utils/form-validator';
import { ufCustomerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-customer-management-edit',
  templateUrl: './edit.component.html',
})
export class BasisCustomerManagementEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  promoter_id: number;
  /** 当前选择的业务省份 */
  bus_province: string;
  /** 业务员数据 */
  uf_salesman: string;
  /** 重写父级fromItemKeys */
  fromItemKeys: string[] = ['province_id', 'city_id'];

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '客户名称', description: '客户名称不能包含空格且只能输入汉字' },
      idcard: { type: 'string', title: '身份证号码', readOnly: true },
      cascader: { type: 'string', title: '业务省份/城市', enum: this._cacheService.getNone('city') },
      reg_province_id: { type: 'string', title: '公司省份', enum: this._cacheService.getNone('province') },
      source: { type: 'string', title: '来源', enum: this._cacheService.getNone('ddl')['CUSTOMER.SOURCE'] },
      type: { type: 'string', title: '客户性质', enum: this._cacheService.getNone('ddl')['CUSTOMER.TYPE'] },
      business_type: { type: 'string', title: '业务性质', enum: this._cacheService.getNone('ddl')['CUSTOMER.BUSINESS_TYPE'] },
      terminal: { type: 'string', title: '网络终端', enum: this._cacheService.getNone('ddl')['CUSTOMER.TERMINAL'] },
      agent_type: { type: 'string', title: '代理人性质', enum: this._cacheService.getNone('ddl')['CUSTOMER.AGENT_TYPE'] },
      operator_id: { type: 'string', title: '绑定ERP业务员' },
      desc: { type: 'string', title: '网络状况', enum: this._cacheService.getNone('ddl')['CUSTOMER.TERMINAL'] },
      level: { type: 'string', title: '学术水平' },
      memo: { type: 'string', title: '备注' },
      status: {
        type: 'string',
        title: '客户状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
        default: true,
      },
    },
    required: ['name', 'cascader', 'reg_province_id', 'source'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
      order: ['name', 'idcard', 'cascader', 'reg_province_id', 'source', '*'],
    },
    $name: {
      placeholder: '请填写客户名称',
      change: (value) => {
        // 去掉所有空格，只能输入汉字
        const removeAllSpaces = (str) => {
          return str.replace(/[^\u4e00-\u9fa5]/g, '');
        }

        if (this.sf) {
          this.sf.setValue('/name', removeAllSpaces(value));
        }
      }
    },
    $idcard: {
      placeholder: '请填写身份证号码',
    },
    $cascader: {
      placeholder: '请选择业务省/市',
      widget: 'cascader',
      showSearch: true,
      allowClear: true,
      change: (value) => {
        const province = this._cacheService.getNone('province');
        if (Array.isArray(province)) {
          this.bus_province = first(province.filter(item => item.value == first(value)).map(m => m.label));
        }
      }
    },
    $reg_province_id: {
      placeholder: '请选择公司所属省份',
      widget: 'select',
      allowClear: true,
    },
    $source: {
      placeholder: '请选择来源途径',
      widget: 'select',
      allowClear: true,
    },
    $type: {
      placeholder: '请选择客户性质',
      widget: 'select',
      allowClear: true,
    },
    $agent_type: {
      placeholder: '请选择代理人性质',
      widget: 'select',
      allowClear: true,
    },
    $operator_id: {
      placeholder: '请选择业务员',
      widget: 'select-modal',
      config: ufCustomerConfig({
        attr: 'operator',
        params: () => {
          return {
            sys_company_id: this.deepGet(this.record, 'sys_company.id')
          }
        },
      }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/idcard', this.deepGet(item[0], 'idcard'));
        }
      }
    },
    $business_type: {
      placeholder: '请选择业务性质',
      widget: 'select',
      allowClear: true,
    },
    $terminal: {
      placeholder: '请选择网络终端',
      widget: 'select',
      allowClear: true,
    },
    $desc: {
      placeholder: '请填写网络状况',
      widget: 'textarea',
      validator: (value: string) => {
        if (value) {
          return value && value.length <= 200 ? [] : [{ keyword: 'maxLength', message: '长度不能大于200' }];
        }
      },
      autosize: { minRows: 3 },
    },
    $level: {
      placeholder: '请填写学术水平',
      widget: 'textarea',
      validator: (value: string) => {
        if (value) {
          return value && value.length <= 200 ? [] : [{ keyword: 'maxLength', message: '长度不能大于200' }];
        }
      },
      autosize: { minRows: 3 },
    },
    $memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      validator: (value: string) => {
        if (value) {
          return value && value.length <= 200 ? [] : [{ keyword: 'maxLength', message: '长度不能大于200' }];
        }
      },
      autosize: { minRows: 3 },
    },
    $status: {
      widget: 'radio',
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _modalService: NzModalService,
    private _cacheService: CacheService,
    private _customerManage: CustomerManagementService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._customerManage.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = mergeAttribute(res.data, ['province_id', 'city_id'], 'cascader');
          this.bus_province = res.data.province_name;
          this.uf_salesman = res.data.uf_dept_name;
          this.readOnlys = ['idcard'];
        }
      });
    }
  }

  /**
   * @param {CustomerForm} value
   */
  submit(value): void {
    const params = regionExcision(value, ['province_id', 'city_id']);
    if (this.promoter_id) params['promoter_id'] = this.promoter_id;
    if (this.record.id > 0) {
      this._customerManage.save(this.record.id, params as CustomerForm).subscribe((res) => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._customerManage.add(params as CustomerForm).subscribe(res => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  /**
   * 提交
   * @param {CustomerForm} value
   */
  save(value: CustomerForm) {
    value = this.filterAttribute(value);
    if (this.bus_province.includes(this.uf_salesman) || !this.uf_salesman) {
      this.submit(value);
    } else {
      this._modalService.confirm({
        nzTitle: '提示',
        nzBodyStyle: { padding: '32px 32px 24px' },
        nzContent: `业务省份与业务员省份不一致(${this.bus_province}≠${this.uf_salesman})，确定要保存吗？`,
        nzOnOk: () => {
          this.submit(value);
        }
      });
    }
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
