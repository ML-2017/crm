import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData, STChange } from '@delon/abc';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { map } from 'rxjs/operators';
import { first } from 'lodash';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { UFService } from '../../../../service/uf.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-recognition-reportXclbb-list',
  templateUrl: './list.component.html',
})
export class RecognitionReportXclbbListComponent extends TableBasis implements OnInit {
  url: string = '/report/uf/xcl/list';
  exportUrl: string = '/report/uf/xcl/export';
  params = {
    sys_company_id: first(this.userBindSysCompany).id
  };

  searchSchema: SFSchema = {
    properties: {
      cinvccode: {
        type: 'string',
        title: '存货分类',
      },
      cinvcode: {
        type: 'string',
        title: '存货编码',
      },
      cwhcode: {
        type: 'string',
        title: '仓库名称',
      },
      iqtty: {
        type: 'number',
        title: '现存数量大于',
        ui: {
          placeholder: '请输入现存数量'
        }
      },
      favailqtty: {
        type: 'number',
        title: '可用数量大于',
        ui: {
          placeholder: '请输入可用数量'
        }
      },
    }
  };
  searchUi: SFUISchema = {
    $cinvccode: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/inventory_class',
        searchParam: 'keyword',
        filterId: 'cInvCCode',
        params: {
          sys_company_id: this.params.sys_company_id,
        },
        filterName: 'cInvCName',
        columns: [
          {
            type: 'radio',
            title: '#',
            index: 'cInvCCode',
          },
          {
            title: '存货分类编码',
            index: 'cInvCCode',
          },
          {
            title: '存货分类名称',
            index: 'cInvCName',
          }
        ],
      },
    },
    $cinvcode: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/inventory',
        modalSize: 'lg',
        searchParam: 'keyword',
        filterId: 'cInvCode',
        filterName: 'cInvName',
        treeParam: 'cinvccode',
        params: {
          sys_company_id: this.params.sys_company_id,
        },
        columns: [
          {
            type: 'radio',
            title: '存货编码',
            index: 'cInvCode',
          },
          {
            title: '存货名称',
            index: 'cInvName',
          },
          {
            title: '规格',
            index: 'cInvStd',
          }
        ],
      },
      asyncData: () => {
        return this._ufService.getUFInventoryClassTree(this.params).pipe(
          map(m => m.data),
        );
      },
    },
    $cwhcode: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/warehouse',
        searchParam: 'keyword',
        filterId: 'cWhCode',
        filterName: 'cWhName',
        params: {
          sys_company_id: this.params.sys_company_id,
        },
        columns: [
          {
            type: 'radio',
            title: '仓库编码',
            index: 'cWhCode',
          },
          {
            title: '仓库名称',
            index: 'cWhName',
          },
        ],
      },
    },
  };
  columns: STColumn[] = [
    { title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu((this.cacheService.getNone('companies') as any)
        .filter(v => v.has_uf), 'label', 'value').map((m, i) => {
          if (i === 0) {
            m.checked = true;
          }
          return m;
        }),
        multiple: false,
      }
    },
    { title: '仓库编码', sort: {default: 'descend'}, index: 'cWhCode', width: '90px', fixed: 'left' },
    { title: '仓库名称', index: 'cWhName' },
    { title: '存货编码', index: 'cInvCode' },
    { title: '存货代码', index: 'cInvAddCode' },
    { title: '存货名称', index: 'cInvName' },
    { title: '规格型号', index: 'cInvStd' },
    { title: '批号', index: 'cBatch' },
    { title: '存货分类编码', index: 'cInvCCode' },
    { title: '存货分类名称', index: 'cInvCName' },
    { title: '现存量数量', sort: true, index: 'iQtty', acl: { ability: ['salereqdtl.stocks']} },
    { title: '现存量件数', sort: true, index: 'iNum', acl: { ability: ['salereqdtl.stocks']} },
    { title: '可用量数量', sort: true, index: 'fAvailQtty', acl: { ability: ['salereqdtl.stocks']} },
    { title: '可用量件数', sort: true, index: 'fAvailNum', acl: { ability: ['salereqdtl.stocks']} },
  ];

  constructor(
    private _injector: Injector,
    private _ufService: UFService) {
      super(_injector);
    }

  ngOnInit(): void {
    // 可用量不等于现存量时颜色标记
    this.STConfig.rowClassName = (record: STData, index) => {
      return index % 2 == 0 ? record.iQtty != record.fAvailQtty ? 'red' : '' : record.iQtty != record.fAvailQtty ? 'red even' : 'even';
    };
  }

  /**
   * checkbox变化时回调，参数为当前所选清单
   * @param {Object} list
   */
  checkboxChange(list: STChange): void {
    if (list.type === 'checkbox') {
      this.selectedRows = list.checkbox;
      this.authControl(list);
    } else if (list.type === 'filter') {
      const sysCompany = first(list.filter.filter.menus.filter(v => v.checked));
      this.params.sys_company_id = sysCompany.value;
      this.searchUi.$cinvccode.config.params.sys_company_id = sysCompany.value;
      this.searchUi.$cinvcode.config.params.sys_company_id = sysCompany.value;
      this.searchUi.$cwhcode.config.params.sys_company_id = sysCompany.value;
    }
  }
}
