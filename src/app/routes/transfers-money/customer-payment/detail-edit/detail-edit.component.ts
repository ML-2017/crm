import { Component, OnInit, Injector, ViewChild, ComponentRef, ViewContainerRef, ComponentFactoryResolver } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { pickBy, isEmpty, isNull } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { TransferKdkDtlForm } from '../../../../interface/from.interface';
import { TransfersMoneySelectListDhListComponent } from '../../select-list/dh-list/dh-list.component';
import { TransfersMoneySelectListCdListComponent } from '../../select-list/cd-list/cd-list.component';

@Component({
  selector: 'app-transfers-money-customer-payment-detail-edit',
  templateUrl: './detail-edit.component.html',
  host: {
    class: 'transfers-money-detail-edit'
  }
})
export class TransfersMoneyCustomerPaymentDetailEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 主单数据 */
  main: any;
  /** 当前细单TAB标签下标 */
  selectedIndex: number = 0;
  factoryResolver: ComponentFactoryResolver;
  /** 数据验证 */
  validateFormValid: boolean;
  /** 表单数据 */
  validateForm: TransferKdkDtlForm = {
    main_id: null,
    sys_company_id: null,
    dh_ids: null,
    cd_ids: null,
    amount: null,
  };
  /** 电汇 */
  dhInstance: ComponentRef<TransfersMoneySelectListDhListComponent>;
  /** 承兑 */
  cdInstance: ComponentRef<TransfersMoneySelectListCdListComponent>;

  // 电汇
  @ViewChild('dhContainer', { read: ViewContainerRef, static: true }) dhContainer: ViewContainerRef;
  // 承兑
  @ViewChild('cdContainer', { read: ViewContainerRef, static: true }) cdContainer: ViewContainerRef;

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public _transfersService: TransfersService,
  ) {
    super(_injector);
    this.factoryResolver = _injector.get(ComponentFactoryResolver);
  }

  ngOnInit(): void {
    this.validateForm.main_id = this.deepGet(this.main, 'id');
    this.validateForm.sys_company_id = this.deepGet(this.main, 'sys_company.id');
    if (this.record.id > 0) {
      this._transfersService.yfkDtlView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }

    if (this.dhContainer && this.dhContainer.get(0) == null && this.deepGet(this.main, 'dk_type') == 1) {
      this.selectedIndex = 0;
      this.dhInstance = this.dhContainer.createComponent(
        this.factoryResolver.resolveComponentFactory(TransfersMoneySelectListDhListComponent)
      );
      this.dhInstance.instance.listQueryParams = {
        m: 1,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        // customer_code: this.deepGet(this.main, 'operator_id'),
        delivery_company_id: this.deepGet(this.main, 'delivery_company_id')
      };

      this.dhInstance.instance.st.change.subscribe(() => {
        this.validateForm.dh_ids = this.dhInstance.instance.selectedRows.map(m => m.id);
      });
    }

    if (this.cdContainer && this.cdContainer.get(0) == null && this.deepGet(this.main, 'dk_type') == 2) {
      this.selectedIndex = 1;
      this.cdInstance = this.cdContainer.createComponent(
        this.factoryResolver.resolveComponentFactory(TransfersMoneySelectListCdListComponent)
      );
      this.cdInstance.instance.listQueryParams = {
        m: 1,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        // customer_code: this.deepGet(this.main, 'operator_id'),
        delivery_company_id: this.deepGet(this.main, 'delivery_company_id')
      };
      this.cdInstance.instance.st.change.subscribe(() => {
        this.validateForm.cd_ids = this.cdInstance.instance.selectedRows.map(m => m.id);
      });
    }
  }

  submitForm(): void {
    const params = pickBy(this.validateForm, (o) => {
      return Array.isArray(o) ? !isEmpty(o) : !isNull(o);
    });
    if (this.record.id > 0) {
      this._transfersService.kdkDtlEdit(this.record.id, params).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.kdkDtlAdd(params).subscribe((res) => {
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
