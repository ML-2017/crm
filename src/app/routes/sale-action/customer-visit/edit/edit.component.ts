import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { VisitService } from '../../../../service/visit.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';
import {
  customerVisitConfig,
  goodsDataConfig,
  contactVisitConfig
} from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-customer-visit-edit',
  templateUrl: './edit.component.html',
})
export class BasisCustomerVisitEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  searchSchema: SFSchema = {
    properties: {},
  };
  /** 拜访客户选择 */
  customerVisitConfig: selectModal = customerVisitConfig({ params: {}, attr: 'customer' });
  /** 拜访客户选择2 */
  contactVisitConfig: selectModal = contactVisitConfig({ params: {}, attr: 'customer' });
  /** 拜访客户 */
  customerVisitData: any;
  /** 部门货品选择 */
  goodsDataConfig: selectModal = goodsDataConfig({ params: {}, }, 'checkbox');
  /** 部门货品 */
  deptGoodsData: any;
  // 客户类型
  customerType = this.cacheService.getNone('ddl')['CUSTOMER_VISIT_CUSTOMER_TYPE'];
  // 拜访形式
  visitType = this.cacheService.getNone('ddl')['CUSTOMER_VISIT_TYPE'];

  constructor(
    private modal: NzModalRef,
    public _visitService: VisitService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_type: [null, [Validators.required]], //客户类型
      customer_name: [null, [Validators.required]], //客户姓名
      customer_id: [null, [Validators.required]], //客户id
      visit_type: [null, [Validators.required]], //拜访形式
      goods_id: [null, [Validators.required]], //拜访产品
      visit_time: [null, [Validators.required]], //拜访时间
      is_return: 0, //是否回访 0否 1是
      return_visit_time: [null], //回访时间
      visit_address: [null], //定位
      longitude: [null], //定位
      latitude: [null], //定位
      visit_content: [null], //拜访内容
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._visitService.customerVisitGet(this.record.id).subscribe(res => {
        if (res.code === 0) {
          if (res.data.customer_type == 3 || res.data.customer_type == 4 || res.data.customer_type == 5) {
            res.data.customer_id = 0
          }
          this.validateForm.patchValue({
            customer_type: res.data.customer_type, //客户类型
            customer_name: res.data.customer_name, //客户姓名
            customer_id: res.data.customer_id, //客户id
            visit_type: res.data.visit_type, //拜访形式
            goods_id: res.data.goods_list.length > 0 ? res.data.goods_list.map(m => m.id) : res.data.goods_list, //拜访产品
            visit_time: res.data.visit_status == 0 ? res.data.intended_visit_time : res.data.visit_time, //拜访时间
            is_return: res.data.is_return == 0 ? false : true, //是否回访
            return_visit_time: res.data.return_visit_time, //回访时间
            visit_content: res.data.visit_content, //拜访内容
            visit_address: res.data.visit_address, //定位
          });
          this.i = res.data;
          this.deptGoodsData = res.data.goods_list
          this.customerVisitData = {
            id: res.data.customer_id,
            name: res.data.customer_name
          }
        }
      });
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
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      if (value.is_return && !value.return_visit_time) {
        this._message.info('请填写回访时间~');
        return
      }
      if (value.customer_type == 3 || value.customer_type == 4 || value.customer_type == 5) {
        value.customer_id = 0
      }
      value.is_return = !value.is_return ? 0 : 1
      value.visit_time = format(value.visit_time, 'YYYY-MM-DD HH:mm')
      value.return_visit_time = value.return_visit_time ? format(value.return_visit_time, 'YYYY-MM-DD HH:mm') : value.return_visit_time
      this._visitService.customerVisitEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }
  /** 医生选择接口数据预处理 */
  contactRes = (data: any[]): any[] => {
    data.forEach((item) => {
      item.name = item.customer.name;
    });
    return data;
  };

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
