import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { map } from 'rxjs/operators';
import { SFSchema, SFSchemaEnum } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { UFService } from '../../../../service/uf.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ObtainService } from '../../../../service/obtain.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { year } from '../../../../utils/utils-function';


@Component({
  selector: 'app-obtain-interest-calculate-list',
  templateUrl: './list.component.html',
})
export class ObtainInterestCalculateListComponent extends TableBasis implements OnInit {
  url: string = '/jz/interest-accrual/list';
  exportUrl: string = '';
  // 部门数据
  deptData: any[] = [];

  /** 筛选所属公司 */
  filterSysCompanyId: number = this.userBindSysCompany[0].id;
  /** 所属公司 */
  sysCompanyOptions = this.cacheService.getNone('companies');
  /** 年份 */
  uploadYear: number = new Date().getFullYear();
  /** 年份选项 */
  uploadYearOptions: SFSchemaEnum[] = year(2020).map((m) => {
    return {
      label: `${m}年`,
      value: m,
    }
  });
  // 查询参数
  params: any = {
    sys_company_id: this.filterSysCompanyId,
    y: this.uploadYear,
  };
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '所属公司', index: 'sys_company_name' },
    { title: '年月', index: 'y_m' },
    { title: '开始日期', index: 'start_at' },
    { title: '结束日期', index: 'end_at' },
    { title: '是否计息', index: 'is_jx_text' },
    {
      title: '操作',
      buttons: [
        {
          text: '利息计算',
          pop: {
            title: `确定操作利息计算吗？`,
          },
          iif: (record) => record.is_jx == 0 && record._auth.js,
          click: (record) => {
            this._obtainService.interestCheckAccrual(record.id).subscribe(res => {
              if (res.code === 0) {
                if (res.data.flag) {
                  this._modalService.confirm({
                    nzTitle: '<i>系统提示</i>',
                    nzContent: '借支单中有计划还款日期为空的单据，是否要进行计息计算?',
                    nzOnOk: () => {
                      this._obtainService.interestAccrual(record.id).subscribe(res => {
                        if (res.code === 0) {
                          this._modalService.success({
                            nzTitle: '操作成功',
                            nzContent: `${record.y_m}利息计算已完成!`
                          });
                          this.st.reload();
                        }
                      });
                    },
                  });
                } else {
                  this._obtainService.interestAccrual(record.id).subscribe(res => {
                    if (res.code === 0) {
                      this._modalService.success({
                        nzTitle: '操作成功',
                        nzContent: `${record.y_m}利息计算已完成!`
                      });
                      this.st.reload();
                    }
                  });
                }
              }
            });
          }
        },
        {
          text: '取消计算',
          pop: {
            title: `确定取消计算吗？`,
          },
          iif: (record) => record.is_jx == 1 && record._auth.qx,
          click: (record) => {
            this._obtainService.interestDelete(record.id).subscribe(res => {
              if (res.code === 0) {
                this._modalService.success({
                  nzTitle: '操作成功',
                  nzContent: `${record.y_m}利息计算已取消!`
                });
                this.st.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public _modalService: NzModalService) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.rowno) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
  }

  /**
   * 表头所属公司筛选
   * @param {number|number[]}
   * @returns {void}
   */
  sysCompanyChange(value: number | number[]): void {
    this.params.sys_company_id = value;
    this.st.reload({ sys_company_id: value });
  }
  /**
   * 表头年份筛选
   * @param {number|number[]}
   * @returns {void}
   */
  yearChange(value: number | number[]): void {
    this.params.y = value;
    this.st.reload({ y: value });
  }

}
