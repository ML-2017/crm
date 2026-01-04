import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-province-rank',
  templateUrl: './province-rank.component.html',
  styleUrls: ['./province-rank.component.less'],
})
export class ProvinceRankComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 省份列表 */
  @ViewChild('provinceList', { static: true }) provinceList: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 省份数据 */
  provinceData: any[] = [
    {
      no: 1,
      name: '湖南省',
      amount: { value: 1985, percent: 46, unit: '万元' },
      volume: { value: 3295, percent: 36, unit: '盒' },
    },
    {
      no: 2,
      name: '广东省',
      amount: { value: 1985, percent: 46, unit: '万元' },
      volume: { value: 3295, percent: 26, unit: '盒' },
    },
    {
      no: 3,
      name: '湖北省',
      amount: { value: 1985, percent: 76, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
    {
      no: 4,
      name: '江西省',
      amount: { value: 1985, percent: 86, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
    {
      no: 5,
      name: '四川省',
      amount: { value: 1985, percent: 36, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
    {
      no: 6,
      name: '湖南省',
      amount: { value: 1985, percent: 46, unit: '万元' },
      volume: { value: 3295, percent: 36, unit: '盒' },
    },
    {
      no: 7,
      name: '广东省',
      amount: { value: 1985, percent: 46, unit: '万元' },
      volume: { value: 3295, percent: 26, unit: '盒' },
    },
    {
      no: 8,
      name: '湖北省',
      amount: { value: 1985, percent: 76, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
    {
      no: 9,
      name: '江西省',
      amount: { value: 1985, percent: 86, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
    {
      no: 10,
      name: '四川省',
      amount: { value: 1985, percent: 36, unit: '万元' },
      volume: { value: 3295, percent: 46, unit: '盒' },
    },
  ];

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit(): void {}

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
      this.provinceList.nativeElement.scrollHeight >
      this.provinceList.nativeElement.offsetHeight
    ) {
      this.timer = setInterval(() => {
        let first = this.provinceData.shift();
        this.provinceData.push(first);
      }, 3000);
    }
  }

  /**
   * @description: 重载组件
   */
  reload() {}

  /**
   * @description: 重载组件
   */
  resize() {}
}
