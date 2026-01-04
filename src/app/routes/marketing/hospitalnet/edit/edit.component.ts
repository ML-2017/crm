import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { HospitalService } from '../../../../service/hospital.service';
import { SFSchemaEnumType } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseForm } from '../../../base-form';
import { format } from 'date-fns';
import { ForFilterObjAttr } from '../../../../utils/utils-function';
import { HospitalnetForm } from '../../../../interface/from.interface';
import { customerConfig, companyConfig, hospitalConfig, goodsDataConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-hospitalnet-edit',
  templateUrl: './edit.component.html',
})
export class MarketingHospitalnetEditComponent extends BaseForm implements OnInit {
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
  hospital: any;
  /** 状态数据 */
  status: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['HOSPITALNET.STATUS'];
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({params: {favor: 1, formal: 1}});

  /** 商业公司 */
  companyConfig: selectModal = companyConfig({params: {disabled: 1}});

  /** 货品 */
  goodsConfig: selectModal = goodsDataConfig({params: {disabled: 1}});

  /** 医院 */
  hospitalConfig: selectModal = hospitalConfig({params: {disabled: 0}});

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _hospitalService: HospitalService,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_id: [ null ],
      company_id: [ null ],
      goods_id: [ null ],
      hospital_id: [ null ],

      status: [ null, [ Validators.required ] ],
      status_date: [ null ],
      goal_qty: [ null ],
      real_qty: [ null ],
      other_company: [ null ],
      promoter_name: [ null ],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._hospitalService.viewNet(this.record.id).subscribe((res) => {
        const data = res.data;
        this.i = res.data;
        if (res.code === 0) {
          this.customer = data.customer;
          this.goods = data.goods;
          this.company = data.company;
          this.hospital = data.hospital;
          this.validateForm.patchValue({
            customer_id: data.customer_id,
            company_id: data.company_id,
            goods_id: data.goods_id,
            hospital_id: data.hospital_id,
            status: String(data.status),
            status_date: data.status_date,
            goal_qty: data.goal_qty,
            real_qty: data.real_qty,
            other_company: data.other_company,
            promoter_name: data.promoter_name,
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
   * @param {HospitalnetForm} value
   */
  submitForm(value: HospitalnetForm): void {
    const obj: HospitalnetForm = ForFilterObjAttr(value, ['company_id', 'goods_id', 'customer_id', 'hospital_id']);
    obj.status_date = obj.status_date ? format(obj.status_date, 'YYYY-MM-DD HH:mm:ss') : null;
    if (this.record.id > 0) {
      this._hospitalService.editNet(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._hospitalService.addNet(value).subscribe(res => {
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
