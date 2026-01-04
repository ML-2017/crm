import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFSchemaEnumType, SFSchemaEnum } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { map } from 'rxjs/operators';
import { MainDataService } from '../../../../service/main-data.service';
import { doctorsDeptForm } from '../../../../interface/from.interface';
import { terminalConfig } from '../../../../selects/terminal.select';

@Component({
  selector: 'app-main-data-doctors-edit',
  templateUrl: './edit.component.html',
})
export class MainDataDoctorsEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 当前选择的终端 */
  terminal: any = null;
  /** 当前科室选项 */
  deptsOptions: SFSchemaEnumType[] = [];

  schema: SFSchema = {
    properties: {
      terminal_id: { type: 'string', title: '终端医院'},
      host_name: { type: 'string', title: '终端名称' },
      hos_depart_id: { type: 'string', title: '科室名称(二级)' },
      dept_name: { type: 'string', title: '科室名称(二级)' },
      doctor_name: { type: 'string', title: '医生名称' },
      position_name: { type: 'string', title: '职称', enum: this.cacheService.getNone('ddl')['DOCTOR_TITLE'] },
      be_good_at: { type: 'string', title: '擅长' },
      introduction: { type: 'string', title: '介绍' },
    },
    required: ['terminal_id', 'hos_depart_id', 'doctor_name', 'position_name'],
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
        this.terminal = first(item);
        if (this.sf) {
          if (!this.terminal) return;
          this.sf.setValue('/host_name', this.terminal.name);
          this.mainDataService.getHospitalDeptList(this.terminal.id).subscribe((res) => {
            if (res.code === 0) {
              const hosDepart = this.sf.getProperty('/hos_depart_id');
              hosDepart.schema.enum = res.data.map((m) => {
                return {
                  label: `${m.big_dept}-${m.dept_name}`,
                  value: m.id,
                }
              });
              this.deptsOptions = hosDepart.schema.enum;
              let currentDept: any = {};
              if (this.record.id > 0 && res.data.length > 0 && this.terminal.id == this.deepGet(this.i, 'hospital.id')) {
                currentDept = this.deepGet(this.i, 'depart');
                  if (hosDepart.schema.enum.filter((v: SFSchemaEnum)  => currentDept.id == v.value).length < 1) {
                    hosDepart.schema.enum.push({ label: `${currentDept.big_dept}-${currentDept.dept_name}`, value: currentDept.id });
                  }
              } else {
                this.sf.setValue('/hos_depart_id', null);
                return
              }
              hosDepart.widget.reset(this.sf.value.hos_depart_id);
            }
          });
        }
      },
    },
    $host_name: {
      hidden: true,
      placeholder: '请填写终端名称',
    },
    $hos_depart_id: {
      widget: 'select',
      allowClear: true,
      serverSearch: true,
      placeholder: '请选择二级科室',
      onSearch: (text: string) => {
        return this.mainDataService.getHospitalDeptList(this.terminal.id, text).pipe(
          map(res => {
            let data: SFSchemaEnumType[] = [];
            if (res.code === 0) {
              data = res.data.map(m => {
                return {
                  label: `${m.big_dept}-${m.dept_name}`,
                  value: m.id,
                }
              });
            }
            this.deptsOptions = data;
            return data;
          })
        ).toPromise()
      },
      change: (value) => {
        if (this.sf) {
          this.deptsOptions.forEach((item: SFSchemaEnum) => {
            if (item.value == value) {
              this.sf.setValue('/dept_name', item.label && item.label.split('-')[1]);
            }
          });
        }
      },
      visibleIf: {
        terminal_id: (value) => {
          return value;
        }
      },
    },
    $dept_name: {
      hidden: true,
      placeholder: '请选择二级科室名称',
    },
    $doctor_name: {
      placeholder: '请填写医生名称',
    },
    $position_name: {
      widget: 'select',
      placeholder: '请选择医生职称',
    },
    $be_good_at: {
      widget: 'textarea',
      autosize: { minRows: 3 },
      placeholder: '请填写擅长',
    },
    $introduction: {
      widget: 'textarea',
      autosize: { minRows: 3 },
      placeholder: '请填写介绍',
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
      this.mainDataService.viewDoctorsDept(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          setTimeout(() => {
            this.sf.setValue('/dept_name', res.data.depart_name);
          }, 100);
        }
      });
    }
  }

  /**
   * 提交
   * @param {doctorsDeptForm} value
   */
  save(value: doctorsDeptForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this.mainDataService.editDoctorsDept(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.mainDataService.createDoctorsDept(value).subscribe((res) => {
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
