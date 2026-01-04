import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzMessageService } from 'ng-zorro-antd';
import { MainDataBindGoodsComponent } from '../bind-goods/bind-goods.component';
import { MainDataService } from '../../../../service/main-data.service';
import { MainDataBusinessMaintenanceEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-business-maintenance-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class MainDataBusinessMaintenanceListComponent extends TableBasis implements OnInit {
  url: string = '/alias/second_delivery_company/list';
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '二级商业公司',
        ui: {
          placeholder: '请输入二级商业公司',
        }
      },
      delivery_company_name: {
        type: 'string',
        title: '一级商业公司',
        ui: {
          placeholder: '请输入一级商业公司',
        }
      },
      goods_scope: {
        type: 'string',
        title: '产品范围',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择产品范围'
        },
        enum: [
          { label: '指定产品', value: 1 },
          { label: '全产品', value: 2 },
        ],
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    {
      title: '二级商业公司名称', index: 'name',
      filter: {
        key: 'name',
        type: 'keyword',
      },
    },
    {
      title: '所属一级商业公司名称', index: 'delivery_company_name',
      filter: {
        key: 'delivery_company_name',
        type: 'keyword',
      },
    },
    {
      title: '产品范围', index: 'goods_scope', render: 'goods_scope',
      filter: {
        key: 'goods_scope',
        menus: [
          { text: '指定产品', value: 1 },
          { text: '全产品', value: 2 },
        ],
        multiple: false,
      },
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MainDataBusinessMaintenanceEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['second_delivery_company.bind_goods']
          },
          iif: (item) => item.goods_scope === 1,
          text: '关联货品信息',
          click: (record) => {
            this.modal.create(MainDataBindGoodsComponent, { record, isView: true }, { size: 1360 }).subscribe(() => this.reload());
          }
        },
        {
          acl: {
            ability: ['second_delivery_company.flush_flow_level']
          },
          text: '刷新流向',
          pop: {
            title: '确定要刷新流向吗？',
          },
          click: record => {
            this.st._loading = true
            this._mainDataService.flushFlowLevel(record.id).subscribe(res => {
              if (res.code === 0) {
                this._message.success('刷新成功');
                this.reload();
              } else {
                this.st._loading = false
              }
            });
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _mainDataService: MainDataService,
    private _message: NzMessageService,) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(MainDataBusinessMaintenanceEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._mainDataService.deleteBusinessMaintenance(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
