import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { MainDataService } from '../../../../service/main-data.service';
import { VisitForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-business-manage-list-edit',
  templateUrl: './edit-detail.component.html',
})
export class BusinessMlistEditDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  type: string;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: this.cacheService.getNone('companies') },
      end_at: { type: 'string', title: '停用日期' },
      remark: { type: 'string', title: '备注' },
    },
    required: ['sys_company_id', 'end_at'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      placeholder: '选择所属公司',
    },
    $end_at: {
      widget: 'date',
      placeholder: '请选择',
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {

    if (this.type == 'edit') {
      this._mainDataService.getSingleBusinessManageview(this.record.id).subscribe(res => (this.i = {
        delivery_company_id: res.data.delivery_company_id, sys_company_id: res.data.sys_company_id,
        end_at: res.data.end_at, remark: res.data.remark
      }));
    }
  }

  /**
   * 提交
   */
  save(value) {
    if (this.type == 'edit') {
      this._mainDataService.editCompanyBindSys(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._mainDataService.addCompanyBindSys(value).subscribe(res => {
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
