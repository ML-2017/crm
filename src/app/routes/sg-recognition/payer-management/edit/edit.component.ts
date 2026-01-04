import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { BaseForm } from '../../../base-form';
import { projectUnitConfig } from '../../../../selects/index.select';
import { isNumChinese } from '../../../../utils/form-validator';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-sg-recognition-payer-management-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class payerManagementEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies'))
      },
      name: { type: 'string', title: '打款人' },
      ncc_project_unit_id: { type: 'string', title: '项目单元' },
      remark: { type: 'string', title: '备注' },
    },
    required: ['sys_company_id', 'name'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        if (value) {
          this.ui.$ncc_project_unit_id.config.params.sys_company_id = value;
        }
        this.sf.setValue('/ncc_project_unit_id', null);
      }
    },
    $name: {
      placeholder: '请填写打款人',
      validator: (value: string) => {
        return isNumChinese(value);
      }
    },
    $ncc_project_unit_id: {
      widget: 'select-modal',
      placeholder: '请选择项目单元',
      config: projectUnitConfig({ attr: 'project_unit', params: {} }),
      visibleIf: {
        sys_company_id: (value: any) => {
          return value;
        }
      }
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    public _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._sgRecognitionService.viewPayer(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.ui.$ncc_project_unit_id.config.params.sys_company_id = res.data.sys_company_id;
        }
      });
    }
  }

  save(value: any) {
    if (this.record.id > 0) {
      this._sgRecognitionService.editPayer(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._sgRecognitionService.addPayer(value).subscribe((res) => {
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