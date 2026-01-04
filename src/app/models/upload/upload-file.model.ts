import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ModalHelper } from '@delon/theme';
import { transformUploadFile } from '../../utils/utils-function';
import { AttachUploadComponent } from '../../routes/other/attach/upload/upload.component';

@Injectable({
    providedIn: 'root',
})
export class uploadFile {
    constructor(private _modal: ModalHelper) {}

    /**
     * 上传附件
     * @param {number} pkid 对应记录ID
     * @param {number} opid 模块ID
     * @param {string[]} files 附件地址
     * @param {FUnction} removeCallback 删除附件成功后的回调
     * @param {Function} callback 关闭模态框的回调
     * @returns {boolean} 成功返回true
     */
    uploadFile(pkid: number, opid: number, files: string[], removeCallback?: Function, callback?: Function): Observable<boolean> {
        let f = transformUploadFile(Array.isArray(files) ? files : []); 
        return this._modal.createStatic(AttachUploadComponent, { 
            pkid: pkid, 
            opid: opid, 
            fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/, 
            removeCallback: removeCallback,
        }, 
        { 
            size: 'md', 
            modalOptions: {
                nzOnCancel: () => {
                    if(typeof callback == 'function') {
                        callback();
                    }
                }
            }
        });
    }
}