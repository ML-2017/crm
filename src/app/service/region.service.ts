import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { NzMessageService } from 'ng-zorro-antd';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { SFSchemaEnumType } from '@delon/form';
import { ResolveData } from '@angular/router';
import { ProvinceForm, CityForm, DistrictForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class RegionService {
    public http: _HttpClient;
    constructor(
        private _http: _HttpClient,
        private _ms: NzMessageService) {
          this.http = _http;
        }

    /**
     * 获取省份数据 分页
     * @param {Object} params
     * @returns {ResponseListData}
     */
    getProvinceList(params?: Object): Observable<ResponseListData> {
        params = params ? params : '';
        return this._http.get('/province/list', params);
    }

    /**
     * 获取省份数据 不分页
     * @returns {ResponseData}
     */
    getProvinceOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/province/options').pipe(
            map((v) => (<SFSchemaEnumType[]>v.data)),
        );
    }

    /**
     * 添加省份数据
     * @param {ProvinceForm} item
     * @returns {ResponseData}
     */
    addProvince(item: ProvinceForm): Observable<ResponseData> {
        return this._http.post('/province/add', item);
    }

    /**
     * 删除省份
     * @param {number} id
     * @returns {ResponseData}
     */
    removeProvince(id: number): Observable<ResponseData> {
       return this._http.post(`/province/delete`, { ids: [id] });
    }

    /**
     * 删除多个省份
     * @param {number[]} ids ids: '12, 23' 字符串以逗号分割
     * @returns {ResponseData}
     */
    batchRemoveProvince(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/province/delete`, { ids: ids });
    }

    /**
     * 修改省份
     * @param {number} id
     * @param {ProvinceForm} item
     * @returns {ResponseData}
     */
    editProvince(id: number, item: ProvinceForm): Observable<ResponseData> {
        return this._http.post(`/province/edit/${id}`, item);
    }

    /**
     * 获取市区数据
     * @param {Object} params
     * @returns {ResponseListData}
     */
    getCityList(params?: Object): Observable<ResponseListData> {
        params = params ? params : '';
        return this._http.get('/city/list', params);
    }

    /**
     * 添加市区
     * @param {CityForm} item
     * @returns {ResponseData}
     */
    addCity(item: CityForm): Observable<ResponseData> {
        return this._http.post(`/city/add`, item);
    }

    /**
     * 修改市区
     * @param {number} id
     * @param {CityForm} item
     * @returns {ResponseData}
     */
    editCity(id: number, item: CityForm): Observable<ResponseData> {
        return this._http.post(`/city/edit/${id}`, item);
    }

    /**
     * 删除城市
     * @param {number} id
     * @returns {ResponseData}
     */
    removeCity(id: number): Observable<ResponseData> {
        return this._http.post(`/city/delete`, { ids: [id] });
    }

    /**
     * 删除多个城市
     * @param {number[]} ids ids: '12, 23' 字符串以逗号分割
     * @returns {ResponseData}
     */
    batchRemoveCity(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/city/delete`, { ids: ids });
    }

    /**
     * 省市级联数据，返回树
     * @returns {SFSchemaEnumType}
     */
    getCityCascadeOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/city/cascade_options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 省市县级联数据，返回树
     * @returns {SFSchemaEnumType}
     */
    getDistrictCascadeOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/district/cascade_options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 获取县/区数据
     * @param {Object} params
     * @returns {ResponseListData}
     */
    getDistrictList(params?: Object): Observable<ResponseListData> {
        params = params ? params : '';
        return this._http.get<ResolveData>('/district/list', params).pipe(
            map(v => v.data),
        );
    }

    /**
     * 添加县/区
     * @param {DistrictForm} item
     * @returns {ResponseData}
     */
    addDistrict(item: DistrictForm): Observable<ResponseData> {
        return this._http.post('/district/add', item);
    }

    /**
     * 删除县/区
     * @param {number} id
     * @returns {ResponseData}
     */
    removeDistrict(id: number): Observable<ResponseData> {
        return this._http.post(`/district/delete`, { ids: [id] });
    }

    /**
     * 删除多个县/区
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    batchRemoveDistrict(ids: number[]): Observable<ResponseData> {
        return this._http.post('/district/delete', { ids: ids } );
    }

    /**
     * 修改县/区
     * @param {number} id
     * @param {DistrictForm} item
     * @returns {ResponseData}
     */
    eidtDistrict(id: number, item: DistrictForm): Observable<ResponseData> {
        return this._http.post(`/district/edit/${id}`, item);
    }

    /**
     * 查看县/区
     * @param {number} id
     */
    viewDistrict(id: number): Observable<ResponseData> {
        return this._http.get(`/district/get/${id}`);
    }
}
