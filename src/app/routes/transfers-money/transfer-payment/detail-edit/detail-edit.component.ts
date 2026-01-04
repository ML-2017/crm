import { Component, OnInit, Injector, ViewChild, ComponentRef, ViewContainerRef, ComponentFactoryResolver } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { pickBy, isEmpty, isNull } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { TransfersMoneySelectListDhListComponent } from '../../select-list/dh-list/dh-list.component';
import { TransfersMoneySelectListCdListComponent } from '../../select-list/cd-list/cd-list.component';
import { TransfersMoneySelectListQcListComponent } from '../../select-list/qc-list/qc-list.component';
import { TransfersMoneySelectListZkListComponent } from '../../select-list/zk-list/zk-list.component';

@Component({
  selector: 'app-transfers-money-transfer-payment-detail-edit',
  templateUrl: './detail-edit.component.html',
  host: {
    class: 'transfers-money-detail-edit'
  }
})
export class TransfersMoneyTransferPaymentDetailEditComponent extends BaseForm implements OnInit {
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
  validateForm: any = {
    main_id: null,
    sys_company_id: null,
    dh_ids: null,
    cd_ids: null,
    qc_ids: null,
    zk_ids: null,
  };
  /** 电汇 */
  dhInstance: ComponentRef<TransfersMoneySelectListDhListComponent>;
  /** 承兑 */
  cdInstance: ComponentRef<TransfersMoneySelectListCdListComponent>;
  /** 期初 */
  qcInstance: ComponentRef<TransfersMoneySelectListQcListComponent>;
  /** 转款 */
  zkInstance: ComponentRef<TransfersMoneySelectListZkListComponent>;

  // 电汇
  @ViewChild('dhContainer', { read: ViewContainerRef, static: true }) dhContainer: ViewContainerRef;
  // 承兑
  @ViewChild('cdContainer', { read: ViewContainerRef, static: true }) cdContainer: ViewContainerRef;
  // 期初
  @ViewChild('qcContainer', { read: ViewContainerRef, static: true }) qcContainer: ViewContainerRef;
  // 转款
  @ViewChild('zkContainer', { read: ViewContainerRef, static: true }) zkContainer: ViewContainerRef;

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
      this._transfersService.yzkDtlView(this.record.id).subscribe((res) => {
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
        m: 2,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        kx_type: this.deepGet(this.main, 'kx_type'),
        manager_id_from: this.deepGet(this.main, 'manager_id_from'),
        delivery_company_id_from: this.deepGet(this.main, 'delivery_company_id_from'),
        operator_id_from: this.deepGet(this.main, 'operator_id_from'),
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
        m: 2,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        kx_type: this.deepGet(this.main, 'kx_type'),
        manager_id_from: this.deepGet(this.main, 'manager_id_from'),
        delivery_company_id_from: this.deepGet(this.main, 'delivery_company_id_from'),
        operator_id_from: this.deepGet(this.main, 'operator_id_from'),
      };
      this.cdInstance.instance.st.change.subscribe(() => {
        this.validateForm.cd_ids = this.cdInstance.instance.selectedRows.map(m => m.id);
      });
    }

    if (this.qcContainer && this.qcContainer.get(0) == null) {
      this.qcInstance = this.qcContainer.createComponent(
        this.factoryResolver.resolveComponentFactory(TransfersMoneySelectListQcListComponent)
      );
      this.qcInstance.instance.listQueryParams = {
        m: 2,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        kx_type: this.deepGet(this.main, 'kx_type'),
        dk_type: this.deepGet(this.main, 'dk_type'),
        delivery_company_id_from: this.deepGet(this.main, 'delivery_company_id_from'),
        operator_id_from: this.deepGet(this.main, 'operator_id_from'),
      };
      this.qcInstance.instance.st.change.subscribe(() => {
        this.validateForm.qc_ids = this.qcInstance.instance.selectedRows.map(m => m.id);
      });
    }

    if (this.zkContainer && this.zkContainer.get(0) == null) {
      this.zkInstance = this.zkContainer.createComponent(
        this.factoryResolver.resolveComponentFactory(TransfersMoneySelectListZkListComponent)
      );
      this.zkInstance.instance.listQueryParams = {
        m: 2,
        sys_company_id: this.deepGet(this.main, 'sys_company.id'),
        kx_type: this.deepGet(this.main, 'kx_type'),
        manager_id_from: this.deepGet(this.main, 'manager_id_from'),
        delivery_company_id_from: this.deepGet(this.main, 'delivery_company_id_from'),
        operator_id_from: this.deepGet(this.main, 'operator_id_from'),
      };
      this.zkInstance.instance.st.change.subscribe(() => {
        this.validateForm.zk_ids = this.zkInstance.instance.selectedRows.map(m => m.id);
      });
    }
  }

  submitForm(): void {
    const params = pickBy(this.validateForm, (o) => {
      return Array.isArray(o) ? !isEmpty(o) : !isNull(o);
    });
    if (this.record.id > 0) {
      this._transfersService.yzkDtlEdit(this.record.id, params).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.yzkDtlAdd(params).subscribe((res) => {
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
