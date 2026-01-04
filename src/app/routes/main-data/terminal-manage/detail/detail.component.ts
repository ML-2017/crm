import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from './../../../table-basis';
import { MainDataService } from '../../../../service/main-data.service';
import { SVColumn } from '../../../../interface/component/sv.interface';

@Component({
  selector: 'app-terminal-manage-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.less'],
})
export class MainDataTerminalManageDetailComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;

  /** 销售统计数据 */
  totalStatistics: any = null;
  /** 销售明细 */
  url: string = null;

  /** 主单数据 */
  basicColumns: SVColumn[] = [
    { title: '医生人数', index: 'doctor_number' },
    { title: '日门诊量', index: 'clinic_number' },
    { title: '床位数', index: 'bed_number' },
    { title: '特色专科', index: 'specific_clinics' },
    { title: '主要联系人', index: 'liaison' },
    { title: '联系电话', index: 'tel' },
    { title: '营业执照号码', index: 'licence_no' },
    { title: '执照到期时间', index: 'licence_expire_date' },
    { title: '终端地址', index: 'address', span: 24 },
  ];

  /** 销售情况 */
  totalStatisticsItem = [
    { title: '销量累计(盒)', index: 'total_number' },
    { title: '销售金额累计(元)', index: 'total_price' },
    { title: '本年销量(盒)', index: 'total_number_of_year' },
    { title: '本年销售金额(元)', index: 'total_price_of_year' },
  ];

  /** 销售明细 */
  dtlColumns: any[] = [
    { title: '销售月份', index: 'sale_date_month' },
    { title: '配送商业公司', index: 'name' },
    { title: '产品名称', index: 'goods_name' },
    { title: '产品规格', index: 'goods_spec' },
    { title: '销量（盒）', index: 'total_number' },
    { title: '销售金额', index: 'total_price' },
  ];

  /**终端分级 */
  terminalColumns: any[] = [
    { title: '排名', index: 'rank_text' },
    { title: '门店家数', index: 'stores_num_text' },
    { title: '年销售额', index: 'annual_turnover_text' },
    { title: '城市级别', index: 'city_level_text' },
    { title: '辖区人口数', index: 'population_text' },
    { title: '终端分级', index: 'grade_text' },
  ]

  constructor(
    private _injector: Injector,
    private modalRef: NzModalRef,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.url = `/alias/sys_terminal/statistics/${this.record.id}`;
      this.queryStatisticsData(this.record.id);
      this._mainDataService.terminalManageview(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /** 销售情况 */
  queryStatisticsData(id: number): void {
    this._mainDataService.terminalStatistics(id).subscribe((res) => {
      if (res.code === 0) {
        this.totalStatistics = res.total;
      }
    });
  }

  close(e) {
    e.preventDefault();
    this.modalRef.destroy();
  }
}
