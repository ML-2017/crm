import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { of } from 'rxjs';
import { GoodsService } from '../../../../service/goods.service';
import { BaseForm } from '../../../base-form';
import { GoodsDataForm } from '../../../../interface/from.interface';
import { nccMaterailConfig, goodsClassConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-goods-edit',
  templateUrl: './edit.component.html',
})
export class BasisGoodsEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
      },
      goods_class_id: { type: 'string', title: '品类信息' },
      name: { type: 'string', title: '名称', maxLength: 100 },
      type: { type: 'string', title: '规格', maxLength: 100 },
      rel: { type: 'number', title: '包装量' },
      min_spec: { type: 'number', title: '最小单位剂量' },
      package_weight: { type: 'number', title: '包装重量(kg)' },
      package_length: { type: 'number', title: '包装长度(mm)' },
      package_width: { type: 'number', title: '包装宽度(mm)' },
      package_height: { type: 'number', title: '包装高度(mm)' },
      unit: { type: 'string', title: '单位', maxLength: 10 },
      sales_tax_rate: { type: 'number', title: '税率' },
      extra_tax: { type: 'number', title: '附加税', default: 0.12 },
      status: { type: 'string', title: '状态', default: true },
      is_major: {
        type: 'string',
        title: '是否重点产品',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      fleeing_goods_deduct: { type: 'number', title: '窜货扣(元/号)', default: 200 },
      is_centralized_goods: {
        type: 'string',
        title: '是否集采产品',
        default: 0,
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      interest_price: { type: 'number', title: '计息价' },
      stander_spec: { type: 'number', title: '标准产品规则' },
      material_ids: { type: 'string', title: '绑定ERP货品' },
      nhsa_code: { type: 'string', title: '医保平台编码'},
      drug_identifier: { type: 'string', title: '药品标识码'},
      gtin: { type: 'string', title: '69码'},
      memo: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: [
      'name',
      'type',
      'rel',
      "min_spec",
      'unit',
      'sys_company_id',
      'extra_tax',
      'sales_tax_rate',
      'goods_class_id',
      'is_centralized_goods'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写货品名称',
    },
    $type: {
      placeholder: '请填写货品规格',
    },
    $rel: {
      placeholder: '请填写包装量',
    },
    $min_spec: {
      placeholder: '请填写最小单位剂量(片/粒/袋/瓶)',
    },
    $unit: {
      placeholder: '请填写单位',
    },
    $package_weight: {
      placeholder: '请填写包装重量(kg)',
    },
    $package_length: {
      placeholder: '请填写包装长度(毫米)',
    },
    $package_width: {
      placeholder: '请填写包装宽度(毫米)',
    },
    $package_height: {
      placeholder: '请填写包装高度(毫米)',
    },
    $sales_tax_rate: {
      validator: value => {
        if (value) {
          const r = /^[+-]?[1-9]?[0-9]*\.[0-9]*$/;
          return value >= 0 && value <= 1 && r.test(value)
            ? []
            : [
              {
                keyword: 'required',
                message: '销售税率 必须介于 0 - 1 之间且格式为小数',
              },
            ];
        }
      },
      placeholder: '请填写税率;必须介于 0 - 1 之间且格式为小数',
    },
    $extra_tax: {
      placeholder: '请填写附加税',
    },
    $status: {
      widget: 'radio',
      asyncData: () =>
        of([
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ]),
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      allowClear: true,
    },
    $material_ids: {
      widget: 'select-modal',
      placeholder: '请选择品类信息',
      config: nccMaterailConfig({ params: { is_finished_goods: 1 }, attr: 'materials', }),

    },
    $is_major: {
      widget: 'radio',
      placeholder: '请选择是否重点产品',
    },
    $fleeing_goods_deduct: {
      placeholder: '请填写窜货扣(元/号)',
    },
    $is_centralized_goods: {
      widget: 'radio',
      placeholder: '请选择是否集采产品',
      change: value => {
        this.sf.setValue('/interest_price', null);
        this.setRequired(value);
      },
    },
    $interest_price: {
      placeholder: '请填写计息价',
    },
    $stander_spec: {
      placeholder: '请填写标准产品规则',
      validator: (value: any) => {
        if (value || value == 0) {
          return value > 0
            ? []
            : [{ keyword: 'required', message: '标准产品规则必须大于0' }];
        }
      },
    },
    $goods_class_id: {
      widget: 'select-modal',
      placeholder: '请选择ERP货品信息',
      config: goodsClassConfig({
        attr: 'goods_class',
      }),
    },
    $nhsa_code: {
      placeholder: '请填写医保平台编码',
    },
    $drug_identifier: {
      placeholder: '请填写药品标识码',
    },
    $gtin: {
      placeholder: '请填写69码',
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _goodsService: GoodsService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._goodsService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.setRequired(res.data.is_centralized_goods);
        }
      });
    }
  }
  /** 设置必填 */
  setRequired(value): void {
    if (value == 1) {
      this.schema.required = ['name',
        'type',
        'rel',
        "min_spec",
        'unit',
        'sys_company_id',
        'extra_tax',
        'sales_tax_rate',
        'goods_class_id',
        'is_centralized_goods',
        'interest_price'];
    } else {
      this.schema.required = ['name',
        'type',
        'rel',
        "min_spec",
        'unit',
        'sys_company_id',
        'extra_tax',
        'sales_tax_rate',
        'goods_class_id',
        'is_centralized_goods'];
    }
    setTimeout(() => {
      const v = this.sf.value;
      this.sf.formData = v;
      this.sf.refreshSchema();
    });
  }
  /**
   * 提交
   * @param {GoodsDataForm} value
   */
  save(value: GoodsDataForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._goodsService.edit(this.record.id, value).subscribe(res => {
        this.modal.close(true);
      });
    } else {
      this._goodsService.add(value).subscribe(res => {
        this.modal.close(true);
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
