import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { of } from 'rxjs';
import { last } from 'lodash';
import { map } from 'rxjs/operators';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalerecordPayee } from '../../../../interface/from.interface';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { isNum, tels, idCard } from '../../../../utils/form-validator';
import { mergeRegionId } from '../../../../utils/utils';
import { LastPayeeInfoParams } from '../../../../interface/from.interface';

@Component({
  selector: 'app-marketing-salerecord-payee-edit',
  templateUrl: './payee-edit.component.html',
})
export class MarketingSalerecordPayeeEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  curent_company_name: string = '';
  schema: SFSchema = {
    properties: {
      sale_record_id: { type: 'string', title: '主单ID' },
      is_company: { type: 'string', title: '是否公司', default: 0 },
      name: { type: 'string', title: '收款人姓名' },
      promoter_cmaf_id: {
        type: 'string',
        title: '收款人',
        description:
          '注意：收款人为公司时，公司名称必须通过资质认定，如公司在系统中不存在，请联系管理员。',
      },
      id_card_no: { type: 'string', title: '身份证号', description: '多个请用英文逗号隔开' },
      mobile: { type: 'string', title: '联系电话', description: '多个请用英文逗号隔开' },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
      },
      district_ids: {
        type: 'string',
        title: '开户所在地',
        enum: this.cacheService.getNone('district'),
      },
      bank_deposit: { type: 'string', title: '开户行' },
      bank_account: { type: 'string', title: '银行账号' },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sale_record_id',
      'name',
      'promoter_cmaf_id',
      'is_company',
      'type',
      'district_ids',
      'id_card_no',
      "mobile"
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $sale_record_id: {
      hidden: true,
      placeholder: '请填写主单ID',
    },
    $name: {
      placeholder: '请填写收款人姓名',
      visibleIf: {
        is_company: (value: any) => {
          return value === 0;
        },
      },
      change: value => {
        this.getLastPayeeInfo({ is_company: 0, name: value })
      },
    },
    $promoter_cmaf_id: {
      widget: 'select',
      placeholder: '请选择收款人',
      allowClear: true,
      showSearch: true,
      serverSearch: true,
      visibleIf: {
        is_company: (value: any) => {
          return value === 1;
        },
      },
      asyncData: () => {
        return of(this.defaultPayeeList);
      },
      onSearch: text => {
        return this._saleRecordService
          .promoterCmafSelectList(text)
          .pipe(
            map(m => {
              this.payeeList = m.data;
              return m.data.map(v => {
                return {
                  label: `${v.promoter_company}-${v.promoter_name}-${v.app_date}`,
                  value: v.id,
                };
              });
            }),
          )
          .toPromise();
      },
      change: value => {
        const payee = this.payeeList.filter(v => v.id == value)[0];
        this.curent_company_name = payee.promoter_company;
        this.defaultPayeeList = [
          {
            label: payee.promoter_company,
            value: payee.id,
          },
        ]
        this.getLastPayeeInfo({ is_company: 1, name: payee.promoter_company })
      },
    },
    $is_company: {
      widget: 'radio',
      placeholder: '请选择是否公司',
      asyncData: () => {
        return of([
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ]);
      },
      change: value => {
        this.defaultPayeeList = [];
        this.setRequired(value, false);
      },
    },
    $id_card_no: {
      placeholder: '请填写身份证号',
      validator: (value: string) => {
        return idCard(value);
      },
      visibleIf: {
        is_company: (value: any) => {
          return value === 0;
        },
      },
    },
    $mobile: {
      placeholder: '请填写联系电话',
      validator: tels,
      visibleIf: {
        is_company: (value: any) => {
          return value === 0;
        },
      },
    },
    $type: {
      widget: 'select',
      placeholder: '请选择类型',
      allowClear: true,
      visibleIf: {
        is_company: (value: any) => {
          return value === 1;
        },
      },
    },
    $district_ids: {
      widget: 'cascader',
      placeholder: '请选择开户所在地',
      showSearch: true,
      allowClear: true,
      visibleIf: {
        is_company: (value: any) => {
          return value === 1;
        },
      },
    },
    $bank_deposit: {
      placeholder: '请填写开户行',
    },
    $bank_account: {
      placeholder: '请填写银行账号',
      validator: (value: string) => {
        return isNum(value);
      },
    },
    $memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };
  /** 收款人 */
  payeeList: any[];
  /** 编辑时默认收款人 */
  defaultPayeeList: any[];

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.schema.properties.sale_record_id.default = this.record.sale_record_id;
    if (this.record.id > 0) {
      this._saleRecordService.viewPayee(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = mergeRegionId(
            res.data,
            ['province_id', 'city_id', 'district_id'],
            'district_ids',
          );
          if (res.data.is_company === 1 && res.data.promoter_cmaf) {
            this.i.promoter_cmaf_id = res.data.promoter_cmaf.id;
            this.curent_company_name = res.data.promoter_cmaf.promoter_company;
            this.defaultPayeeList = [
              {
                label: res.data.promoter_cmaf.promoter_company,
                value: res.data.promoter_cmaf.id,
              },
            ];
          }
          this.setRequired(res.data.is_company, false);
        }
      });
    }
  }
  /**
   * 获取最新收款人信息
   */
  getLastPayeeInfo(params: LastPayeeInfoParams): any {
    this._saleRecordService.getLastPayeeInfo(params).subscribe(res => {
      if (res.code === 0 && res.data) {
        if (params.is_company == 0) {
          this.sf.value.id_card_no = res.data.id_card_no;
          this.sf.value.mobile = res.data.mobile;
          this.sf.value.bank_deposit = res.data.bank_deposit;
          this.sf.value.bank_account = res.data.bank_account;
        } else {
          this.sf.value.type = res.data.type;
          this.sf.value.district_ids = [res.data.province_id, res.data.city_id, res.data.district_id];
          this.sf.value.bank_deposit = res.data.bank_deposit;
          this.sf.value.bank_account = res.data.bank_account;
        }
        this.setRequired(params.is_company, false);
      }

    });
  }

  /**复制推广人 */
  copyPromoter() {
    this.setRequired(0, true)
  }

  /** 设置必填 */
  setRequired(value: number, isCopy: boolean): void {
    if (value == 1) {
      this.schema.required = [
        'sale_record_id',
        'is_company',
        'type',
        'district_ids',
        'promoter_cmaf_id',
      ];
    } else if (value == 0) {
      this.schema.required = [
        'sale_record_id',
        'name',
        'is_company',
        'id_card_no',
        "mobile"
      ];
    }
    setTimeout(() => {
      if (isCopy) {
        this.sf.formData = {
          ...this.sf.value,
          is_company: 0,
          name: this.record.name,
          id_card_no: this.record.id_card_no,
          mobile: this.record.mobile
        };
      } else {
        const v = this.sf.value;
        this.sf.formData = v;
      }
      this.sf.refreshSchema();
    });
  }

  save(value: SalerecordPayee) {
    let data = JSON.parse(JSON.stringify(value))
    data.district_id = last(data.district_ids);
    if (data.is_company == 0) {
      delete data.type;
      delete data.district_ids;
      delete data.district_id;
      delete data.promoter_cmaf_id;
    } else {
      delete data.id_card_no;
      data.mobile = null
      data.name = this.curent_company_name;
    }
    if (this.record.id > 0) {
      this._saleRecordService
        .editPayee(this.record.id, data)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._saleRecordService.addPayee(data).subscribe(res => {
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
