import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { companyConfig } from '../../../../selects/index.select';
import { NzModalRef } from 'ng-zorro-antd';
@Component({
  selector: 'app-logistics-management-fee-exemption-bind-products',
  templateUrl: './bind-products.component.html',
})
export class LogisticsManagementFeeExemptionBindProductsComponent extends TableBasis
  implements OnInit {
  record: any = {};
  i: any;
  url: string = '';
  /** 表单 */
  validateForm: FormGroup;
  /** 品类信息选择 */
  companyConfig: selectModal = companyConfig({ params: { status: 1, is_valid: 1 } }, 'checkbox');

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '配送公司', index: 'name' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      buttons: [
        {
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (record) => {
            this._logisticsManagementService.removeRelaBusiness(this.record.id, [record.id]).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          }
        },
      ]
    }
  ];
  constructor(
    private _logisticsManagementService: LogisticsManagementService,
    private _injector: Injector,
    private fb: FormBuilder,
    private nzModal: NzModalRef,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      ids: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.url = `/delivery-fee-exempt/get-rela-business?id=${this.i.id}`;
    this.STConfig.ps = 5
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any) {
    this._logisticsManagementService.relaBusiness(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
        this.validateForm.reset();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._logisticsManagementService.removeRelaBusiness(this.record.id, ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 关闭 */
  close() {
    this.nzModal.destroy();
  }
}
