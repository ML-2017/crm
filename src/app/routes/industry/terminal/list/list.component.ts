import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { IndustryTerminalEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu, formatTreeData } from '../../../../utils/utils-function';

@Component({
  selector: 'app-industry-terminal-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class IndustryTerminalListComponent extends TableBasis implements OnInit {
  url: string = '/alias/industry/list';
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
        }
      },
      type_id: {
        type: 'string',
        title: '终端大类',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择终端大类',
          allowClear: true,
        }
      },
      code: {
        type: 'number',
        title: '省市区',
        enum: formatTreeData(this.cacheService.getNone('district'), (item) => {
          return {
            label: item.label,
            value: item.no,
            children: item.children,
            isLeaf: !item.children
          };
        }),
        ui: {
          placeholder: '请选择省市区',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      property_id: {
        type: 'string',
        title: '终端性质',
        enum: this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'],
        ui: {
          widget: 'select',
          placeholder: '请选择终端性质',
          allowClear: true,
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '终端名称', index: 'name', render: 'name' },
    {
      title: '终端大类', index: 'type_name',
      filter: {
        key: 'type_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['INDUSTRY.TYPE'], 'label', 'value'),
      },
    },
    { title: '终端性质', index: 'property_name' },
    {
      title: '终端等级', index: 'level_name',
      filter: {
        key: 'level_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.LEVEL'], 'label', 'value'),
      },
    },
    {
      title: '终端小类', index: 'category_name',
      filter: {
        key: 'category_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'], 'label', 'value'),
      },
    },
    { title: '省市区县', index: 'province_name', render: 'region' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '转为目标终端',
          click: (record) => {
            this.modal.create(IndustryTerminalEditComponent, { record }, { size: 'lg' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
