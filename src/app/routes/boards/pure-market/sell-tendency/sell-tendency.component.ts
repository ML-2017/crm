import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echart from 'echarts';
import { ECharts } from 'echarts/lib/echarts';
import { salesTrendAmountChartOptions } from './chart-option';
import { DataSendService } from 'app/service/data-send.service';
import { PureMarketService } from 'app/service/pure-market.service';

interface Tabs {
  key: number;
  title: string;
  active?: boolean;
}

@Component({
  selector: 'app-boards-component-sell-tendency',
  templateUrl: './sell-tendency.component.html',
  styleUrls: ['./sell-tendency.component.less'],
})
export class SellTendencyComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 销售额/分值 */
  @ViewChild('salesTrendChart', { static: true })
  salesTrendChart: ElementRef<any>;
  /** 标签 */
  tabs: Tabs[] = [
    { key: 1, title: '销售额(万元)', active: true },
    { key: 2, title: '分值(万分)' },
  ];
  /** echart构造器 */
  echartInstance: ECharts;

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(
    private _pureMarketService: PureMarketService,
    private _dataSendService: DataSendService,
  ) {}

  ngOnInit() {
    this.echartInstance = echart.init(this.salesTrendChart.nativeElement, null);
    window.addEventListener('resize', () => {
      this.echartInstance.resize();
    });

    this._dataSendService.getData$.subscribe(res => {
      if (res.type === 'pureMarketTab') {
        this.reload(1);
      }
    });
  }

  ngAfterViewInit(): void {
    this.reload(1);
  }

  /**
   * tab切换
   * @param {Tabs} item
   */
  tabChange(item: Tabs): void {
    this.tabs.forEach(obj => {
      obj.active = false;
    });
    item.active = true;
    this.reload(item.key as 1 | 2);
  }

  /**
   * @description: 重载组件
   * @param {1|2} type
   */
  reload(type: 1 | 2) {
    this.echartInstance.clear();
    this._pureMarketService.cabinCoreSaleTrend(type).subscribe(res => {
      if (res.code === 0) {
        if (type == 1) {
          this.echartInstance.setOption(
            salesTrendAmountChartOptions(
              type,
              {
                year: new Date().getFullYear() + '',
                data: res.data[new Date().getFullYear()],
              },
              {
                year: new Date().getFullYear() - 1 + '',
                data: res.data[new Date().getFullYear() - 1],
              },
            ),
          );
        } else {
          this.echartInstance.setOption(
            salesTrendAmountChartOptions(
              type,
              {
                year: new Date().getFullYear() + '',
                data: res.data[new Date().getFullYear()],
              },
              {
                year: new Date().getFullYear() - 1 + '',
                data: res.data[new Date().getFullYear() - 1],
              },
            ),
          );
        }
      }
    });
  }
}
