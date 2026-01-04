import { Component, OnInit, DoCheck, ViewChild } from '@angular/core';
import { ControlWidget } from '@delon/form';
import { STComponent } from '@delon/abc';
import { first, isEmpty, isEqual, cloneDeep } from 'lodash';
import { deepGet } from '../../../utils/utils-function';

@Component({
  selector: 'fs-select-modal',
  templateUrl: './select-modal.widget.html',
  styleUrls: ['./select-modal.widget.less'],
})
export class SelectModalWidget extends ControlWidget implements OnInit, DoCheck {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'select-modal';
  data: any = null;
  parentFormData: object = {};

  // 组件所需要的参数，建议使用 `ngOnInit` 获取
  config: any = {};
  @ViewChild('selectTable', { static: false }) selectTable: STComponent;

  ngOnInit(): void {
    this.config = this.ui.config || {};
    // this.parentFormData = this.formProperty.parent.formData;
    // this.config = this.ui.config || {};
    // // if(this.parentFormData && this.parentFormData['id'] === 0) return;
    // if (this.parentFormData && this.parentFormData['id'] !== 0) {
    //   this.data = this.parentFormData[this.config.attr] ?
    //     this.config.specifyId ? this.parentFormData : this.parentFormData[this.config.attr] : this.mergeArr();
    // } else if (this.parentFormData && this.parentFormData['id'] === 0 && this.config.attr) {
    //   this.data = this.parentFormData[this.config.attr];
    // }
  }

  get compareEqual(): boolean {
    const id = this.config.filterId || 'id';
    return (this.sfComp._formData[id] && isEqual(this.sfComp._formData[id], this.parentFormData[id])) ||
      isEqual(this.parentFormData, this.sfComp._formData);
  }

  ngDoCheck(): void {
    if (!this.compareEqual) {
      this.parentFormData = cloneDeep(this.sfComp._formData);
      if (this.parentFormData && this.parentFormData['id'] !== 0) {
        this.data = this.parentFormData[this.config.attr] ?
          this.config.specifyId ? this.parentFormData : this.parentFormData[this.config.attr] : this.mergeArr();
      } else if (this.parentFormData && this.parentFormData['id'] === 0 && this.config.attr) {
        this.data = this.parentFormData[this.config.attr];
      }
    }
  }

  /** 拼接对象 */
  mergeArr(): object {
    if (!this.config.filterId) return;
    return {
      [this.config.filterId]: this.parentFormData[deepGet(this.config, 'aliasInputField.id')],
      [this.config.filterName]: this.parentFormData[deepGet(this.config, 'aliasInputField.name')]
    };
  }

  /**
   * 重置表单
   * @param {string} value
   */
  reset(value: string) {
    this.selectTable['inputValue'] = value;
    this.detectChanges();
  }

  /**
   * 当数据改变时
   * @param {any[]} item
   */
  change(item: any | any[]) {
    let ids: number | number[];
    const isRadio: boolean = this.config.columns.some(v => v.type === 'radio');
    if (!isRadio) {
      ids = item.map(v => this.config.specifyId ? deepGet(v, this.config.specifyId) : deepGet(v, this.config.filterId || 'id'));
      this.setValue(ids);
    } else {
      ids = isEmpty(item) ? null :
        this.config.specifyId ? deepGet(first(item), this.config.specifyId) : deepGet(first(item), this.config.filterId || 'id');
      this.setValue(ids);
    }
    this.detectChanges();
    if (this.ui.change) this.ui.change(item);
  }
}
