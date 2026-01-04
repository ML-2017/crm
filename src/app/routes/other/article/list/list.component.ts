import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { SFSchemaEnumType } from '@delon/form';
import { OtherArticleEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import { pickBy, merge, isNull } from 'lodash';
import { OtherArticleViewComponent } from '../view/view.component';

@Component({
  selector: 'app-other-article-list',
  templateUrl: './list.component.html',
  styleUrls: ['../article.less'],
})
export class OtherArticleListComponent extends TableBasis implements OnInit {
  url: string = '/article';
  /** 当前页码 */
  pi: number = 1;
  /** 每页条数 */
  ps: number = 10;
  /** 总条数 */
  totalCount: number = 0;
  /** 数据 */
  data: any[] = [];
  /** 是否全选 */
  allChecked: boolean = false;
  indeterminate: boolean = false;
  /** 当前选中行数据 */
  checkData: any[] = [];
  /** 类型值绑定 */
  typeValue: any = null;
  /** 类型 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TIPS.TYPE']

  constructor(
    public http: _HttpClient, 
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      this.typeValue = params.type != undefined ? Number(params.type) : null;
      this.queryListData(params);
    });
  }

  /** 
   * 列表数据查询 
   * @param {any} params 查询参数
   * */
  queryListData(params: any = {pi: this.pi, ps: this.ps}): void {
    this.data = [];
    this.http.get('/tips/list', this.getQueryParams(params)).subscribe((res) => {
      if(res.code === 0) {
        this.data = res.data;
        this.totalCount = res.count;
      }
    });
  }

  /** 查询参数筛选 */
  getQueryParams(params?: any): any {
    return pickBy(merge({
      pi: this.pi, 
      ps: this.ps,
      type: this.typeValue,
    }, params), (v => !isNull(v) && v !== ''));
  }

  /** 
   * 分页页码改变回调
   * @param {number} index 当前页码
   */
  indexChange(index): void {
    this.pi = index;
    this.queryListData(this.getQueryParams({pi: index, ps: this.ps}));
  }

  /** 刷新 */
  inputSearch(item: any): void {
    this.queryListData(this.getQueryParams({keyword: item.value}));
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(OtherArticleEditComponent, { i: { id: 0 } })
      .subscribe(() => this.queryListData());
  }

  /** 编辑 */
  edit(item): void {
    this.modal.create(OtherArticleEditComponent, {record: item}).subscribe(() => this.queryListData());
  }

  /** 查看 */
  view(item): void {
    this.modal.createStatic(OtherArticleViewComponent, {i: item}, {size: 'lg'}).subscribe();
  }

  /** 列表全选 */
  allCheck(isCheck): void {
    this.indeterminate = false;
    this.data = this.data.map((m) => {
      return {
        ...m,
        checked: isCheck
      }
    });
    isCheck ? this.checkData = this.data : this.checkData = [];
  }

  /** 列表复选框 */
  checkChange(items): void {
    this.checkData = items;
    if (items.length <= 0) {
      this.allChecked = false;
      this.indeterminate = false;
    } else if (items.length == this.data.length) {
      this.allChecked = true;
      this.indeterminate = false;
    } else {
      this.indeterminate = true;
    }
  }

  /** 
   * 类型变化后回调
   * @param {string} value 当前选项值
   */
  typeChange(value: any): void {
    this.queryListData();
    this.router.navigate(['/article'], {queryParams: {type: value, status: 1}})
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.checkData.map(m => m.id);
    this.http.post('/tips/delete', {ids: ids}).subscribe((res) => {
      if(res.code === 0) {
        this.queryListData();
      }
    });
  }
}
