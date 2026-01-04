import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn, STComponent } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { RecognitionZjyebAdvancedQueryComponent } from '../advanced-query/advanced-query.component';

@Component({
  selector: 'app-recognition-zjyeb-list',
  templateUrl: './list.component.html',
})
export class RecognitionZjyebListComponent extends TableBasis implements OnInit {
  url: string = '/report/uf/zjye/list';
  exportUrl: string = '/report/uf/zjye/export';

  /** 加载动画 */
  loading: boolean;
  /** 表格数据 */
  data = [];
  /** 当前页码 */
  pageIndex = 1;
  /** 查询参数 */
  params: any = null;
  /** 每页显示数量 */
  pageSize = 15;
  /** 高级查询组件 */
  advancedQueryCom: any = RecognitionZjyebAdvancedQueryComponent;
  /** 合计数据 */
  sums: any = null;

  /** 表格栏目字段定义 */
  tableColumn: any[] = [
    { title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '客户编码', index: 'cdwcode' },
    { title: '客户简称', index: 'cdwname' },
    { title: '业务员', index: 'cpersonname' },
    { title: '期初余额', index: 'qc' },
    { title: '本期应收', index: 'jf' },
    { title: '本期收回', index: 'df' },
    { title: '期末余额', index: 'ye' },
    { title: '订单占用', index: 'ddje' },
    { title: '发货占用', index: 'fhje' },
    { title: '可用借支', index: 'kyjz' },
    { title: '信用余额', index: 'xyye' },
    { title: '期初', index: 'bzjqc' },
    { title: '借方', index: 'bzjjf' },
    { title: '贷方', index: 'bzjdf' },
    { title: '期末', index: 'bzjqm' },
  ];
  searchSchema: SFSchema = {
    properties: {
      m1: {
        type: 'string',
        title: '开始月份',
        default: 1,
      },
      m2: {
        type: 'string',
        title: '结束月份',
        default: 12,
      },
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
      person: {
        type: 'string',
        title: '业务员',
      },
      c1: {
        type: 'string',
        title: '客户',
      },
      c2: {
        type: 'string',
        title: '客户',
      },
    },
    required: ['sys_company_id', 'm1', 'm2', 'person'],
  };

  columns: STColumn[] = [];

  constructor(
    private http: _HttpClient,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  getData(params): this {
    this.loading = true;
    this.http.get(this.url, params).subscribe((res) => {
      this.loading = false;
      if (res.code === 0) {
        this.sums = {
          qc: res.sum_qc,
          jf: res.sum_jf,
          df: res.sum_df,
          ye: res.sum_ye,
          ddje: res.sum_ddje,
          fhje: res.sum_fhje,
          kyjz: res.sum_kyjz,
          xyye: res.sum_xyye,
          bzjqc: res.sum_bzjqc,
          bzjjf: res.sum_bzjjf,
          bzjdf: res.sum_bzjdf,
          bzjqm: res.sum_bzjqm,
        };
        this.data = res.data;
      }
    });
    return this;
  }

  /**
   * 高级查询回调
   * @param {any} value 查询参数
   */
  searchCallback(value: any): void {
    this.params = value;
    this.getData(value);
  }
}
