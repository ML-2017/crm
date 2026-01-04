import { Component, OnInit, Injector, ViewChild, ViewContainerRef, ComponentRef } from '@angular/core';
import { TableBasis } from '../../../table-basis';
import { NzModalRef, NzMessageService, NzModalService } from 'ng-zorro-antd';
import { DiscountGenerateTicketBargainImportTicketDiscountListComponent } from '../import-ticket-discount/list.component';
import { DiscountGenerateTicketBargainAffirmTicketDiscountListComponent } from '../affirm-ticket-discount/list.component';
import { DiscountGenerateTicketBargainRecordLedgerListComponent } from '../record-ledger/list.component';
import { DiscountService } from '../../../../service/discount.service';
import { TicketDiscountDtlRepeatInfoForm } from '../../../../interface/from.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


@Component({
  selector: 'app-generate-ticket-bargain-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class DiscountGenerateTicketBargainListComponent extends TableBasis implements OnInit {
  /** 导入商业票折实例 */
  importTicketDiscountInstance: ComponentRef<DiscountGenerateTicketBargainImportTicketDiscountListComponent>;
  /** 确认票折实例 */
  affirmTicketDiscountInstance: ComponentRef<DiscountGenerateTicketBargainAffirmTicketDiscountListComponent>;
  /** 计入台账实例 */
  recordLedgerInstance: ComponentRef<DiscountGenerateTicketBargainRecordLedgerListComponent>;
  /** 导入商业票折 */
  @ViewChild('importTicketDiscount', { read: ViewContainerRef, static: false })
  importTicketDiscount: ViewContainerRef;
  /** 确认票折 */
  @ViewChild('affirmTicketDiscount', { read: ViewContainerRef, static: false })
  affirmTicketDiscount: ViewContainerRef;
  /** 计入台账 */
  @ViewChild('recordLedger', { read: ViewContainerRef, static: false })
  recordLedger: ViewContainerRef;
  step: number = 1;
  constructor(
    private _injector: Injector,
    private message: NzMessageService,
    private _discountService: DiscountService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.createImportTicketDiscountInstance();
    }, 100);
  }
  /**
   * 创建导入实例
   */
  createImportTicketDiscountInstance(): void {
    if (this.importTicketDiscount && this.importTicketDiscount.get(0) == null) {
      const injector = Injector.create({
        providers: [
          { provide: NzModalRef, useValue: {} }
        ],
        parent: this._injector
      });
      this.importTicketDiscountInstance = this.importTicketDiscount.createComponent(
        this.factoryResolver.resolveComponentFactory(
          DiscountGenerateTicketBargainImportTicketDiscountListComponent,
        ),
        0,
        injector
      );
    }
  }


  /**
   * 获取明细重复信息 1:协议 2:库存
   * @param {TicketDiscountDtlRepeatInfoForm} params
   * @returns {Observable<boolean>} 返回 true 表示有重复，false 表示无重复
   */
  getDtlRepeatInfo(): Observable<boolean> {
    let params: TicketDiscountDtlRepeatInfoForm = {
      code: this.importTicketDiscountInstance.instance.cache_code,
      type: 1
    };
    return this._discountService.getDtlRepeatInfo(params).pipe(
      map((res) => {
        if (res.code === 0) {
          if (res.data.ids.length > 0) {
            let ids = res.data.ids.map(item => item).join(',');
            this._modalService.confirm({
              nzTitle: `提醒`,
              nzContent: `票折明细-议价（ID：${ids}）已存在，请勿重复导入！`,
              nzOkText: '确认',
              nzCancelText: null,
              nzOnOk: () => { }
            });
            return true; // 有重复
          }
        }
        return false; // 无重复
      })
    );
  }
  /**
   * 下一步
   */
  nextStep(step: number): void {
    if (step === 2) {
      this.getDtlRepeatInfo().subscribe((hasRepeat) => {
        if (hasRepeat) {
          return; // 有重复，不继续执行
        }
        // 确认票折
        if (this.affirmTicketDiscount) {
          if (this.affirmTicketDiscount.get(0) == null) {
            const injector = Injector.create({
              providers: [
                { provide: NzModalRef, useValue: {} }
              ],
              parent: this._injector
            });
            this.affirmTicketDiscountInstance = this.affirmTicketDiscount.createComponent(
              this.factoryResolver.resolveComponentFactory(
                DiscountGenerateTicketBargainAffirmTicketDiscountListComponent,
              ),
              0,
              injector
            );
          }
          this.affirmTicketDiscountInstance.instance.listQueryParams = this.affirmTicketDiscountInstance.instance.STConfig.req.params = {
            code: this.importTicketDiscountInstance.instance.cache_code
          };
          this.affirmTicketDiscountInstance.instance.st.load(1);
        }
        this.step = step;
      });
      return; // 等待异步结果，提前返回
    } else if (step === 3) {
      this._discountService.ticketDiscountMerge(this.importTicketDiscountInstance.instance.cache_code).subscribe((res) => {
        if (res.code === 0) {
          if (this.recordLedger) {
            if (this.recordLedger.get(0) == null) {
              const injector = Injector.create({
                providers: [
                  { provide: NzModalRef, useValue: {} }
                ],
                parent: this._injector
              });
              this.recordLedgerInstance = this.recordLedger.createComponent(
                this.factoryResolver.resolveComponentFactory(
                  DiscountGenerateTicketBargainRecordLedgerListComponent,
                ),
                0,
                injector
              );
            }
            this.recordLedgerInstance.instance.listQueryParams = this.recordLedgerInstance.instance.STConfig.req.params = {
              code: this.importTicketDiscountInstance.instance.cache_code
            };
            this.recordLedgerInstance.instance.st.load(1);
          }
        }
      });

    }
    this.step = step
  }

  /**
   * 上一步
   */
  prevStep(step: number): void {
    this.step = step
  }

  /**
   * 计入台账
   */
  handleRecordLedger(): void {
    this._discountService.recordLedger({ code: this.importTicketDiscountInstance.instance.cache_code }).subscribe((res) => {
      if (res.code === 0) {
        this.step = 1
        // 重新创建导入实例
        this.importTicketDiscountInstance.destroy();
        this.affirmTicketDiscountInstance.destroy();
        this.recordLedgerInstance.destroy();
        this.createImportTicketDiscountInstance();
      }
    });
  }

}
