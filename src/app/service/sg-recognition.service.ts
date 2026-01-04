import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';

@Injectable({
    providedIn: 'root',
})
export class SgRecognitionService {
    public http: _HttpClient;
    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }
    /**============================================ 打款人管理 =============================================== */
    /**
     * 添加打款人
     * @param {any} item
     * @returns {ResponseData}
     */
    addPayer(item: any): Observable<ResponseData> {
        return this._http.post('/sg/payer/add', item);
    }

    /**
 * 编辑打款人
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
    editPayer(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/payer/edit/${id}`, item);
    }
    /**
 * 打款人状态开关
 * @param {number} id
 * @returns {ResponseData}
 */
    switchPayer(id: number): Observable<ResponseData> {
        return this._http.post(`/sg/payer/switch/${id}`);
    }

    /**
 * 查看打款人
 * @param {number} id
 */
    viewPayer(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/payer/get/${id}`);
    }

    /**
 * 删除打款人
 * @param {number[]} ids
 */
    removePayer(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/payer/delete', { ids: ids });
    }


    /**============================================ 认款管理 =============================================== */
    /**
 * 认款管理批量编辑银行
 * @param {Object} params
 * @returns {ResponseData}
 */
    sgPaymentEditBank(params?: Object): Observable<ResponseData> {
        return this._http.post(`/sg/payment/edit-bank`, params);
    }

    /**
 * 认款管理批量审批弃审
 * @param {number[]} ids
 * @param {boolean} audit 审批或是弃审
 * @returns {ResponseData}
 */
    paymentVerify(ids: number[], audit: boolean): Observable<ResponseData> {
        return this._http.post('/sg/payment/verify', { ids: ids, audit: audit });
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    paymentRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/payment/delete', { ids: ids });
    }

    /**
  * 批量认款
  * @param {any} item
  * @returns {ResponseData}
  */
    paymentBatch(item: any): Observable<ResponseData> {
        return this._http.post('/sg/payment/batch', item);
    }

    /**
 * 获取认款信息
 * @param {number} id
 * @returns {ResponseData}
 */
    viewPayment(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/payment/get/${id}`);
    }

    /**
 * 编辑认款信息
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
    editPayment(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/payment/edit/${id}`, item);
    }

    /**============================================ 认款细单=============================================== */

    /**
* sg认款细单
* @param {object} params
* @returns {ResponseData}
*/
    getRkSgDtlList(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/payment/dtl/list', params);
    }

    /**
* 认款管理->电汇明细
* @param {object} params
* @returns {ResponseData}
*/
    getPaymentSgDtlList(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/payment/dtl/list', params);
    }

    /**
 * 添加认款细单
 * @param {any} item
 * @returns {ResponseData}
 */
    addPaymentDtl(item: any): Observable<ResponseData> {
        return this._http.post('/sg/payment/dtl/add', item);
    }

    /**
 * 编辑认款细单
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
    editPaymentDtl(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/payment/dtl/edit/${id}`, item);
    }

    /**
* 认款管理细单审批弃审
* @param {number[]} ids
* @param {boolean} audit 审批或是弃审
* @returns {ResponseData}
*/
    paymentDtlVerify(ids: number[], audit: boolean): Observable<ResponseData> {
        return this._http.post('/sg/payment/dtl/verify', { ids: ids, audit: audit });
    }

    /**
 * 删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
    paymentDtlRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/payment/dtl/delete', { ids: ids });
    }

    /**
 * 认款细单信息
 * @param {number} id
 * @returns {ResponseData}
 */
    viewPaymentDtl(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/payment/dtl/get/${id}`);
    }
    /**============================================ 期初余额=============================================== */

    /**
* 添加期初余额
* @param {any} item
* @returns {ResponseData}
*/
    addBeginBalance(item: any): Observable<ResponseData> {
        return this._http.post('/sg/begin-balance/add', item);
    }
    /**
 * 期初余额信息
 * @param {number} id
 * @returns {ResponseData}
 */
    getBeginBalance(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/begin-balance/get/${id}`);
    }
    /**
 * 编辑期初余额
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
    editBeginBalance(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/begin-balance/edit/${id}`, item);
    }

    /**
* 充值期初余额
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    rechargeBeginBalance(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/begin-balance/recharge/${id}`, item);
    }

    /**
 * 打款人状态开关
 * @param {number} id
 * @returns {ResponseData}
 */
    switchBeginBalance(id: number): Observable<ResponseData> {
        return this._http.post(`/sg/begin-balance/switch/${id}`);
    }

    /**
* 期初余额信息
* @param {number} id
* @returns {ResponseData}
*/
    viewBeginBalance(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/begin-balance/get/${id}`);
    }

    /**
* 删除
* @param {number[]} ids
* @returns {ResponseData}
*/
    deleteBeginBalance(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/begin-balance/delete', { ids: ids });
    }
    /**============================================ sg转款申请 =============================================== */
    /**
* sg转款申请list
* @param {object} params
* @returns {ResponseData}
*/
    getZkSgList(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/zk/list', params);
    }
    /**
* 添加sg转款申请
* @param {any} item
* @returns {ResponseData}
*/
    addZkApply(item: any): Observable<ResponseData> {
        return this._http.post('/sg/zk/add', item);
    }

    /**
* sg转款申请信息
* @param {number} id
* @returns {ResponseData}
*/
    getZkApply(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/zk/get/${id}`);
    }
    /**
* 编辑sg转款申请
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editZkApply(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/zk/edit/${id}`, item);
    }

    /**
  * sg转款申请->删除
  * @param {number[]} ids
  */
    removeZk(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/zk/delete', { ids: ids });
    }

    /**
* sg转款申请->申请单明细
* @param {object} params
* @returns {ResponseData}
*/
    getZkSgDtlList(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/zk/dtl/list', params);
    }

    /**
* sg转款申请->SG认款选择
* @param {object} params
* @returns {ResponseData}
*/
    sgRkPaymentSelect(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/pub/sg_rk_payment_select', params);
    }
    /**
* sg转款申请->SG期初选择
* @param {object} params
* @returns {ResponseData}
*/
    sgQcPaymentSelect(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/pub/sg_qc_payment_select', params);
    }
    /**
* sg转款申请->SG转款选择
* @param {object} params
* @returns {ResponseData}
*/
    sgzkPaymentSelect(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/pub/sg_zk_payment_select', params);
    }
    /**
* sg转款申请->细单添加
* @param {any} item
* @returns {ResponseData}
*/
    addZkDtlApply(item: any): Observable<ResponseData> {
        return this._http.post('/sg/zk/dtl/add', item);
    }

    /**
* SG转款细单修改
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editZkDtl(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/zk/dtl/edit/${id}`, item);
    }

    /**
 * sg转款申请->细单删除
 * @param {number[]} ids
 */
    removeZkDtl(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/zk/dtl/delete', { ids: ids });
    }

    /**============================================ sg退款申请 =============================================== */
    /**
* 添加sg退款申请
* @param {any} item
* @returns {ResponseData}
*/
    addTkApply(item: any): Observable<ResponseData> {
        return this._http.post('/sg/tk/add', item);
    }

    /**
    * sg转款申请信息
    * @param {number} id
    * @returns {ResponseData}
    */
    getTkApply(id: number): Observable<ResponseData> {
        return this._http.get(`/sg/tk/get/${id}`);
    }
    /**
    * 编辑sg转款申请
    * @param {number} id
    * @param {any} item
    * @returns {ResponseData}
    */
    editTkApply(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/tk/edit/${id}`, item);
    }

    /**
  * sg退款申请->删除
  * @param {number[]} ids
  */
    removeTk(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/tk/delete', { ids: ids });
    }

    /**
* sg退款申请->申请单明细
* @param {object} params
* @returns {ResponseData}
*/
    getTkSgDtlList(params?: object): Observable<ResponseListData> {
        return this._http.get('/sg/tk/dtl/list', params);
    }

    /**
* sg退款申请->细单添加
* @param {any} item
* @returns {ResponseData}
*/
    addTkDtlApply(item: any): Observable<ResponseData> {
        return this._http.post('/sg/tk/dtl/add', item);
    }

    /**
 * sg退款申请->细单删除
 * @param {number[]} ids
 */
    removeTkDtl(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sg/tk/dtl/delete', { ids: ids });
    }

    /**
* SG退款细单修改
* @param {number} id
* @param {any} item
* @returns {ResponseData}
*/
    editTkDtl(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sg/tk/dtl/edit/${id}`, item);
    }


    /**
* sg批量退款
* @param {any} item
* @returns {ResponseData}
*/
    addManySgTk(item: any): Observable<ResponseData> {
        return this._http.post('/sg/tk/add-many', item);
    }

    /**
* sg批量转款
* @param {any} item
* @returns {ResponseData}
*/
    addManySgZk(item: any): Observable<ResponseData> {
        return this._http.post('/sg/zk/add-many', item);
    }

    /**
* sg转款通过区域经理id获取部门
* @param {object} params
* @returns {ResponseData}
*/
    getDept(params?: object): Observable<ResponseListData> {
        return this._http.get('/dept/list', params);
    }
}
