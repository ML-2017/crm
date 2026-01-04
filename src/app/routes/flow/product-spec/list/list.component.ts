import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { FlowProductSpecEditComponent } from '../edit/edit.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-flow-product-spec-list',
  templateUrl: './list.component.html',
})
export class FlowProductSpecListComponent extends TableBasis implements OnInit {
  url: string = `/alias/spec/list`;
  exportUrl: string = '/alias/spec/export';

  searchSchema: SFSchema = {
    properties: {
      goods_name: {
        type: 'string',
        title: '产品标准名',
        ui: {placeholder: '请输入产品标准名'}
      },
      spec_name: {
        type: 'string',
        title: '产品标准规格',
        ui: {placeholder: '请输入产品标准规格'}
      },
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: {placeholder: '请输入商业公司'}
      },
      goods_alias: {
        type: 'string',
        title: '产品别名',
        ui: {placeholder: '请输入产品别名'}
      },
      spec_alias: {
        type: 'string',
        title: '产品规格别名',
        ui: {placeholder: '请输入产品规格别名'}
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '启用', value: '1' },
          { label: '停用', value: '0' },
        ],
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', type: 'link' },
    { title: '产品标准名', index: 'goods.name' },
    { title: '产品标准规格', index: 'goods.type' },
    { title: '产品别名', index: 'goods_alias' },
    { title: '产品规格别名', index: 'spec_alias' },
    { title: '商业公司名称', index: 'company.name' },
    { title: '状态', index: 'status_text',
      filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '启用', value: '1' },
          { text: '停用', value: '0' },
        ]
      }
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['alias.spec.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowProductSpecEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _flowService: FlowService,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(FlowProductSpecEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '产品规格',
        tempUrl: '/alias/spec/downloadTpl',
        fileName: '产品规格模板.xlsx',
        url: '/alias/spec/import'
      }, {size: 'sm'}).subscribe(() => this.reload());
  }

  /**
   * 批量修改状态
   * @param {number} status
   */
   statusChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.aliasGoodsSpecChangeStatus(ids, status).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.aliasGoodsSpecDelete(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
