import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FlowWarehousingRegistrationEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-flow-warehousing-registration-list',
  templateUrl: './list.component.html',
})
export class FlowWarehousingRegistrationListComponent extends TableBasis
  implements OnInit {
  url: string = `/comp_other_inventory/list`;

  searchSchema: SFSchema = {
    properties: {
      delivery_company_id: {
        type: 'string',
        title: '商业公司ID',
        ui: { placeholder: '请输入商业公司ID' },
      },
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: { placeholder: '请输入商业公司' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_spec: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      operate_type: {
        type: 'string',
        title: '出入库类型',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_OPERATE_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择出入库类型'
        },
      },
      operate_time_from: {
        type: 'string',
        title: '出入库时间',
        ui: {
          widget: 'date',
          end: 'operate_time_to',
          format: 'YYYY-MM-DD',
        },
      },
      operate_time_to: {
        type: 'string',
        title: '出入库时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', type: 'link' },
    {
      title: '商业公司',
      index: 'delivery_company',
      render: 'delivery_company',
    },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
    },
    { title: '货品规格', index: 'goods.type' },
    { title: '出入库类型', index: 'operate_type_name' },
    { title: '出入库时间', index: 'operate_time', dateFormat: 'YYYY-MM-DD HH:mm:ss', type: 'date' },
    { title: '数量', index: 'number' },
    { title: '备注', index: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建时间', type: 'date', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      acl: {
        ability: ['comp.purchase.export']
      },
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                FlowWarehousingRegistrationEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '删除',
          iif: item => item._auth.delete,
          format: item => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (record) => {
            this._flowService.deleteCompOtherInventory([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        },
      ]
    }
  ];

  constructor(private _flowService: FlowService, private _injector: Injector, private _modal: NzModalService,) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        FlowWarehousingRegistrationEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteCompOtherInventory(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
