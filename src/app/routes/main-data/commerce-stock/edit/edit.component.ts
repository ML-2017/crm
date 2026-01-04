import {
  Component,
  OnInit,
  AfterViewInit,
  Injector,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { NzModalRef, NzTableComponent, NzModalService } from 'ng-zorro-antd';
import { ContentComponent } from '../../../../shared/components/select-table/content/content';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompanyInventitem } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { fromEvent } from 'rxjs';
import { map, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { MainDataService } from '../../../../service/main-data.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { aliasCompanyConfig } from '../../../../selects/index.select';
import { MainDataCommerceStockListComponent } from '../list/list.component';

@Component({
  selector: 'app-main-data-commerce-stock-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.less'],
})
export class MainDataCommerceStockEditComponent extends BaseForm
  implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  parentInstance: MainDataCommerceStockListComponent;
  title: string;
  isView: boolean;
  validateForm: FormGroup;
  tableData: any[] = [];
  loading: boolean = false;
  companyId: number = null;
  goods_name: string = null;

  @ViewChild('basicTable', { static: true }) basicTable: NzTableComponent;
  @ViewChild('input', { static: false }) input: ElementRef;

  /** 商业公司 */
  companyConfig: selectModal = aliasCompanyConfig({ showTable: null });

  constructor(
    private modal: NzModalRef,
    protected _mainDataService: MainDataService,
    private _injector: Injector,
    private fb: FormBuilder,
    private _modalService: NzModalService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      delivery_company_id: [{ value: null }, [Validators.required]],
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    fromEvent(this.input.nativeElement, 'input')
      .pipe(
        map((event: any) => event.target.value.trim()),
        debounceTime(100),
        distinctUntilChanged(),
      )
      .subscribe((value: string) => {
        this.tableData.forEach(item => {
          if (value == '') {
            item.cbatch = null;
            item.stock = null;
          }
          if (item.goods_name.indexOf(value.trim()) != -1) {
            item.hide = false;
          } else {
            item.hide = true;
          }
        });
      });
  }

  /** 商业公司选择前置回调 */
  companyBeforeConfirm = (rows, instance: ContentComponent) => {
    if (Array.isArray(rows) && rows.length > 0) {
      this.queryInventoryGoods(rows[0].id, data => {
        this.tableData = data;
      });
    } else {
      this.tableData = [];
    }

    if (Array.isArray(rows) && rows.length > 0 && !this.selectedData) {
      this._modalService.confirm({
        nzTitle: '提示',
        nzContent: '是否保存已填写数据',
        nzBodyStyle: { padding: '16px' },
        nzOnOk: () => {
          this.submitForm();
          instance.destroyModalInstance();
          this.parentInstance.reload();
        },
        nzOnCancel: () => {
          instance.destroyModalInstance();
          this.tableData.forEach(item => {
            item.cbatch = null;
            item.stock = null;
          });
        },
      });
    } else {
      return true;
    }
  };

  /** 商业库存查看填报时产品列表 */
  queryInventoryGoods(companyId: number, callback: Function): void {
    this.loading = true;
    this._mainDataService.getInventoryGoods(companyId).subscribe(res => {
      this.loading = false;
      if (res.code === 0 && typeof callback === 'function') {
        callback(res.data);
      }
    });
  }

  /** 判断已选数据是否有填写项 */
  get selectedData(): boolean {
    return !(
      this.tableData.some(
        v =>
          v.cbatch && v.stock !== '' && v.stock !== undefined && v.stock > -1,
      ) && this.companyId
    );
  }

  /** 提交表单 */
  submitForm() {
    let params: CompanyInventitem[] = this.tableData
      .filter(v => {
        return (
          v.cbatch &&
          !v.hide &&
          v.stock !== '' && v.stock !== undefined && v.stock > -1
        );
      })
      .map(m => {
        return {
          delivery_company_id: this.companyId,
          goods_id: m.id,
          goods_batch: m.cbatch,
          inventory: m.stock,
        };
      });
    this._mainDataService
      .compInventBatchAdd({ request_data: params })
      .subscribe(res => {
        if (res.code === 0) {
          this.parentInstance.reload();
          this.goods_name = null;
          this.tableData.forEach(item => {
            item.hide = false;
            item.cbatch = null;
            item.stock = null;
          });
        }
      });
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
