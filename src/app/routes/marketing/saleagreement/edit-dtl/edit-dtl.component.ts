import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { BaseForm } from '../../../base-form';
import { AgreementDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { ForFilterObjAttr } from '../../../../utils/utils-function';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { goodsDataConfig, goodsDgConfig } from '../../../../selects/index.select';
import { isEmpty, cloneDeep } from 'lodash';
import { isNumber } from 'util';
import store from 'store';

@Component({
  selector: 'app-marketing-saleagreement-edit-dtl',
  templateUrl: './edit-dtl.component.html',
  styleUrls: ['../view.less'],
})
export class MarketingSaleagreementEditDtlComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  /** 主单数据 */
  mainRecord: any;
  /** 按钮类型 */
  addType: any;
  /** 表单 */
  validateForm: FormGroup;
  /** 协议主单ID */
  agreementId: number;
  /** 货品 */
  goods: any;
  /** 任务量类别 */
  taskType: any[] = this.cacheService.getNone('ddl')['SALE_AGREEMENT_DTL.TASK_TYPE'];
  /** 销量单位 */
  discountUnitOptions: any[] = this.cacheService.getNone('ddl')['AGREEMENT_DTL.DISCOUNT_UNIT'];

  /** 货品 */
  goodsConfig: selectModal = null;

  constructor(
    private _fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _saleagreementService: SaleagreementService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      goods_id: [null, [Validators.required]],
      price: [null], //供货价
      l1_price: [null], //一级商业分销价
      l2_price: [null], //二级商业分销价
      purchase_price: [null], //终端采购价
      retail_price: [null], //终端零售价

      //月度任务量
      agreement_monthly: this._fb.group({
        m_task_type: [null], //任务量类别
        m1: [null],
        m2: [null],
        m3: [null],
        m4: [null],
        m5: [null],
        m6: [null],
        m7: [null],
        m8: [null],
        m9: [null],
        m10: [null],
        m11: [null],
        m12: [null],
      }),

      //季度任务量
      agreement_season: this._fb.group({
        s_task_type: [null], //任务量类别
        s1: [null],
        s2: [null],
        s3: [null],
        s4: [null],
      }),

      //全年开发进展
      sum_season: [null], //全年开发进度
      sum_month: [null], //全年任务量

      //通用协议 - 补充协议
      attid2: [null], //编号
      fee2: [null], //补充费
      task_qty2: [null], //补充任务量
      task_type2: [null], //补充任务量类别
      sign_date2: [null], //补充协议签署日期
      remark2: [null], //补充协议备注

      //推广协议
      fee: [null], //推广费

      //购销协议
      buysell_quantity: [null], //数量
      buysell_price: [null], //单价
      buysell_total_amount: [null], //总金额
      buysell_exclude_tax: [null], //不含税金额

      //折扣协议
      discount_range: [null], //折扣时间范围
      discount_sales: [null], // 期限内达到销量
      discount_unit: [null], //销售单位
      discount: [null], //销售折扣

      //大产品开发协议
      big_product_bond: [null], //开发保证金
      big_product_area: [null], //区域
      big_product_hospital_name: [null], //医院名称
      big_product_hospital_level: [null], //医院等级
      big_product_cycle: [null], //开发期
      big_product_support: [null], //开发支持(元)
      big_product_season_buy: [null], //三个月医院采购量
      big_product_award: [null], //开发奖励金额

      //居间推广协议
      ju_buy_price: [null], //商业采购价
      ju_bid_price: [null], //平台中标价

      //医院推广销量
      agreement_h_promote_sales: this._fb.array([
        this._fb.group({
          hospital_level: [3],
          dev_month_sales: [null],
          pro_month_sales: [null],
        }),
        this._fb.group({
          hospital_level: [2],
          dev_month_sales: [null],
          pro_month_sales: [null],
        }),
        this._fb.group({
          hospital_level: [1],
          dev_month_sales: [null],
          pro_month_sales: [null],
        }),
      ]), //商业采购价
    });
  }

  get hPromoteArray(): FormArray {
    return this.validateForm.get('agreement_h_promote_sales') as FormArray;
  }

  ngOnInit(): void {
    const type: number = this.mainRecord.type || -1;
    // 判断显示供货价格
    if ([3, 5, 1, 4, 7].indexOf(type) > -1) {
      //添加必填验证
      this.validateForm.get('price').setValidators([Validators.required]);
    }
    // 判断显示购销协议
    if ([2, 6].indexOf(type) > -1) {
      //添加必填验证
      this.validateForm.get('buysell_price').setValidators([Validators.required]);
      this.validateForm.get('buysell_quantity').setValidators([Validators.required]);
    }
    // 判断显示大产品开发协议
    if (type == 8) {
      //添加必填验证
      this.validateForm.get('big_product_bond').setValidators([Validators.required]);
    }
    // 判断显示居间推广协议
    if (type == 10) {
      //添加必填验证
      this.validateForm.get('ju_buy_price').setValidators([Validators.required]);
    }
    if (this.addType == 'all') {
      this.goodsConfig = goodsDataConfig({
        params: {
          disabled: 1,
          sys_company_id: this.deepGet(this.mainRecord, 'sys_company.id'),
        },
      });
    } else {
      this.goodsConfig = goodsDgConfig({
        params: {
          disabled: 1,
          sys_company_id: this.deepGet(this.mainRecord, 'sys_company.id'),
          dept_id: store.get('user').dept_id,
          // is_just_show_goods: 1
        },
      });
    }
    if (this.record.id > 0)
      this._saleagreementService.viewDtl(this.record.id).subscribe(res => {
        const data = this.i = cloneDeep(res.data);
        data.goods.goods = data.goods
        this.goods = data.goods;
        //hack
        data['agreement_monthly'] = data.agreement_monthly || {};
        data['agreement_season'] = data.agreement_season || {};
        data['agreement_h_promote_sales'] = data.agreement_h_promote_sales || [];
        data['discount_range'] = data.discount_start && data.discount_end ? [data.discount_start, data.discount_end] : null;
        this.validateForm.patchValue(data);
      });
  }

  sumbit(value: AgreementDtlForm) {
    value = ForFilterObjAttr(value, ['goods_id']);
    this.dateFormat(value, 'sign_date, sign_date2, discount_range');
    value['discount_start'] = isEmpty(value['discount_range']) ? null : value['discount_range'][0];
    value['discount_end'] = isEmpty(value['discount_range']) ? null : value['discount_range'][1];
    delete value['discount_range'];

    const data: any = JSON.parse(JSON.stringify(value));
    const type: number = this.mainRecord.type || -1;

    data.agreement_id = this.agreementId;

    // 判断无月度任务量
    if ([1, 4, 7, 10].indexOf(type) == -1) {
      data.agreement_monthly = {};
    }

    // 判断无季度任务量
    if ([1, 4, 7].indexOf(type) == -1) {
      data.agreement_season = {};
    }

    // 判断无医院推广销量
    if (type != 10) {
      data.agreement_h_promote_sales = null;
    }


    if (this.record.id > 0) {
      this._saleagreementService.editDtl(this.record.id, data).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._saleagreementService.addDtl(data).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  // 计算不含税金额
  toCalculateBuysell(): void {
    const price = this.validateForm.value.buysell_price;
    const quantity = this.validateForm.value.buysell_quantity;
    const value = (price * quantity / 1.13).toFixed(2);
    //判断为购销合同
    if ([2, 6].includes(this.mainRecord.type) && isNumber(price) && isNumber(quantity)) {
      this.validateForm.get('buysell_exclude_tax').setValue(value);
    }
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  close() {
    this.modal.destroy();
  }
}
