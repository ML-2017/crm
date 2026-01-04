import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MainDataSectionOfficeEditComponent } from '../edit/edit.component';
import { MainDataService } from '../../../../service/main-data.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-terminal-manage-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class MainDataSectionOfficeListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_depart/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入科室ID',
        }
      },
      keyword: {
        type: 'string',
        title: '医院名称',
        ui: {
          placeholder: '请输入医院名称',
        }
      },
      big_dept: {
        type: 'string',
        title: '一级科室名称',
        ui: {
          placeholder: '请输入一级科室名称',
        }
      },
      dept_name: {
        type: 'string',
        title: '二级科室名称',
        ui: {
          placeholder: '请输入二级科室名称',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '一级科室名称', index: 'big_dept' },
    { title: '二级科室名称', index: 'dept_name' },
    { title: '终端医院ID', index: 'terminal_id' },
    { title: '医院名称', index: 'hospital.name', render: 'hospital_name' },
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
            this.modal.create(MainDataSectionOfficeEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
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
    this.modal.create(MainDataSectionOfficeEditComponent, { i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._mainDataService.removeHospitalDept(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  import(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '导入-科室',
        tempUrl: '/sales_behavior/hospital_depart/downloadTpl',
        fileName: '科室导入模板.xlsx',
        url: `/sales_behavior/hospital_depart/import`,
        showResult: true,
        resultParams: {
          successTitle: '导入科室成功',
          failTitle: '导入科室失败',
          downloadTitle: '失败科室数据',
          url: '/sales_behavior/hospital_depart/export/',
        },
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }
}
