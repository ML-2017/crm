import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchemaEnumType } from '@delon/form';
import { Observable } from 'rxjs';
import { format } from 'date-fns';
import { first, isEqual } from 'lodash';
import { CourierService } from '../../../../service/courier.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { PostRecordForm  } from '../../../../interface/from.interface';
import { customerConfig, contactConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-post-edit',
  templateUrl: './edit.component.html',
})
export class MarketingPostEditComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 客户 */
  customer: any;
  postOptions: Observable<SFSchemaEnumType[]> = this._courierService.getCourierOptions();
  weightOptions: any[] = this.cacheService.getNone('ddl')['POST.WEIGHT_TYPE'];

  /** 客户选择 */
  customerConfig: selectModal = customerConfig({params: {favor: 1, formal: 1}});

  /** 客户联系人 */
  contactConfig: selectModal = contactConfig({});

  constructor(
    private _modal: NzModalRef,
    private _courierService: CourierService,
    private _injector: Injector,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_id: [null],
      company_id: [null, [Validators.required]],
      express_no: [null, [ Validators.required]],
      mail_date: [null],

      contact_id: [null],
      receiver: [null],
      phone: [null],
      address: [null],
      customer_informed: [0],

      weight_type: [null, [ Validators.required ]],
      weight: [null],
      memo: [null],
    });
  }

  ngOnInit(): void {
    this.contactConfig.params = {
      disabled: 0,
      customer_id: this.deepGet(this.customer, 'id'),
    };
    if (this.record.id > 0) {
      this._courierService.viewRecord(this.record.id).subscribe((res) => {
        const data = res.data;
        this.i = data;
        if (res.code === 0) {
          this.customer = data.customer;
          this.validateForm.patchValue({
            customer_id: data.customer_id,
            company_id: data.company_id,
            express_no: data.express_no,
            mail_date: data.mail_date,
            receiver: data.receiver,
            phone: data.phone,
            address: data.address,
            customer_informed: data.customer_informed,
            weight_type: Number(data.weight_type),
            weight: data.weight,
            memo: data.memo,
          });
        }
      });
    }
  }

  /** 客户选择项变更回调 */
  customerChange(item): void {
    if (!isEqual(first(item), this.customer)) {
      this.validateForm.patchValue({
        receiver: null,
        phone: null,
        address: null,
      });
    }
    this.customer = first(item);
    this.contactConfig.params = {disabled: 0, customer_id: first(item) ? first(item).id : null};
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this._modal.destroy();
  }

  /**
   * 提交表单
   * @param {PostRecordForm} value
   */
  submitForm(value: PostRecordForm): void {
    value.mail_date = value.mail_date ? format(value.mail_date, 'YYYY-MM-DD HH:mm:ss') : null;
    if (this.record.id > 0) {
      this._courierService.editRecord(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this._modal.close(true);
        }
      });
    } else {
      this._courierService.addRecord(value).subscribe((res) => {
        if (res.code === 0) {
          this._modal.close(true);
        }
      });
    }
  }

  /**
   * 客户联系人选择回调
   * @param {any} item
   */
  contactChange(item: any): void {
    this.validateForm.patchValue({
      receiver: first(item).name,
      phone: first(item).mobile,
      address: first(item).address,
    });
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
