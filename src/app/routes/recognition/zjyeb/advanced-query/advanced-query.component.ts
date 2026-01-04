import { Component, OnInit, Injector } from '@angular/core';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';
import { NzDrawerRef } from 'ng-zorro-antd';
import { SFUISchema, SFSchemaEnumType } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { UFService } from '../../../../service/uf.service';
import { AdvancedSearchComponent } from '../../../../shared/components/advanced-search/advanced-search.component';

@Component({
  selector: 'app-recognition-zjyeb-advanced-query',
  templateUrl: './advanced-query.component.html',
})
export class RecognitionZjyebAdvancedQueryComponent extends AdvancedSearchComponent implements OnInit {
  /** 月份 */
  month: SFSchemaEnumType[] = [
    {label: '一月', value: 1},
    {label: '二月', value: 2},
    {label: '三月', value: 3},
    {label: '四月', value: 4},
    {label: '五月', value: 5},
    {label: '六月', value: 6},
    {label: '七月', value: 7},
    {label: '八月', value: 8},
    {label: '九月', value: 9},
    {label: '十月', value: 10},
    {label: '十一月', value: 11},
    {label: '十二月', value: 12},
  ];

  constructor(
    private _injector: Injector,
    private _ufService: UFService,
    private _drawerRef?: NzDrawerRef) {
    super(_injector);
    this._drawer = this._drawerRef;
  }

  search_ui: SFUISchema = {
    $m1: {
      widget: 'select',
      placeholder: '请选择开始月份',
      allowClear: true,
      asyncData: () => {
        return of(this.month);
      }
    },
    $m2: {
      widget: 'select',
      placeholder: '请选择结束月份',
      allowClear: true,
      asyncData: () => {
        return of(this.month);
      }
    },
    $person: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/customer/list',
        searchParam: 'keyword',
        treeParam: 'dept_code',
        filterId: 'cPersonName',
        filterName: 'cPersonName',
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
          this.ui.$person.config.params.sys_company_id = value;
          return value;
        }
      },
    },
    $c1: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/company/list',
        searchParam: 'keyword',
        modalSize: 'lg',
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
          this.ui.$c1.config.params.sys_company_id = value;
          return value;
        }
      },
    },
    $c2: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/company/list',
        searchParam: 'keyword',
        modalSize: 'lg',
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
          this.ui.$c2.config.params.sys_company_id = value;
          return value;
        }
      },
    },
  };

  search(value: any) {
    this._drawer.close(value);
  }

  onchange(value): void {}

  setUI(): void {
    this.ui = Object.assign({}, this.search_ui, this.default_ui);
  }
}
