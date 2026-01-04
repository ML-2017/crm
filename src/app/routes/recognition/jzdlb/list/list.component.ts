import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { map } from 'rxjs/operators';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { UFService } from '../../../../service/uf.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-recognition-jzdlb-list',
  templateUrl: './list.component.html',
})
export class RecognitionJzdlbListComponent extends TableBasis implements OnInit {
  url: string = '/report/uf/jzd/list';
  exportUrl: string = '/report/uf/jzd/export';
  params = {
    sys_company_id: this.userBindSysCompany[0].id
  };

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        default: 1,
        ui: {
          widget: 'select',
          placeholder: '选择所属公司',
        },
      },
      cdepcode: {
        type: 'string',
        title: '部门编码',
      },
      ccuscode: {
        type: 'string',
        title: '客户',
      },
      cpersoncode: {
        type: 'string',
        title: '业务员',
      },
      cstcode: {
        type: 'string',
        title: '区域经理',
      },
      is_finish_hx: {
        type: 'string',
        title: '已核销完',
        enum: [{label: '是', value: 1}, {label: '否', value: 0}],
        ui: {widget: 'select', allowClear: true, placeholder: '请选择是否已核销'}
      },
    }
  };

  searchUi: SFUISchema = {
    $ccuscode: {
      widget: 'select-modal',
      config: <selectModal>{
        modalSize: 'lg',
        url: '/uf/company/list',
        searchParam: 'keyword',
        treeParam: 'cccccode',
        filterId: 'cCusCode',
        filterName: 'cCusName',
        params: {},
        columns: [
          {
            type: 'radio',
            title: 'ERP编码',
            index: 'cCusCode',
          },
          {
            title: '公司名称',
            index: 'cCusName',
          },
          {
            title: '公司简称',
            index: 'cCusAbbName',
          }
        ],
      },
      asyncData: () => {
        return this._ufService.getUFCompanyClass().pipe(
          map(m => m.data),
        );
      },
      visibleIf: {
        sys_company_id: (value: any) => {
          this.searchUi.$ccuscode.config.params.sys_company_id = value;
          return value;
        }
      },
    },
    $cdepcode: {
      widget: 'select',
      placeholder: '请选择部门编码',
      allowClear: true,
      showSearch: true,
      asyncData: () => {
        return this._ufService.deptSelect();
      },
    },
    $cstcode: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/sync/user/list',
        searchParam: 'keyword',
        filterId: 'uf_code',
        params: {},
        columns: [
          {
            type: 'radio',
            title: '区域经理编码',
            index: 'uf_code',
          },
          {
            title: '区域经理名称',
            index: 'name',
          },
        ],
      },
      visibleIf: {
        sys_company_id: (value: any) => {
          this.searchUi.$cstcode.config.params.sys_company_id = value;
          return value;
        }
      },
    },
    $cpersoncode: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/customer/list',
        searchParam: 'keyword',
        treeParam: 'dept_code',
        filterId: 'cPersonCode',
        filterName: 'cPersonName',
        modalSize: 'lg',
        params: {},
        columns: [
          {
            type: 'radio',
            title: '业务员编码',
            index: 'cPersonCode',
          },
          {
            title: '业务员名称',
            index: 'cPersonName',
          },
          {
            title: '部门编码',
            index: 'cDepCode',
          },
          {
            title: '部门名称',
            index: 'cDepName',
          }
        ],
      },
      asyncData: () => {
        return this._ufService.getUFDeptTree();
      },
      visibleIf: {
        sys_company_id: (value: any) => {
          this.searchUi.$cpersoncode.config.params.sys_company_id = value;
          return value;
        }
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
    { title: '借支单号', sort: {default: 'descend'}, index: 'cvouchid', width: '90px', fixed: 'left' },
    { title: '单据日期', index: 'ddate' },
    { title: '计划还款日期', sort: true, index: 'djhdate' },
    { title: '客户简称', index: 'ccusabbname' },
    { title: '销售部门', index: 'cdepname' },
    { title: '业务员', index: 'cpersonname', render: 'cpersonname' },
    { title: '区域经理', index: 'cstname', render: 'cstname' },
    { title: '借支类别', index: 'cjztype' },
    { title: '借支金额', sort: true, index: 'imoney', key: 'imoney', statistical: {type: 'sum', currency: false } },
    { title: '未核销金额', sort: true, index: 'iwcxmoney', key: 'iwcxmoney', statistical: {type: 'sum', currency: false } },
    { title: '累计还款金额', sort: true, index: 'ihxmoney', key: 'ihxmoney', statistical: {type: 'sum', currency: false } },
    { title: '发货申请号', index: 'cfhsqh' },
    { title: '备注', index: 'cmemo' },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}
}
