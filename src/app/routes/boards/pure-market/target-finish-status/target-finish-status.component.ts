import {
  Component,
  Input,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echart from 'echarts';
import { ECharts } from 'echarts/lib/echarts';
import { deptTargetFinishChartOptions } from './chart-option';
import { DataSendService } from 'app/service/data-send.service';
import { PureMarketService } from 'app/service/pure-market.service';
import { formatNumber2str } from 'app/utils/utils-function';

@Component({
  selector: 'app-boards-component-target-finish-status',
  templateUrl: './target-finish-status.component.html',
  styleUrls: ['./target-finish-status.component.less'],
})
export class TargetFinishStatusComponent implements OnInit, AfterViewInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  rankList: any[] = [];
  rate: any = 50;
  // 销售额图表
  @ViewChild('amountChart', { static: true }) amountChart: ElementRef<any>;
  // 分值图表
  @ViewChild('pointChart', { static: true }) pointChart: ElementRef<any>;
  /** 部门列表 */
  @ViewChild('deptList', { static: true }) deptList: ElementRef<any>;
  /** echart构造器 */
  echartInstance: { [key: string]: ECharts } = {};
  /** 加载动画 */
  loading: boolean;
  /** 定时器 */
  timer: any = null;
  /** 销售额 */
  salesMoney = {
    actualTotal: undefined,
    targetTotal: undefined,
  };
  /** 分值 */
  point = {
    actualTotal: undefined,
    targetTotal: undefined,
  };
  /** 部门数据 */
  deptData: any[] = [];

  constructor(
    private _pureMarketService: PureMarketService,
    private _dataSendService: DataSendService,
  ) {}

  ngOnInit(): void {
    this._dataSendService.getData$.subscribe(res => {
      if (res.type === 'pureMarketTab') {
        this.reload(res.data.key);
      }
    });

    // 销售额完成率
    this.echartInstance['amount'] = echart.init(
      this.amountChart.nativeElement,
      null,
    );

    // 分值完成率
    this.echartInstance['point'] = echart.init(
      this.pointChart.nativeElement,
      null,
    );
  }

  ngAfterViewInit(): void {
    this.scrollContent();
    window.addEventListener('resize', () => {
      this.scrollContent();
    });
  }

  /** 滚动 */
  scrollContent(): void {
    clearInterval(this.timer);
    if (
      this.deptList.nativeElement.scrollHeight >
      this.deptList.nativeElement.offsetHeight
    ) {
      this.timer = setInterval(() => {
        let first = this.deptData.shift();
        this.deptData.push(first);
      }, 300000);
    }
  }

  /**
   * @description: 重载组件
   * @param {month|year|quarter} target
   */
  reload(target: 'month|year|quarter'): void {
    this.loading = true;
    this._pureMarketService.cabinCoreDepartTarget(target).subscribe(res => {
      this.loading = false;
      if (res.code === 0) {
        let i = 0;
        this.salesMoney.actualTotal = `${formatNumber2str(
          res['actual_total_money'],
        )}元`;
        this.salesMoney.targetTotal = `${formatNumber2str(
          res['target_total_money'],
        )}元`;

        this.echartInstance['amount'].setOption(
          deptTargetFinishChartOptions(
            res['actual_total_money'] / (res['target_total_money'] || 1),
          ),
        );

        this.point.actualTotal = `${formatNumber2str(
          res['actual_total_point'],
        )}分`;
        this.point.targetTotal = `${formatNumber2str(
          res['target_total_point'],
        )}分`;
        this.echartInstance['point'].setOption(
          deptTargetFinishChartOptions(
            res['actual_total_point'] / (res['target_total_point'] || 1),
          ),
        );
        this.deptData = res.data.map(m => {
          return {
            no: ++i,
            name: m.name,
            amount: {
              value: `${formatNumber2str(m.sales_money_target)}元`,
              percent: m.moneyRateToCompare,
            },
            point: {
              value: `${formatNumber2str(m.sales_point_target)}分`,
              percent: m.pointRateToCompare,
            },
          };
        });
      }
    });
  }

  /**
   * @description: 重载组件
   */
  resize(): void {}
}
