import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { HospitalService } from '../../../../service/hospital.service';
import { MarketingHospitalnetEditComponent } from '../edit/edit.component';
import { transformHospitalnetFilter } from '../../../../utils/utils-function';

@Component({
  selector: 'app-marketing-hospitalnet-list',
  templateUrl: './list.component.html',
  styleUrls: ['../hospitalnet.less'],
})
export class MarketingHospitalnetListComponent extends TableBasis implements OnInit {
  url: string = '/hospital/net/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
      },
      hospital_name: {
        type: 'string',
        title: '医院名称',
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '货品', render: 'goods' },
    { title: '配送公司', index: 'company.name' },
    { title: '医院', render: 'hospital' },
    { 
      title: '状态', 
      index: 'status', 
      type: 'tag',
      filter: {
        menus: transformHospitalnetFilter(this.cacheService.getNone('ddl')['HOSPITALNET.STATUS']),
        multiple: false,
      },
      tag: {
        1: { text: '意向', color: 'blue' },
        2: { text: '已打报告', color: 'green' },
        3: { text: '已开会', color: 'green' },
        4: { text: '已批', color: 'green' },
        5: { text: '待特批', color: '' },
        6: { text: '已进院', color: 'green' },
        7: { text: '停销', color: 'red' },
      } 
    },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['hospitalnet.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(MarketingHospitalnetEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _hospitalService: HospitalService, 
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(MarketingHospitalnetEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._hospitalService.removeNet(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
