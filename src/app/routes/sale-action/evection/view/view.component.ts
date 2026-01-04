import { Component, OnInit, Injector, ViewChild, ViewContainerRef, ComponentRef } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { EvectionService } from '../../../../service/evection.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { BasisEvectionEditComponent } from '../edit/edit.component';
import { BasisEvectionDetailListComponent } from '../detail/detail-list.component';
import { BasisOaSummariseEditComponent } from '../oa-summarise-form/edit.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-evection-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.less'],
})
export class BasisEvectionViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  params: any = {};
  i: any;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /** 细单实例 */
  detailInstance: ComponentRef<BasisEvectionDetailListComponent>;

  // 销售细单
  @ViewChild('detailContainer', { read: ViewContainerRef, static: false }) detailContainer: ViewContainerRef;

  constructor(
    private _injector: Injector,
    public evectionService: EvectionService,
    private _commonService: CommonService,
    private modalService: NzModalService
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }
  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '计划名称', index: 'plan_name' },
    { title: '申请人', index: 'creator.name', render: 'creator' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '出差类型', index: 'visit_type_txt' },
    { title: '交通方式', index: 'visit_means_txt' },
    { title: '出差时段', index: 'date', render: 'date' },
    { title: '是否按同程票价报销', index: 'is_self_drive_reimburse_txt' },
    { title: '实际交通方式', index: 'actual_visit_means' },
    { title: '实际出差时段', index: 'date', render: 'actual_date' },
    { title: 'OA审批状态', index: 'oa_plan_audit_status_txt' },
    { title: 'OA计划单号', index: 'oa_plan_no' },
    { title: '承包人结算扣除', index: 'is_contractor_settle_deduct_txt' },
    { title: '总结提报状态', index: 'oa_summarize_audit_status_txt' },
    { title: 'OA总结单号', index: 'oa_summarize_no' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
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

  ngOnInit(): void {
    if (this.record && this.record.id > 0) {
      this.initHttpRequest();
      this.STConfig.bordered = true;
    }
  }

  getScollPostion(): number {
    return 0;
  }

  _onReuseInit(): void {
    (document.querySelector('.alain-default') as any).style.overflow = 'visible';
    this.resetBodyScrollTop();
  }

  _onReuseDestroy(): void {
    (document.querySelector('.alain-default') as any).style.overflow = '';
  }

  /** 重置页面滚动条为0 */
  resetBodyScrollTop(): void {
    setTimeout(() => {
      if (document.querySelector('.alain-default')) {
        document.documentElement.scrollTop = 0;
        (document.querySelector('.alain-default') as any).style.overflow = 'visible';
      }
    }, 200);
  }

  /** 标签切换 */
  tabsChange(value): void {
    this.currentTabIndex = value;
    switch (value) {
      case 1:
        break;
      case 2:
      default:
        break;
    }
  }

  /**计算时间差 */
  daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000; // 每天的毫秒数
    const firstDate: any = new Date(date1);
    const secondDate: any = new Date(date2);

    // 计算时间差
    const diffTime = Math.abs(firstDate - secondDate);
    // 将差值转换为天数
    return Math.round(diffTime / oneDay);
  }

  /**
   * OA提报
   * @param {number} id
   */
  oaReport(id: number): void {
    if (this.daysBetween(this.i.start_date.split(' ')[0], this.i.end_date.split(' ')[0]) > 15) {
      this.modalService.confirm({
        nzTitle: '<i>系统提示</i>',
        nzContent: '<b>时长超过了15天，是否继续保存？</b>',
        nzOnOk: () => {
          // 选调用保存再提报
          this.detailInstance.instance.save(false, () => {
            this.evectionService.oaPlanAudit(id).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          });
        }
      });
    } else {
      // 选调用保存再提报
      this.detailInstance.instance.save(false, () => {
        this.evectionService.oaPlanAudit(id).subscribe((res) => {
          if (res.code === 0) {
            this.refresh();
          }
        });
      });
    }
  }

  /** OA总结提报 */
  oaSummary(): void {
    // 先调用保存再提报
    this.detailInstance.instance.save(true, () => {
      this.modal.create(BasisOaSummariseEditComponent, { record: this.i }, { size: 'md' }).subscribe(() => this.refresh());
    });

  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(BasisEvectionEditComponent, { record: this.i }, { size: 'md' }).subscribe((boolean) => {
      if (boolean) {
        this.refresh();
      }
    });
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/sales_behavior/evection_plan/pc/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `出差查看(${res.data.prev})`;
          }
        });
        this.i = null;
        this.record.id = res.data.prev;
        this.refresh();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/sales_behavior/evection_plan/pc/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `出差查看(${res.data.next})`;
          }
        });
        this.i = null;
        this.record.id = res.data.next;
        this.refresh();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/sale-action/evection-plan/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `出差查看(${this.record.id})`;
    }

    // 查看
    this.i = await this.evectionService.view(this.record.id)
      .toPromise()
      .then((res) => {
        this.resetBodyScrollTop();
        setTimeout(() => {
          if (this.detailContainer && this.detailContainer.get(0) == null) {
            this.detailInstance = this.detailContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                BasisEvectionDetailListComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.parentInstance = this;
          }
        });
        return res.data;
      }).catch(error => console.error(error));
  }
}
