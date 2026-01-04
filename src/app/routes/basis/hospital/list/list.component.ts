import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { HospitalService } from '../../../../service/hospital.service';
import { BasisHospitalEditComponent } from '../edit/edit.component';
import { BasisHospitalViewComponent } from '../view/view.component';

@Component({
  selector: 'app-basis-hospital-list',
  templateUrl: './list.component.html',
})
export class BasisHospitalListComponent extends TableBasis implements OnInit {
  url: string = '/hospital/list';
  searchRecallKey: string = 'hospital';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '输入ID',
        },
      },
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '输入医院名称',
        },
      },
      level: {
        type: 'string',
        title: '等级',
        enum: this.cacheService.getNone('ddl')['HOSPITAL.LEVEL'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '输入医院等级',
        },
      },
      'region[]': {
        type: 'number',
        title: '省市区',
        enum: this.cacheService.getNone('district'),
        ui: {
          placeholder: '请选择省市区',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      }
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', render: 'id', width: '60px', fixed: 'left' },
    { title: '名称', index: 'name' },
    { title: '省/市/县(区)', render: 'region' },
    { title: '等级', index: 'level_name' },
    { title: '录入人', render: 'creator' },
    { title: '录入时间', sort: true, index: 'created_at' },
    { 
      title: '状态', 
      index: 'status', 
      type: 'tag', 
      filter: {
        menus: [
          { text: '启用', value: 1 },
          { text: '禁用', value: 0 },
        ],
        multiple: false,
      },
      tag: {
        1: { text: '启用', color: 'green' },
        0: { text: '禁用', color: 'red' },
      } 
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['hospital.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(BasisHospitalEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _hospital: HospitalService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() {}

  add() {
    this.modal
      .createStatic(BasisHospitalEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 查看
   * @param {any} item 
   */
  view(item): void {
    this.router.navigate(['/basis/hospital', item.id], {queryParams: this.exportParams});
  }
  
  /** 
   * 删除
   */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._hospital.remove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
