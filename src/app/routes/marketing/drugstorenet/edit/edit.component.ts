import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DrugstoreNetForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { DrugStoreService } from '../../../../service/drug-store.service';
import { format } from 'date-fns';
import { ForFilterObjAttr } from '../../../../utils/utils-function';
import { customerConfig, companyConfig, drugstoreConfig, goodsDataConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-drugstorenet-edit',
  templateUrl: './edit.component.html',
})
export class MarketingDrugstorenetEditComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 客户 */
  customer: any;
  /** 货品 */
  goods: any;
  /** 商业公司 */
  company: any;
  /** 医院 */
  drugstore: any;
  /** 状态数据 */
  status: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['DRUGSTORENET.STATUS'];
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({params: {favor: 1, formal: 1}});

  /** 商业公司 */
  companyConfig: selectModal = companyConfig({params: {disabled: 1}});

  /** 货品 */
  goodsConfig: selectModal = goodsDataConfig({params: {disabled: 1}});

  /** 医院 */
  drugstoreConfig: selectModal = drugstoreConfig({params: {disabled: 0}});

  constructor(
    private modal: NzModalRef,
    private _drugStoreService: DrugStoreService,
    private fb: FormBuilder,
    private _injector: Injector
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_id: [ null ],
      company_id: [ null ],
      goods_id: [ null ],
      drugstore_id: [ null ],

      status: [ null, [ Validators.required ] ],
      status_date: [ null ],
      cover_area: [ null ],
      direct_amount: [ null ],
      join_amount: [ null ],
      goal_qty: [ null ],
      real_qty: [ null ],
      other_company: [ null ],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._drugStoreService.viewNet(this.record.id).subscribe((res) => {
        const data = res.data;
        this.i = res.data;
        if (res.code === 0) {
          this.customer = data.customer;
          this.goods = data.goods;
          this.company = data.company;
          this.drugstore = data.drugstore;
          this.validateForm.patchValue({
            customer_id: data.customer_id,
            company_id: data.company_id,
            goods_id: data.goods_id,
            drugstore_id: data.drugstore_id,
            cover_area: data.cover_area,
            direct_amount: data.direct_amount,
            status: String(data.status),
            status_date: data.status_date,
            goal_qty: data.goal_qty,
            real_qty: data.real_qty,
            other_company: data.other_company,
            join_amount: data.join_amount,
          });
        }
      });
    }
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }

  /**
   * 提交表单
   * @param {DrugstoreNetForm} value
   */
  submitForm(value: DrugstoreNetForm): void {
    const obj: DrugstoreNetForm = ForFilterObjAttr(value, [
      'company_id',
      'goods_id',
      'customer_id',
      'drugstore_id',
    ]);
    obj.status_date = obj.status_date ? format(obj.status_date, 'YYYY-MM-DD HH:mm:ss') : null;
    if (this.record.id > 0) {
      this._drugStoreService.editNet(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._drugStoreService.addNet(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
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
}
