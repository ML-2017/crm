import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzSwitchComponent } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { MarketingVisitEditComponent } from '../edit/edit.component';
import { VisitService } from '../../../../service/visit.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-marketing-visit',
  templateUrl: './visit.component.html',
})
export class MarketingVisitComponent extends TableBasis implements OnInit {
  url: string = '/visit/list';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
        },
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: {
          placeholder: '请输入客户ID',
        },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      content: {
        type: 'string',
        title: '内容',
        ui: {
          placeholder: '请输入商机内容',
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'id', index: 'id', fixed: 'left', type: 'checkbox', className: 'expand' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '客户', render: 'customer' },
    { title: '时间', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'visit_date' },
    { title: '形式', index: 'visit_form_name', 
      filter: {
        key: 'visit_form',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['VISIT.VISIT_FORM'], 'label', 'value'),
        multiple: true,
      }
    },
    { title: '回访任务', index: 'return_task', render: 'task' },
    { title: '回访日期', sort: true, type:'date', dateFormat: 'YYYY-MM-DD', index: 'return_date' },
    { title: '回访', render: 'is_returned', index: 'is_returned',  
      filter: {
        menus: [
          { text: '已回访', value: 1 },
          { text: '待回访', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '创建人', render: 'creator' },
    { title: '最后修改人', render: 'updater' },
    { title: '创建日期', sort: true, index: 'created_at' },
    { title: '更新日期', sort: true, index: 'updated_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['visit.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(MarketingVisitEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _visitService: VisitService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(MarketingVisitEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 
   * 访问状态切换
   * @param {boolean} value
   */
  returnedSwitch(item: boolean, instance: NzSwitchComponent): void {
    instance.nzLoading = true;
    this._visitService.edit(item['id'], {is_returned: !item['is_returned']}).subscribe((res) => {
      if(res.code === 0) {
        instance.nzLoading = false;
        this.st.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._visitService.remove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
  