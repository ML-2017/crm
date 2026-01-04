import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { DrugStoreService } from '../../../../service/drug-store.service';
import { transformHospitalnetFilter } from '../../../../utils/utils-function';
import { MarketingDrugstorenetEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-marketing-drugstorenet-list',
  templateUrl: './list.component.html',
})
export class MarketingDrugstorenetListComponent extends TableBasis implements OnInit {
  url: string = '/drugstore/net/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      drugstore_name: {
        type: 'string',
        title: '药店名称',
        ui: { placeholder: '请输入药店名称' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '货品', render: 'goods' },
    { title: '配送公司', index: 'company.name' },
    { title: '药店', render: 'drugstore' },
    { 
      title: '状态', 
      index: 'status', 
      type: 'tag',
      filter: {
        menus: transformHospitalnetFilter(this.cacheService.getNone('ddl')['DRUGSTORENET.STATUS']),
        multiple: false,
      },
      tag: {
        1: { text: '意向', color: 'blue' },
        2: { text: '落实中', color: 'green' },
        3: { text: '已进店', color: 'green' },
      } 
    },
    { title: '覆盖范围', index: 'cover_area' },
    { title: '直营店', index: 'direct_amount' },
    { title: '加盟店', index: 'join_amount' },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['drugstorenet.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(MarketingDrugstorenetEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _drugStoreService: DrugStoreService, 
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}
  
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(MarketingDrugstorenetEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._drugStoreService.removeNet(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
