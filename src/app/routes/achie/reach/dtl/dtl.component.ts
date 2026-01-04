import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { AchieService } from 'app/service/achie.service';
import { assign, pickBy, isNull } from 'lodash';

@Component({
  selector: 'app-achie-reach-dtl',
  templateUrl: './dtl.component.html',
})
export class AchieReachDtlComponent extends TableBasis implements OnInit {
  url: string = null;
  
  /** 查询参数 部门*/
  dept_id: string = null;
  /** 查询参数 区域经理 */
  user_id: string = null;

  /** 请求参数配置 */
  params: { [key: string]: unknown } = {};

  searchSchema: SFSchema = {
    properties: {
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY',
        }
      },
    }
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name', width: '80px', fixed: 'left' },
    { title: '计算依据', index: 'source' },
    {
      title: '发货单号',
      index: 'cdlcode',
      render: 'cdlcode'
    },
    { title: '日期', index: 'ddate' },
    { title: '单位名称', index: 'ccusname' },
    { title: '业务员', index: 'cpersonname', render: 'cpersonname' },
    { title: '销售部门', index: 'cdepname', render: 'cdepname' },
    { title: '货品编号', index: 'cinvcode', render: 'cinvcode' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '单位', index: 'cinvm_unit' },
    { title: '数量', index: 'iquantity' },
    { title: '赠送数量', index: 'zssl' },
    { title: 'JS价', index: 'deal_price' },
    {
      title: '金额',
      index: 'sale_total',
      width: '60px',
      fixed: 'right',
      iif: (item) => {
        return this.params.type == 1;
      }
    },
    {
      title: '分值',
      index: 'score',
      width: '60px',
      fixed: 'right',
      iif: (item) => {
        return this.params.type == 2;
      }
    },
  ];

  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe((param) => {
      this.dept_id = param.dept_id||"";
      this.user_id = param.user_id||"";
      this.params = assign({}, param);
    })
  }

  ngOnInit(): void {
    if (this.user_id){
      //区域经理业绩达成列表
      this.url = `/cabin/index_release/achievementListByUser`;

      if (window.location.hash.indexOf(this.user_id) != -1) {
        this.rts.title = `业绩指标达成(${this.user_id})`;
      }
    }else{
      //部门业绩达成列表
      this.url = `/cabin/index_release/achievementList`;

      if (window.location.hash.indexOf(this.dept_id) != -1) {
        this.rts.title = `业绩指标达成(${this.dept_id})`;
      }
    }

    this.STConfig.req.params = this.filterParams(assign({}, this.params));
   }

  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, (v => !isNull(v) && v !== ''));
  }
}
