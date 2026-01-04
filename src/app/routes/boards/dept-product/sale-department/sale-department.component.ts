import { Component, Injector, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { _HttpClient } from '@delon/theme';
import { PageParam } from 'app/interface/basis.interface';
import { BoardsService } from 'app/service/boards.service';
import { formatNumber } from 'app/utils/utils-function';
import { BarChartScoreComponent } from '../../component/charts/bar-chart-score/bar-chart-score.component';

interface UnitInterface {
  /**最小值 */
  min: number;
  /**单位 */
  unit: string;
  /**单位中文 */
  unitI18n: string;
  /** 位  10的 scale 次幂*/
  scale: number;
}

@Component({
  selector: 'app-boards-dept-product-sale-department',
  templateUrl: './sale-department.component.html',
  styleUrls: ['./sale-department.component.less'],
})
export class BoardsDeptProductSaleDepartmentComponent implements OnInit {
  //请求参数
  @Input() data: object = {};

  //销售总额长度
  minLen: number = 10;
  // 销售总额
  totalSales: number;
  // 销售总额数组
  totalSalesArr = [];
  //每页展示的数量
  pageNum: number = 7;
  //目标金额数据
  chartData: any[] = [];
  //定时器
  timer: any = null;
  // 销售总额单位
  unit: string = '';

  _serviceLoading: boolean = false;


  // 图表
  @ViewChild('chart', { static: true }) chart: BarChartScoreComponent;

  constructor(private _boardsService: BoardsService, private router: Router) {}

  ngOnInit() {
    this.init();
  }

  ngOnDestroy(): void {
    this.clear();
  }

  /**
   * @description: 初始化
   */
  init() {
    this.getTotol();
    this.getList(
      { pi: 1, ps: 100, _sort: 'sales_money.descend' },
      (data: any[]) => {
        this.chartData = data;
        if (this.chartData.length) {
          this.resetChartOption();
          //动态展示数据
          this.timer = setInterval(() => {
            if (this.chartData.length > this.pageNum) {
              this.chartData.push(this.chartData.shift());
              this.resetChartOption();
            }
          }, 3 * 1000);
        }
      },
    );
  }

  /**
   * @description: 清空定时器
   */
  clear() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * @description: 渲染图表
   */
  resetChartOption(): void {
    if (!this.chartData.length) return;

    const depart_data = this.chartData.slice(0, this.pageNum);

    const salesMoneyArr = depart_data.map(item => {
      const { value, unitI18n } = formatNumber(item.sales_money_sum);
      return `${value}${unitI18n}元`;
    });

    this.chart.setEchartOption({
      series: [
        {
          data: depart_data.map(item => item.sales_money_sum),
          label: {
            normal: {
              show: false,
            },
          },
        },
      ],
      yAxis: [
        // triggerEvent 允许点击交互
        {
          name: 'name',
          data: depart_data.map(item => item.name),
        },
        { name: 'sales_money', data: salesMoneyArr },
      ],
    });
  }

  /**
   * @description: 公司重点产品销售总额
   */
  getTotol() {
    this._boardsService.departProductSales(this.data).subscribe(res => {
      if (res.code === 0) {
        const unitList: UnitInterface[] = [
          { min: 10000 * 10000, scale: 8, unit: 'WW', unitI18n: '亿' },
        ];
        const { depart_import_prod_sales } = res.data;
        const { value, unitI18n } = formatNumber(
          depart_import_prod_sales,
          unitList,
        );
        const str = (value * 100).toString();
        const len = str.length < this.minLen ? this.minLen : str.length;
        let arr = [];
        for (let i = 0; i < len; i++) {
          arr.unshift(str[str.length - 1 - i] || 0);
        }
        this.unit = unitI18n;
        this.totalSalesArr = arr;
      }
    });
  }

  /**
   * @description: 销量分布
   */
  getList(query: PageParam, callback: Function) {
    this._serviceLoading = true;

    this._boardsService.departProductDepart(query, this.data).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.clear();
    this.init();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.chart.resize();
  }
}
