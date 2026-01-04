import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';

@Injectable({
    providedIn: 'root',
})
export class FleeingGoodsService {
    public http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = _http;
    }

    /**====================================================================== 窜货申请 ================================================================= */
    /**
     * 新增窜货申请
     * @param {any} item
     * @returns {ResponseData}
     */
    addFleeingGoodsApply(item: any): Observable<ResponseData> {
        return this._http.post('/fleeing-goods/apply/add', item);
    }

    /**
     * 编辑窜货申请
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    editFleeingGoodsApply(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/edit/${id}`, item);
    }

    /**
       * 窜货申请查看
       * @param {number} id
       * @returns {ResponseData}
       */
    viewFleeingGoodsApply(id: number): Observable<ResponseData> {
        return this._http.get(`/fleeing-goods/apply/get/${id}`);
    }

    /**
     * 删除窜货申请
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    deleteFleeingGoodsApply(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/delete`, { ids: ids });
    }

    /**
 * 窜货申请细单新增
 * @param {any} item
 * @returns {ResponseData}
 */
    addFleeingGoodsApplyDtl(item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/dtl/add`, item);
    }
    /**
       * 窜货申请细单查看
       * @param {number} id
       * @returns {ResponseData}
       */
    viewFleeingGoodsApplyDtl(id: number): Observable<ResponseData> {
        return this._http.get(`/fleeing-goods/apply/dtl/get/${id}`);
    }

    /**
 * 编辑窜货申请细单
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
    editFleeingGoodsApplyDtl(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/dtl/unactive-edit/${id}`, item);
    }

    /**
     * 删除窜货申请细单
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    deleteFleeingGoodsApplyDtl(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/dtl/delete`, { ids: ids });
    }

    /**
* 提交窜货申请细单
* @param {number} id
* @returns {ResponseData}
*/
    submitFleeingGoodsApply(id: number): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/submit/${id}`);
    }
    /**
* 取消提交窜货申请细单
* @param {number} id
* @returns {ResponseData}
*/
    cancleSubmitFleeingGoodsApply(id: number): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/cancel-submit/${id}`);
    }
    /**
* 生成窜货申请细单
* @param {number} id
* @returns {ResponseData}
*/
    generateFleeingGoodsApply(id: number): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/generate/${id}`);
    }
    /**
* 取消生成窜货申请细单
* @param {number} id
* @returns {ResponseData}
*/
    cancleGenerateFleeingGoodsApply(id: number): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/cancel-generate/${id}`);
    }
    /**
* 编辑窜货申请细单 窜货方
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editFleeingGoodsApplyDtlActive(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/dtl/edit/${id}`, item);
    }

    /**
* 窜货申请分单
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    splitFleeingGoodsApplyDtlActive(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/apply/split/${id}`, item);
    }


    /**====================================================================== 窜货处理 ================================================================= */

    /**
    * 窜货处理查看 
    * @param {number} id
    * @returns {ResponseData}
    */
    viewFleeingGoodsDisposeDtl(id: number): Observable<ResponseData> {
        return this._http.get(`/fleeing-goods/handle/get/${id}`);
    }
    /**
* 编辑窜货方
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editFleeingGoodsHandle(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/handle/edit/${id}`, item);
    }
    /**
* 编辑处理结果
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editFleeingGoodsResult(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/handle/result-edit/${id}`, item);
    }


    /**
    * 窜货处理查看 
    * @param {number} id
    * @returns {ResponseData}
    */
    viewFleeingGoodsDisposeResultDtl(id: number): Observable<ResponseData> {
        return this._http.get(`/fleeing-goods/handle/dtl/get/${id}`);
    }

    /**
* 窜货细单新增
* @param {any} item
* @returns {ResponseData}
*/
    addFleeingGoodsDtl(item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/handle/dtl/add`, item);
    }

    /**
     * 窜货细单删除
     * @param {number[]} ids
     */
    removeFleeingGoodsDtl(ids: number[]): Observable<ResponseData> {
        return this._http.post('/fleeing-goods/handle/dtl/delete', { ids: ids });
    }

    /**
* 编辑细单处理结果
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editFleeingGoodsDtlResult(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/handle/dtl/edit/${id}`, item);
    }

    /**
 * 删除窜货处理
 * @param {number[]} ids
 * @returns {ResponseData}
 */
    deleteFleeingGoodsHandle(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/fleeing-goods/handle/delete`, { ids: ids });
    }
}

