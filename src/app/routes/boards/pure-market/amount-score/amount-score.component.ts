import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { PureMarketService } from 'app/service/pure-market.service';
import { DataSendService } from 'app/service/data-send.service';

@Component({
  selector: 'app-boards-component-amount-score',
  templateUrl: './amount-score.component.html',
  styleUrls: ['./amount-score.component.less'],
})
export class AmountScoreComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 数据 */
  dataList: any[] = [
    {
      amount: {
        percent: 87,
        target: 8939,
        reach: 6473,
        unit: '万元',
        basic: 18.5,
      },
      point: {
        percent: 89,
        target: 3091,
        reach: 2722,
        unit: '万分',
        basic: 37.5,
      },
    },
    {
      amount: {
        percent: 91,
        target: 38000,
        reach: 29100,
        unit: '万元',
        basic: 18.5,
      },
      point: {
        percent: 71,
        target: 19000,
        reach: 13550,
        unit: '万分',
        basic: 37.5,
      },
    },
    {
      amount: {
        percent: 89,
        target: 79220,
        reach: 64700,
        unit: '万元',
        basic: 18.5,
      },
      point: {
        percent: 82,
        target: 58377,
        reach: 39000,
        unit: '万分',
        basic: 37.5,
      },
    },
  ];

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(
    private _pureMarketService: PureMarketService,
    private _dataSendService: DataSendService,
  ) {}

  ngOnInit() {
    this._dataSendService.getData$.subscribe(res => {
      if (res.type === 'pureMarketTab') {
        this.reload();
      }
    });
  }

  ngAfterViewInit(): void {}

  /**
   * 数据转换
   * @param {any} data 源数据
   * @returns {any[]}
   */
  dataTransform(data): any[] {
    let attr: any[] = [];
    ['month', 'quarter', 'year'].forEach(key => {
      attr.push({
        amount: {
          percent: data.money[`${key}_money_rate`],
          target: data.money[`${key}_sales_money_target`],
          actual: data.money[`${key}_sales_money_actual`],
          basic: data.money[`${key}_money_yoy_rate`],
        },
        point: {
          percent: data.point[`${key}_point_rate`],
          target: data.point[`${key}_sales_point_target`],
          actual: data.point[`${key}_sales_point_actual`],
          basic: data.point[`${key}_point_yoy_rate`],
        },
      });
    });
    return attr;
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this._pureMarketService.cabinCorePerformanceInfo().subscribe(res => {
      if (res.code === 0) {
        this.dataList = this.dataTransform(res.data);
      }
    });
  }

  /**
   * @description: 重载组件
   */
  resize() {}
}
