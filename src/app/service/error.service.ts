import { Injectable } from '@angular/core';
import { NzMessageService, NzModalService } from 'ng-zorro-antd';
import { ResponseData } from '../interface/basis.interface';
import { isObject, isArray, join } from 'lodash';

@Injectable({
    providedIn: 'root'
})
export class ErrorService {
    public message: NzMessageService;

    constructor(
        private _message: NzMessageService,
        private _modal: NzModalService,
        ) {
            this.message = this._message;
        }

    /**
     * 提示信息
     * @param {object} response 返回的数据 必填
     * @param {string} text 自定义提示信息
     */
    prompt(response: ResponseData, text?: string): void {
        text = !text && response.code === 0 ? '操作成功' : text;
        if (response.code === 0) {
            this._message.success(`${text}成功`);
            this._modal.closeAll();
          } else {
            this._message.error(`${text}失败`);
          }
    }

    /**
     * 验证错误信息拼装
     * @param {data} object
     */
    validateSplitError(data: object): void {
        let showText: string,
            keys: string[];
        if (isObject(data)) {
            keys = Object.keys(data);
            keys.forEach((key) => {
                if (isArray(data[key])) {
                    showText = join(data[key], ';');
                } else {
                    showText += `${data[key]};`;
                }
            });
        }
        this._message.error(showText);
    }
}
