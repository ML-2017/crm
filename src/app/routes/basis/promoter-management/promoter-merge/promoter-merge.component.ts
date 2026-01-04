import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { promoterMergeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-promoter-management-promoter-merge',
  templateUrl: './promoter-merge.component.html',
})
export class BasisPromoterManagementPromoterMergeComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  record: any = null;
  /** 选中的行 */
  selectedRow: any = {};
  /** 是否保存 */
  isSave: boolean = false;
  btnLoading: boolean = false;

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'radio' },
    { title: 'ID', index: 'id', width: '60px' },
    { title: '姓名', index: 'name', width: '100px' },
    { title: '手机号', index: 'mobile' },
    { title: '身份证号', index: 'id_card' },
  ];

  constructor(
    private _injector: Injector,
    private nzmodal: NzModalRef,
    private _promoterManage: PromoterManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.record.forEach(ele => {
      ele.checked = false;
    });
  }

  /**
   * 行数据改变
   */
  checkboxChange(event: any): void {
    if (event.type === 'radio') {
      this.selectedRow = event.radio;
      this.isSave = true;
    }
  }

  /**
   * 关闭模态框
   */
  close(): void {
    this.nzmodal.destroy();
  }

  /**
   * 保存
   */
  save(): void {
    this.btnLoading = true;
    const params: promoterMergeForm = {
      promoter_ids: this.record.filter(item => item.id !== this.selectedRow.id).map(item => item.id),
    };
    this._promoterManage.promoterMerge(this.selectedRow.id, params).subscribe(res => {
      if (res.code === 0) {
        this.nzmodal.close(true);
        this.btnLoading = false;
      } else {
        this.btnLoading = false;
      }
    });
  }
}
