import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { FlowService } from '../../../../service/flow.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { compManageCompanyConfig, goodsDataConfig } from '../../../../selects/index.select';
import { format } from 'date-fns';
import { warehousingRegistrationForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-flow-warehousing-registration-edit',
  templateUrl: './edit.component.html',
})
export class FlowWarehousingRegistrationEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 配送公司选择 */
  compManageCompanyConfig: selectModal = compManageCompanyConfig({ params: {} });
  /** 配送公司 */
  delivery_company: any
  /** 货品选择 */
  goodsDataConfig: selectModal = goodsDataConfig({ params: {} });
  /** 货品 */
  goods: any
  /** 出入库类型 */
  operateType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['DELIVERY_COMPANY_OPERATE_TYPE'];
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _flowService: FlowService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      delivery_company_id: [null, [Validators.required]],
      goods_id: [null, [Validators.required]],
      operate_type: [null, [Validators.required]],
      operate_time: [null, [Validators.required]],
      number: [null, [Validators.required]],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._flowService.viewCompOtherInventory(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            delivery_company_id: res.data.delivery_company_id,
            goods_id: res.data.goods_id,
            operate_type: res.data.operate_type,
            operate_time: res.data.operate_time,
            number: res.data.number,
            memo: res.data.memo,
          });
          this.delivery_company = {
            delivery_company_id: res.data.delivery_company_id,
            delivery_company_name: this.deepGet(res.data, 'delivery_company.name')
          }
          this.goods = res.data.goods
          this.i = res.data;
        }
      });
    }

  }
  /**
   * 提交表单
   * @param {any} warehousingRegistrationForm
   */
  submitForm(value: warehousingRegistrationForm): void {
    value.operate_time = format(value.operate_time, 'YYYY-MM-DD HH:mm:ss')
    if (this.record.id > 0) {
      this._flowService.editCompOtherInventory(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addCompOtherInventory(value).subscribe((res) => {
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

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
