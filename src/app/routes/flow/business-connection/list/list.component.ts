import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FlowBusinessConnectionEditComponent } from '../eidt/edit.component';

@Component({
  selector: 'app-flow-business-connection-list',
  templateUrl: './list.component.html',
})
export class FlowBusinessConnectionListComponent extends TableBasis
  implements OnInit {
  url: string = `/comp_manage/list`;
  exportUrl: string = `/comp_manage/export`;
  searchSchema: SFSchema = {
    properties: {
      province_id: {
        type: 'string',
        title: '省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择省份',
          allowClear: true,
        },
      },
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
      person_name: {
        type: 'string',
        title: '商务负责人',
        ui: { placeholder: '请输入商务负责人' },
      },
      type: {
        type: 'string',
        title: '直连方式',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.TYPE'],
        ui: {
          placeholder: '请选择直连方式',
          widget: 'select',
          allowClear: true,
        },
      },
      step: {
        type: 'string',
        title: '直连进度',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.TYPE'],
        ui: {
          placeholder: '请选择直连进度',
          widget: 'select',
          allowClear: true,
        },
      },
      psi_start_month: {
        type: 'string',
        title: '开始月份',
        ui: {
          widget: 'date',
          mode: 'month',
          placeholder: '开始月份',
        },
      },
      level_id: {
        type: 'string',
        title: '商业等级',
        enum: [
          { label: '一级', value: 1 },
          { label: '二级', value: 2 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择商业等级',
          allowClear: true,
        },
      },
      'dept_business_ids[]': {
        type: 'string',
        title: '部门',
        ui: {
          widget: 'fs-tree-select',
          allowClear: true,
          multiple: true,
          placeholder: '请选择部门',
          defaultExpandAll: true,
          checkable: true,
          dropdownStyle: { 'max-height': '60vh' },
          asyncData: () => {
            return this._businessGroup.getTreeOptions();
          }
        }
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
    { title: '所属部门', render: 'dept_business' },
    { title: '商业等级', index: 'level_name' },
    { title: '省市区', index: 'region', render: 'region' },
    { title: '商务负责人', index: 'person_name' },
    { title: '采集供应商', index: 'source_name' },
    {
      title: '直连方式',
      index: 'type_text',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '直连进度',
      index: 'step_text',
      filter: {
        key: 'step',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.STEP'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '进销存台账开始月份', index: 'psi_start_month' },
    { title: '最新购进数据日期', index: 'purchase_date' },
    { title: '最新库存数据日期', index: 'inventory_date' },
    { title: '最新销售数据日期', index: 'sale_date' },
    { title: '备注', index: 'remark' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['comp.manage.edit'],
      },
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                FlowBusinessConnectionEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(private _flowService: FlowService,
    public _businessGroup: BusinessGroupService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        FlowBusinessConnectionEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteCompMange(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
