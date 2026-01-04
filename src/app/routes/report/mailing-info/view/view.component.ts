import { Component, OnInit, Injector, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ViewBasis } from '../../../view-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { _HttpClient } from '@delon/theme';
import { getNestAttribute } from '../../../../utils/utils-function';

@Component({
  selector: 'app-post-mailinginfo-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class PostMailingInfoViewComponent extends ViewBasis implements OnInit {
  i: any;
  record: any;
  nest: Function = getNestAttribute;
  /** 标题 */
  title: string = '查看';
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '部门', index: 'dept' },
    { title: '总金额', index: 'total_price' },
    { title: '快递总件数', index: 'post_total' },
    { title: '资料份数', index: 'datum' },
    { title: '票据份数', index: 'bill' },
    { title: '首营份数', index: 'first_camp' },
    { title: '合同份数', index: 'agreement' },
    { title: '出库单份数', index: 'delivery_storage' },
    { title: '函证份数', index: 'confirmation' },
    { title: '其他份数', index: 'other' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  constructor(
    private route: ActivatedRoute,
    private _http: _HttpClient,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 自定义图表 */
  render(el: ElementRef): void {
    let data: any[] = [], chart: any;
    const title: string[] = ['金额(元)', '总件数'];

    for (let i = 1; i <= 12; i++) {
      for (let k = 0; k < title.length; k++) {
        data.push({title: title[k], type: `${i}月`, value: Math.floor(Math.random() * 2000) });
      }
    }
    chart = new G2.Chart({
      container: el.nativeElement,
      forceFit: true,
      padding: 'auto',

    }).source(data);

    chart.scale('value', {
      alias: '金额',
      max: 2000,
      min: 0,
      tickCount: 12,
    });
    chart.legend({
      position: 'top-center'
    });
    chart.interval().position('type*value').color('title', [ '#008dde', '#52c41a' ]).opacity(1).adjust([{
        type: 'dodge',
        marginRatio: 1 / 32
    }]);
    chart.render();
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    // 查看
    this.i = await this._http.get(`/post/mailing-info/${this.record.id}`)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));
  }
}
