import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { HospitalForm, HospitalnetForm, goodsPatternForm, customerPatternForm, deliveryPatternForm, pharmacyMeetingForm, HospitalCollaborativeForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class HospitalService {
    private URL: string = '/hospital/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    // 获取列表数据
    gethospitalData(): Observable<ResponseListData> {
        return this._http.get(this.URL);
    }

    /**
     * 添加数据
     * @param {HospitalForm} item
     * @returns {ResponseData}
     */
    add(item: HospitalForm): Observable<ResponseData> {
        return this._http.post('/hospital/add', item);
    }

    /**
     * 编辑数据
     * @param {number} id
     * @param {hospitalForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: HospitalForm): Observable<ResponseData> {
        return this._http.post(`/hospital/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/hospital/get/${id}`);
    }

    /**
     * 删除数据
     * @param {number[]} ids
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/hospital/delete', { ids: ids });
    }

    /**
 * 现存量查询
 * @param {any} params
 * @returns {ResponseListData}
 */
    goodsStockList(params: any): Observable<ResponseListData> {
        return this._http.get('/goods/stock/list', params);
    }

    /**============================================ 医院网络 ========================================== */
    /**
     * 获取列表数据
     * @param {object} params
     */
    gethospitalnetData(params: object): Observable<ResponseListData> {
        return this._http.get('/hospital/net/list', params);
    }

    /**
     * 添加数据
     * @param {HospitalnetForm} item
     * @returns {ResponseData}
     */
    addNet(item: HospitalnetForm): Observable<ResponseData> {
        return this._http.post('/hospital/net/add', item);
    }

    /**
     * 编辑数据
     * @param {number} id
     * @param {HospitalnetForm} item
     * @param {ResponseData}
     */
    editNet(id: number, item: HospitalnetForm): Observable<ResponseData> {
        return this._http.post(`/hospital/net/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     */
    viewNet(id: number): Observable<ResponseData> {
        return this._http.get(`/hospital/net/get/${id}`);
    }

    /**
     * 删除数据
     * @param {number[]} ids
     */
    removeNet(ids: number[]): Observable<ResponseData> {
        return this._http.post('/hospital/net/delete', { ids: ids });
    }

    /**============================================ 医院网络 ========================================== */
    /**
 * 新增医院开发添加数据
 * @returns {ResponseData}
 */
    addHospitalDev(item: any): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/add', item);
    }

    /**
 * 编辑医院开发添加数据
 * @returns {ResponseData}
 */
    editHospitalDev(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/edit/${id}`, item);
    }

    /**
* 医院开发跟进 
* @returns {ResponseData}
*/
    addRecordHospitalDev(item: any): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/add_record', item);
    }
    /**
      * 医院开发查看
      * @param {number} id
      */
    viewHospitalDev(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/get/${id}`);
    }
    /**
* 新增产品格局
* @returns {ResponseData}
*/
    addGoodsPattern(item: goodsPatternForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/goods_pattern_add', item);
    }

    /**
     * 编辑产品格局
     * @param {number} id
     * @param {goodsPatternForm} item
     * @param {ResponseData}
     */
    editGoodsPattern(id: number, item: goodsPatternForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/goods_pattern_edit/${id}`, item);
    }
    /**
     * 获取单个产品格局详情
     * @param {number} id
     */
    getGoodsPattern(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/goods_pattern_get/${id}`);
    }
    /**
 * 删除产品格局
 * @param {number[]} ids
 */
    removeGoodsPattern(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/goods_pattern_delete', { ids: ids });
    }

    /**
* 新增客户格局
* @returns {ResponseData}
*/
    addCustomerPattern(item: customerPatternForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/customer_pattern_add', item);
    }

    /**
     * 编辑客户格局
     * @param {number} id
     * @param {customerPatternForm} item
     * @param {ResponseData}
     */
    editCustomerPattern(id: number, item: customerPatternForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/customer_pattern_edit/${id}`, item);
    }
    /**
     * 获取单个客户格局详情
     * @param {number} id
     */
    getCustomerPattern(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/customer_pattern_get/${id}`);
    }
    /**
    * 删除客户格局
    * @param {number[]} ids
    */
    removeCustomerPattern(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/customer_pattern_delete', { ids: ids });
    }

    /**
* 新增药事会
* @returns {ResponseData}
*/
    addPharmacyMeeting(item: pharmacyMeetingForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/pharmacy_meeting_add', item);
    }

    /**
     * 编辑药事会
     * @param {number} id
     * @param {pharmacyMeetingForm} item
     * @param {ResponseData}
     */
    editPharmacyMeeting(id: number, item: pharmacyMeetingForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/pharmacy_meeting_edit/${id}`, item);
    }
    /**
     * 获取单个药事会详情
     * @param {number} id
     */
    getPharmacyMeeting(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/pharmacy_meeting_get/${id}`);
    }
    /**
    * 删除药事会
    * @param {number[]} ids
    */
    removePharmacyMeeting(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/pharmacy_meeting_delete', { ids: ids });
    }

    /**
* 新增配送格局
* @returns {ResponseData}
*/
    addDeliveryPattern(item: deliveryPatternForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/company_pattern_add', item);
    }

    /**
     * 编辑配送格局
     * @param {number} id
     * @param {deliveryPatternForm} item
     * @param {ResponseData}
     */
    editDeliveryPattern(id: number, item: deliveryPatternForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/company_pattern_edit/${id}`, item);
    }
    /**
     * 获取单个配送格局详情
     * @param {number} id
     */
    getDeliveryPattern(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/company_pattern_get/${id}`);
    }
    /**
    * 删除配送格局
    * @param {number[]} ids
    */
    removeDeliveryPattern(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/company_pattern_delete', { ids: ids });
    }
    /**============================================ 医院协访========================================== */

    /**
     * 获取医院协访详情
     * @param {number} id
     */
    getHospitalCollaborativeVisit(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_collaborative_visit/pc/get/${id}`);
    }

    /**
     * 新增医院协访
     * @param {HospitalCollaborativeForm} item
     * @returns {ResponseData}
     */
    addHospitalCollaborativeVisit(item: HospitalCollaborativeForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_collaborative_visit/pc/add', item);
    }

    /**
     * 编辑医院协访
     * @param {HospitalCollaborativeForm} item
     * @param {number} id
     * @returns {ResponseData}
     */
    editHospitalCollaborativeVisit(id: number, item: HospitalCollaborativeForm): Observable<ResponseData> {
        return this._http.post(
            `/sales_behavior/hospital_collaborative_visit/pc/edit/${id}`,
            item,
        );
    }

    /**
     * 医院协访OA审批 
     * @param {number} id 会议ID
     * @returns {ResponseData}
     */
    oaAuditHospitalCollaborativeVisit(id: number): Observable<ResponseData> {
        return this._http.post(
            `/sales_behavior/hospital_collaborative_visit/pc/oa_audit/${id}`,
        );
    }

    /**
     * 医院协访总结提报OA
     * @param {number} id 会议ID
     * @returns {ResponseData}
     */
    oaSummariseAudit(id: number): Observable<ResponseData> {
        return this._http.post(
            `/sales_behavior/hospital_collaborative_visit/pc/oa_summarise_audit/${id}`,
        );
    }
    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    deleteHospitalCollaborativeVisit(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_collaborative_visit/pc/delete`, { ids: ids });
    }

    /**
  * 总结
  * @param {number} id
  * @param {any} item
  * @param {ResponseData}
  */
    summariseHospitalCollaborative(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_collaborative_visit/pc/summarise/${id}`, item);
    }


    /**
 * 修改责任人
 * @param {any} item
 * @returns {ResponseData}
 */
    hospitalDevChangeUser(item: any): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/change_user', item);
    }

    /**
     * 获取otc医院详情
     * @param {number} id
     */
    getOtcHospitalDev(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_dev_pc/get/${id}`);
    }

    /**
* otc医院编辑
* @param {number} id
* @param {any} item
* @param {ResponseData}
*/
    editOtcHospitalDev(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/edit/${id}`, item);
    }

    /**
 * 修改开发状态
 * @param {any} item
 * @returns {ResponseData}
 */
    hospitalDevChangeStatus(item: any): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_dev_pc/change_status', item);
    }

    //otc删除

    /**
 * 删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
    hospitalDevDelete(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_dev_pc/delete`, { ids: ids });
    }

    /**
      * 新增领料信息
      * @param {any} item
      * @returns {ResponseData}
      */
    addHospitalVisitMaterial(item: any): Observable<ResponseData> {
        return this._http.post('/sales_behavior/hospital_collaborative_visit/pc/add_material', item);
    }

    /**
     * 编辑领料信息
     * @param {any} item
     * @param {number} id
     * @returns {ResponseData}
     */
    editHospitalVisitMaterial(id: number, item: any): Observable<ResponseData> {
        return this._http.post(
            `/sales_behavior/hospital_collaborative_visit/pc/update_material/${id}`,
            item,
        );
    }

    /**
   * 单个领料信息
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
    getHospitalVisitMaterial(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_collaborative_visit/pc/get_material/${id}`);
    }


    /**
   * 删除领料信息
   * @param {number[]} id
   * @returns {ResponseData}
   */
    deleteHospitalVisitMaterial(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_collaborative_visit/pc/delete_material`, { ids: ids });
    }

}
