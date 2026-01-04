import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MainDataDoctorsEditComponent } from '../edit/edit.component';
import { MainDataService } from '../../../../service/main-data.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-terminal-manage-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class MainDataDoctorsListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_doctor/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入医生ID',
        }
      },
      name: {
        type: 'string',
        title: '医生名称',
        ui: {
          placeholder: '请输入医生名称',
        }
      },
      hospital_name: {
        type: 'string',
        title: '终端医院名称',
        ui: {
          placeholder: '请输入终端医院名称',
        }
      },
      dept_name: {
        type: 'string',
        title: '科室名称(二级)',
        ui: {
          placeholder: '请输入科室名称(二级)',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '医生姓名', index: 'doctor_name' },
    { title: '职称', index: 'position_name_text' },
    { title: '擅长', index: 'be_good_at', render: 'beGoodAt' },
    { title: '简介', index: 'introduction', render: 'introduction' },
    { title: '科室ID', index: 'hos_depart_id' },
    { title: '科室名称(二级)', index: 'depart.dept_name' },
    { title: '医院名称', index: 'host_name' },
    { title: '更新时间', type: 'date', index: 'updated_at' },
    { title: '更新人', index: 'updater.name', render: 'updater' },
    { title: '创建时间', type: 'date', index: 'created_at' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(MainDataDoctorsEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _mainDataService: MainDataService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal.create(MainDataDoctorsEditComponent, { i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._mainDataService.removeDoctorsDept(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  import(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '终端导入',
        tempUrl: '/sales_behavior/hospital_doctor/downloadTpl',
        fileName: '医生导入模板',
        url: `/sales_behavior/hospital_doctor/import`,
        showResult: true,
        resultParams: {
          successTitle: '导入医生成功',
          failTitle: '导入医生失败',
          downloadTitle: '失败医生数据',
          url: '/sales_behavior/hospital_doctor/export/',
        },
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }
}
