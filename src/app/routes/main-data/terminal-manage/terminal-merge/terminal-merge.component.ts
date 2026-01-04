import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { MainDataService } from '../../../../service/main-data.service';
import { MainDataTerminalManageAddTerminalComponent } from '../add-terminal/add-terminal.component';
import { terminalMergeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-terminal-manage-terminal-merge',
  templateUrl: './terminal-merge.component.html',
})
export class MainDataTerminalManageTerminalMergeComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  record: any = null;
  /** 选中的行 */
  selectedRow: any = {};
  /** 是否保存 */
  btnLoading: boolean = false;

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'radio' },
    { title: 'ID', index: 'id', width: '60px' },
    { title: '终端名称', render: 'name' },
    { title: '一级分类', index: 'big_type_name' },
    { title: '二级分类', index: 'type_name' },
    { title: '三级分类', index: 'category_name' },
    { title: '省市区县', index: 'province_name', render: 'region' },
  ];

  constructor(
    private _injector: Injector,
    private nzmodal: NzModalRef,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.record.forEach(ele => {
      ele.checked = false;
    });
  }

  /**
   * 判断是否能保存
   */
  isSave(): boolean {
    if (this.selectedRow && this.selectedRow.id && this.record.length > 1) {
      return false;
    }
    return true;
  }

  /**
   * 行数据改变
   */
  checkboxChange(event: any): void {
    if (event.type === 'radio' && event.radio) {
      this.selectedRow = event.radio;
    }
  }

  /**
   * 添加终端
   */
  addTerminal(): void {
    this.modal.create(MainDataTerminalManageAddTerminalComponent, { i: { id: 0 } }, { size: 800 }).subscribe((res) => {
      if (res) {
        res.forEach(ele => {
          ele.checked = false;
        });
        this.record.push(...res);
        this.record = this.record.filter((item, index, self) => index === self.findIndex((t) => t.id === item.id));
        setTimeout(() => {
          this.reload();
        }, 1000);
      }
    });
  }

  /**
   * 保存
   */
  save(): void {
    this.btnLoading = true;
    const params: terminalMergeForm = {
      origin_ids: this.record.filter(item => item.id !== this.selectedRow.id).map(item => item.id),
      merge_to_id: this.selectedRow.id,
    };
    this._mainDataService.terminalMerge(params).subscribe(res => {
      if (res.code === 0) {
        this.nzmodal.close(true);
        this.btnLoading = false;
      } else {
        this.btnLoading = false;
      }
    });

  }

  /**
 * 关闭模态框
 */
  close(): void {
    this.nzmodal.destroy();
  }
}
