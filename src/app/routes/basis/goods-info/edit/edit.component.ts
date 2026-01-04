import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { filterAttr } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { GoodsDgForm } from '../../../../interface/from.interface';
import { goodsDataConfig } from '../../../../selects/index.select';
import { NzMessageService } from 'ng-zorro-antd';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ModalHelper } from '@delon/theme';
import { of } from 'rxjs';
@Component({
  selector: 'app-basis-dept-goods-edit',
  templateUrl: './edit.component.html',
})
export class BasisGoodsInfoEditComponent extends BaseForm implements OnInit {
  confirmModal?: NzModalRef; // For testing by now
  record: any = {};
  i: any;
  sys_company_id: number
  modalHelper: ModalHelper;
  filterField: string[] = [
    'goods_dept_id',
    'goods_id',
    'base_price',
    'ref_price',
    'ref_price_point',
    'point_type',
    'fixed_point',
    'is_major',
    'stander_spec',
    'delivery_terminal_type',
    'status',
    'ref_sale_price',
    'ref_discount_price',
    'business_type',
    'is_control_province'
  ];
  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      goods_dept_id: { type: 'string', title: '部门信息' },
      goods_id: { type: 'string', title: '货品' },
      base_price: { type: 'number', title: '基础价', minimum: 0 },
      ref_price: { type: 'number', title: '参考价', minimum: 0 },
      ref_price_point: { type: 'number', title: '参考价分值', minimum: 0 },
      point_type: {
        type: 'string',
        title: '分值计算方式',
        enum: this.cacheService.getNone('ddl')['DEPT_GOODS.POINT_TYPE'],
      },
      ref_sale_price: { type: 'number', title: '参考开单价', minimum: 0 },
      ref_discount_price: { type: 'number', title: '参考折后价', minimum: 0 },
      business_type: {
        type: 'string',
        title: '开单商业控制',
        enum: this.cacheService.getNone('ddl')['DEPT_GOODS.BUSINESS_TYPE'],
      },
      is_control_province: {
        type: 'string',
        title: '开单省份控制',
        enum: this.cacheService.getNone('ddl')['DEPT_GOODS.SET_PROVINCE'],
      },
      fixed_point: { type: 'number', title: '固定分值' },
      is_major: {
        type: 'string',
        title: '是否重点产品',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      delivery_terminal_type: {
        type: 'string',
        title: '可售终端类型',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE']
      },
      stander_spec: { type: 'number', title: '标准产品规则' },
      status: { type: 'string', title: '状态', default: 1 },
    },
    required: [
      'goods_dept_id',
      'goods_id',
      'base_price',
      'ref_price',
      'ref_price_point',
      'fixed_point',
      'point_type',
      'business_type',
      'is_control_province',
      'status'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $goods_dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._goodsService.goodsDeptOptions(),
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataConfig({ params: { disabled: 0 }, attr: 'goods' }),
    },
    $base_price: {
      placeholder: '请输入基础价',
    },
    $ref_price: {
      placeholder: '请输入参考价',
    },
    $low_price: {
      visibleIf: {
        low_price: (value: any) => {
          return value >= 0;
        },
      },
    },
    $ref_price_point: {
      placeholder: '请选择参考价分值',
    },
    $point_type: {
      placeholder: '请选择分值计算方式',
      widget: 'select',
      allowClear: true,
    },
    $ref_sale_price: {
      placeholder: '请填写参考开单价',
    },
    $ref_discount_price: {
      placeholder: '请填写参考折后价',
    },
    $business_type: {
      placeholder: '请选择开单商业控制',
      widget: 'select',
      allowClear: true,
    },
    $is_control_province: {
      placeholder: '请选择开单省份控制',
      widget: 'select',
      allowClear: true,
    },
    $fixed_point: {
      placeholder: '请输入固定分值',
      visibleIf: {
        point_type: (value: any) => {
          return value === 1;
        },
      },
    },
    $is_major: {
      widget: 'radio',
      placeholder: '请选择是否重点产品',
    },
    $delivery_terminal_type: {
      widget: 'checkbox',
      placeholder: '请选择可售终端',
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
    $status: {
      widget: 'radio',
      asyncData: () =>
        of([
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ]),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _goodsService: GoodsService,
    private _message: NzMessageService,
    private notification: NzNotificationService,
    private _modal: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._goodsService.viewGoodInfo(this.record.id).subscribe(res => {
        if (res.code === 0) {
          if (res.data.delivery_terminal_type) {
            res.data.delivery_terminal_type = res.data.delivery_terminal_type.split(',').map(Number);
          }
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {GoodsDgForm} value
   */
  save(value: GoodsDgForm) {
    value.delivery_terminal_type = value.delivery_terminal_type
      ? value.delivery_terminal_type.join(',')
      : null;
    let priceData: any = {};
    this._goodsService
      .checkFloorPrice(value.goods_dept_id, value.goods_id, value.base_price)
      .subscribe(res => {
        priceData = res.data;
        if (res.code === 0) {
          if (priceData.status === 1) {
            //弹窗提示基础价不得大于底限价
            this.confirmModal = this._modal.confirm({
              nzTitle: `提醒：基础价低于底限价(${priceData.floor_price})元`,
              nzContent: `底限价为${priceData.floor_price},是否确认提交?`,
              nzCancelText: '重新编辑',
              nzOkText: '确认提交',
              nzOnOk: () =>
                new Promise((resolve, reject) => {
                  if (this.record.id > 0) {
                    this._goodsService
                      .editGoodInfo(
                        this.record.id,
                        filterAttr(this.filterField, value),
                      )
                      .subscribe(res => {
                        if (res.code === 0) {
                          this.modal.close(true);
                          setTimeout(
                            Math.random() > 0.5 ? resolve : reject,
                            500,
                          );
                        }
                      });
                  } else {
                    this._goodsService
                      .addGoodInfo(filterAttr(this.filterField, value))
                      .subscribe(res => {
                        if (res.code === 0) {
                          this.modal.close(true);
                          setTimeout(
                            Math.random() > 0.5 ? resolve : reject,
                            500,
                          );
                        }
                      });
                  }
                }).catch(() => console.log('Oops errors!')),
            });
          } else {
            //  正常流程
            if (this.record.id > 0) {
              this._goodsService
                .editGoodInfo(
                  this.record.id,
                  filterAttr(this.filterField, value),
                )
                .subscribe(res => {
                  if (res.code === 0) {
                    this.modal.close(true);
                  }
                });
            } else {
              this._goodsService
                .addGoodInfo(filterAttr(this.filterField, value))
                .subscribe(res => {
                  if (res.code === 0) {
                    this.modal.close(true);
                  }
                });
            }
          }
        }
      });
    return;
  }

  close() {
    this.modal.destroy();
  }
}
