import { first } from 'lodash';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { SFSchemaEnum } from '@delon/form';
import { LogListComponent } from '../../../log/list/list.component';
import { SettingService } from '../../../../service/setting.service';
import { SettingMenu } from '../../../../interface/basis.interface';
import { format } from 'date-fns';
import { CacheService } from '@delon/cache';
import store from 'store';

@Component({
  selector: 'app-setting-list',
  templateUrl: './list.component.html',
  styleUrls: ['../setting.less'],
})

export class SettingListComponent implements OnInit, AfterViewInit {
  tabs: Array<SettingMenu> = [{label: '同步数据', value: 'synchro'}, {label: '缓存', value: 'cache'}];
  synchro: any[];
  refurbish: SettingMenu[] = [];
  allChecked: boolean = false;
  indeterminate: boolean = false;
  btnIsDisabled: boolean = true;
  spinning: boolean;
  cliqueCompanyOptins: SFSchemaEnum[] = [];
  currentTag: SFSchemaEnum = null;

  constructor(
    private _modal: ModalHelper,
    private _setting: SettingService,
    public cacheService: CacheService) {
      this.cliqueCompanyOptins = cacheService.getNone('companies');
      if (store.get('sys_company')) {
        this.currentTag = store.get('sys_company');
      } else {
        this.currentTag = first(this.cliqueCompanyOptins.filter(v => v.label.indexOf('方盛制药') != -1));
      }
    }

  /**
   * 初始化数据
   */
  ngOnInit() {
    this._setting.getCacheList().subscribe((res) => {
      if (res.code === 0) {
        this.refurbish = res.data;
      }
    });
    this._setting.getSynchroList().subscribe((res) => {
      if (res.code === 0) {
        if (Array.isArray(res.data)) {
          this.synchro = res.data.map((m) => Object.assign(m, {sync_date: ''}));
        } else {
          this.synchro = res.data;
        }
      }
    });
  }

  ngAfterViewInit(): void {}

  /**
   * 获取选中项
   */
  getChecked() {
    return this.refurbish.filter((item) => item.checked === true);
  }

  /**
   * 是否有选中项
   */
  isChecked(): void {
    const isChecked = this.refurbish.some(item => item.checked === true);
    if (isChecked) {
      this.btnIsDisabled = false;
    } else {
      this.btnIsDisabled = true;
    }
  }

  /**
   * 全选
   */
  updateAllChecked(): void {
    this.indeterminate = false;
    if (this.allChecked) {
      this.refurbish.forEach(item => item.checked = true);
      this.isChecked();
    } else {
      this.refurbish.forEach(item => item.checked = false);
      this.isChecked();
    }
  }

  /**
   * 刷新状态
   */
  refurbishStatus(): void {
    this.refurbish.forEach(item => item.checked = false);
      this.indeterminate = false;
  }

  /**
   * 单选
   */
  updateSingleChecked(): void {
    if (this.refurbish.every(item => item.checked === false)) {
      this.allChecked = false;
      this.indeterminate = false;
    } else if (this.refurbish.every(item => item.checked === true)) {
      this.allChecked = true;
      this.indeterminate = false;
    } else {
      this.indeterminate = true;
    }
    this.isChecked();
  }

  /**
   * 提交数据
   */
  updateCache() {
    const params: any[] = this.getChecked().map(v => v.value);
    this._setting.refurbish(params).subscribe((res) => {
      if (res.code === 0) {
        this.refurbishStatus();
      }
    });
  }

  /**
   * 同步数据
   */
  onSynchro(item): void {
    let params = {
      command: null,
      sys_company_id: this.currentTag.value,
    };
    if (Array.isArray(item.sync_date) && item.sync_date.length > 0) {
      params.command = `${item.command} ${format(item.sync_date[0], 'YYYY-MM-DD')} ${format(item.sync_date[1], 'YYYY-MM-DD')}`;
    } else {
      params.command = item.command;
    }
    this.spinning = true;
    this._setting.synchroRun(params).subscribe((res) => {
      if (res.code === 0) {
        this.spinning = false;
      }
    });
  }

  /**
   * 查看日志
   */
  onLog(item): void {
    this._modal.createStatic(LogListComponent, {
      url_params: {
        log_name: item.command,
      }
    }, {size: 1000, modalOptions: {nzTitle: `查看[<span class="blue">${item.name}</span>]日志`}}).subscribe();
  }

  /**
   * 点击TAG标签
   * @param {SFSchemaEnumType} item 当前点击标签值
   */
  tagChange(item): void {
    this.currentTag = item;
    store.set('sys_company', item);
  }
}
