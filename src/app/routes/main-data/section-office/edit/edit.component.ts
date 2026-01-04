import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { MainDataService } from '../../../../service/main-data.service';
import { hospitalDeptForm } from '../../../../interface/from.interface';
import { terminalConfig } from '../../../../selects/terminal.select';

@Component({
  selector: 'app-main-data-sectioin-office-edit',
  templateUrl: './edit.component.html',
})
export class MainDataSectionOfficeEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      terminal_id: { type: 'string', title: '终端医院'},
      big_dept: { type: 'string', title: '一级科室名称' },
      dept_name: { type: 'string', title: '二级科室名称' },
      host_name: { type: 'string', title: '终端名称' },
    },
    required: ['terminal_id', 'host_name', 'big_dept', 'dept_name'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端医院',
      config: terminalConfig({
        params: {},
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '医院名称',
            index: 'name',
          },
        ],
        attr: 'hospital'
      }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/host_name', first(item).name);
        }
      },
    },
    $host_name: {
      hidden: true,
      placeholder: '请填写终端名称',
    },
    $big_dept: {
      placeholder: '请填写一级科室名称',
    },
    $dept_name: {
      placeholder: '请选择二级科室名称',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.readOnlys = ['terminal_id'];
      this.mainDataService.viewHospitalDept(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.setFromReadOnlys(this.schema);
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {hospitalDeptForm} value
   */
  save(value: hospitalDeptForm) {
    if (this.record.id > 0) {
      this.mainDataService.editHospitalDept(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.mainDataService.createHospitalDept(value).subscribe((res) => {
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
