import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { FlowDrugflowEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-flow-drugflow-list',
  templateUrl: './list.component.html',
})
export class FlowDrugflowListComponent extends TableBasis implements OnInit {
  url: string = `/drug_flow/list`;
  searchSchema: SFSchema = {
    properties: {
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: {placeholder: '请输入区域经理'}
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: {placeholder: '请输入业务员'}
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: {placeholder: '请输入配送公司'}
      },
      flow_type: {
        type: 'string',
        title: '流向类型',
        enum: this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'],
        ui: {
          placeholder: '请选择流向类型',
          widget: 'select',
          allowClear: true,
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      sort: true,
      type: 'link',
      width: '80px',
      fixed: 'left',
      click: (record) => {
        this.router.navigate(['/drugflow/import', record.id], {queryParams: this.exportParams});
      }
    },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '部门名称', index: 'creator.dept_name' },
    { title: '业务员', index: 'customer.name', render: 'customer' },
    { title: '省份', index: 'province' },
    { title: '城市', index: 'city' },
    { title: '流向', index: 'flow_type_name',
      filter: {
        key: 'flow_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'], 'label', 'value')
      }
    },
    { title: '商业配送公司', index: 'delivery_company' },
    { title: '备注', index: 'memo' },
    { title: '创建日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD HH:MM', index: 'created_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['drugflow.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowDrugflowEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        },
        {
          text: '导入',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.importFile(record.id);
          }
        },
      ]
    }
  ];

  constructor(
    private _drugFlowService: DrugFlowService,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'drugflowRes') {
        this.st.reload();
      }
    });
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(FlowDrugflowEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 导入
   * @param {number} id 对应导入记录ID
   * @param {Function} callback 导入成功后的回调
   */
  importFile(id: number, callback?: Function): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '流向',
        tempUrl: '/drug_flow/download_tpl',
        fileName: 'liuxiang',
        url: `/drug_flow/dtl/import?drug_flow_id=${id}`
      }, {size: 'sm'}).subscribe(() => {
        this.reload();
        if (typeof callback === 'function') {
          callback();
        }
      });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._drugFlowService.drugflowRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
