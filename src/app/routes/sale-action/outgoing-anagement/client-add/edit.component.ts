import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SaleActionService } from '../../../../service/sale-action.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format, isBefore, isAfter } from 'date-fns';
import {
  customerVisitConfig,
  contactVisitConfig
} from '../../../../selects/index.select';

@Component({
  selector: 'app-sale-action-outgoing-anagement-client-add',
  templateUrl: './edit.component.html',
})
export class SaleActionOutgoingAnagementClientEditComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  // 客户类型
  customerType = this.cacheService.getNone('ddl')['CUSTOMER_VISIT_CUSTOMER_TYPE'];
  /** 拜访客户选择 */
  customerVisitConfig: selectModal = customerVisitConfig({ params: {}, attr: 'customer' });
  /** 拜访客户选择2 */
  contactVisitConfig: selectModal = contactVisitConfig({ params: {}, attr: 'customer' });
  /** 拜访客户 */
  customerVisitData: any;
  searchSchema: SFSchema = {
    properties: {},
  };


  constructor(
    private modal: NzModalRef,
    public _saleActionService: SaleActionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_type: [null, [Validators.required]],
      customer_id: [null],
      customer_name: [null, [Validators.required]],
      intended_visit_time: [null, [Validators.required]],
      action_plan: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record.id) {
      this.validateForm.patchValue({
        intended_visit_time: this.record.start_date
      });
    }
  }

  /**
   * 拜访日期校验
   */
  visitTimeDisabledDate = (current: Date): boolean => {
    return (isBefore(current, format(this.record.start_date, 'YYYY-MM-DD')) ||
      new Date(format(current, 'YYYY-MM-DD')) > new Date(this.record.end_date))
  };

  /**
 * 客户类型值变更回调
 * @param {number} value 变更后的值
 */
  typeChange(value: number): void {
    if (value === 1 || value === 2) {
      this.validateForm.get('customer_id').setValidators([Validators.required]);
    } else {
      this.validateForm.get('customer_id').clearValidators();
    }
  }
  /** 客户选择回调 */
  customerChange(value): void {
    if (value.length > 0) {
      this.validateForm.patchValue({
        customer_name: value[0].name, //客户姓名
      });
    }
  }
  /** 推广人选择回调 */
  contactChange(value): void {
    if (value.length > 0) {
      this.validateForm.patchValue({
        customer_name: value[0].name, //客户姓名
      });
    }
  }

  /** 客户选择接口数据预处理 */
  customerRes = (data: any[]): any[] => {
    data.forEach(item => {
      if (!item.name) {
        item.name = item.customer.name;
      }
    });
    return data;
  };
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    const formattedValue = {
      ...value,
      intended_visit_time: format(value.intended_visit_time, 'YYYY-MM-DD HH:mm'),
    };
    this._saleActionService.addCustomerVisit(this.record.id, formattedValue).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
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

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
