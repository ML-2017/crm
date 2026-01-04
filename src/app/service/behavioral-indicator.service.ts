import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import {
  behaviorAchievementParams,
  singleBehaviorTargetParams,
} from '../interface/params.interface';
import {
  releaseBehaviorTargetForm,
  residentCityForm,
} from '../interface/from.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class BehavioralIndicatorService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /** ========================================  附件管理 ======================================= */
  /**
   * 获取OTC自营人员
   * @param {any} params
   * @returns {ResponseListData}
   */
  getOTCList(params?: any): Observable<ResponseListData> {
    return this._http.get('/user/getOTCList', params);
  }

  /**
   * 行为指标下达
   * @param {releaseBehaviorTargetForm} item
   * @returns {ResponseData}
   */
  releaseBehaviorTarget(
    item: releaseBehaviorTargetForm,
  ): Observable<ResponseData> {
    return this._http.post('/cabin/index_release/releaseBehaviorTarget', item);
  }

  /**
   * 获取单个行为指标配置
   * @param {singleBehaviorTargetParams} item
   * @returns {ResponseData}
   */
  getBehaviorTarget(
    item: singleBehaviorTargetParams,
  ): Observable<ResponseData> {
    return this._http.post('/cabin/index_release/getBehaviorTarget', item);
  }

  /**
   * 修改常驻城市
   * @param {residentCityForm} item
   * @returns {ResponseData}
   */
  editResidentCity(
    userId: number,
    item: residentCityForm,
  ): Observable<ResponseData> {
    return this._http.post(`/user/edit/${userId}`, item);
  }

  /**
   * 行为指标达成
   * @param {behaviorAchievementParams} item
   * @returns {ResponseData}
   */
  behaviorAchievementList(
    item: behaviorAchievementParams,
  ): Observable<ResponseData> {
    return this._http
      .post('/cabin/index_release/getBehaviorAchievementList', item)
      .pipe(
        map(m => {
          // 部门数据处理
          if (item.dept_id && item.dept_id > 0) {
            if (m.data.length > 0) {
              m.data.forEach(ele => {
                ele.data.keys = Object.keys(ele.data);
                // 人员数据
                // if (item.dept_id === 50) {
                //   ele.data.agency_commerce.standard = ele.data.agency_commerce.category;
                //   ele.data.agency_commerce.children = ele.data.agency_commerce.type;
                //   ele.data.agency_commerce.target_text = `${ele.data.agency_commerce.target}${ele.data.agency_commerce.unit}`;

                //   ele.data.customer_visit.standard = ele.data.customer_visit.category;
                //   ele.data.customer_visit.children = ele.data.customer_visit.type;
                //   ele.data.customer_visit.target_text = `${ele.data.customer_visit.target}${ele.data.customer_visit.unit}`;

                //   ele.data.chain_headquarters_visit.standard = ele.data.chain_headquarters_visit.category;
                //   ele.data.chain_headquarters_visit.children = ele.data.chain_headquarters_visit.type;
                //   ele.data.chain_headquarters_visit.target_text = `${ele.data.chain_headquarters_visit.target}${ele.data.chain_headquarters_visit.unit}`;

                //   ele.data.chain_stores_visit_medicalins.standard = ele.data.chain_stores_visit_medicalins.category;
                //   ele.data.chain_stores_visit_medicalins.children = ele.data.chain_stores_visit_medicalins.type;
                //   ele.data.chain_stores_visit_medicalins.target_text = `${ele.data.chain_stores_visit_medicalins.target}${ele.data.chain_stores_visit_medicalins.unit}`;
                // }
                // if (item.dept_id > 0 && item.isSecondControlTarget) {
                //   ele.data.delivery_company_visit_promotion_meeting.standard = ele.data.delivery_company_visit_promotion_meeting.category;
                //   ele.data.delivery_company_visit_promotion_meeting.children = ele.data.delivery_company_visit_promotion_meeting.type;
                //   ele.data.delivery_company_visit_promotion_meeting.target_text = `${ele.data.delivery_company_visit_promotion_meeting.target}${ele.data.delivery_company_visit_promotion_meeting.unit}`;

                //   ele.data.delivery_company_visit_promotion_train.standard = ele.data.delivery_company_visit_promotion_train.category;
                //   ele.data.delivery_company_visit_promotion_train.children = ele.data.delivery_company_visit_promotion_train.type;
                //   ele.data.delivery_company_visit_promotion_train.target_text = `${ele.data.delivery_company_visit_promotion_train.target}${ele.data.delivery_company_visit_promotion_train.unit}`;

                //   ele.data.evection_visit.standard = ele.data.evection_visit.category;
                //   ele.data.evection_visit.children = ele.data.evection_visit.type;
                //   ele.data.evection_visit.target_text = `${ele.data.evection_visit.target}${ele.data.evection_visit.unit}`;
                // }
                // ele.data.evection.standard = ele.data.evection.category;
                // ele.data.evection.children = ele.data.evection.type;
                // ele.data.evection.target_text = `${ele.data.evection.target}${ele.data.evection.unit}`;

                // ele.data.delivery_company_visit.standard = ele.data.delivery_company_visit.category;
                // ele.data.delivery_company_visit.children = ele.data.delivery_company_visit.type;
                // ele.data.delivery_company_visit.target_text = `${ele.data.delivery_company_visit.target}${ele.data.delivery_company_visit.unit}`;

                ele.data.keys.forEach(key => {
                  if (ele.data[key].info) {
                    ele.data[key].info.forEach((item, idx) => {
                      ele.data[key][`month_${idx}_target`] = item.target;
                      ele.data[key][`month_${idx}_total`] = item.total;
                      ele.data[key][`month_${idx}_complent`] = Boolean(item.is_complent);
                    });
                  }
                });
              });
            }
            return m;
          } else {
            // 人员数据
            m.data.keys = Object.keys(m.data);
            // if (m.data.agency_commerce) {
            //   m.data.agency_commerce.standard = m.data.agency_commerce.category;
            //   m.data.agency_commerce.children = m.data.agency_commerce.type;
            //   m.data.agency_commerce.target_text = `${m.data.agency_commerce.target}${m.data.agency_commerce.unit}`;
            // }

            // m.data.evection.standard = m.data.evection.category;
            // m.data.evection.children = m.data.evection.type;
            // m.data.evection.target_text = `${m.data.evection.target}${m.data.evection.unit}`;

            // if (m.data.customer_visit) {
            //   m.data.customer_visit.standard = m.data.customer_visit.category;
            //   m.data.customer_visit.children = m.data.customer_visit.type;
            //   m.data.customer_visit.target_text = `${m.data.customer_visit.target}${m.data.customer_visit.unit}`;
            // }

            // if (m.data.chain_headquarters_visit) {
            //   m.data.chain_headquarters_visit.standard = m.data.chain_headquarters_visit.category;
            //   m.data.chain_headquarters_visit.children = m.data.chain_headquarters_visit.type;
            //   m.data.chain_headquarters_visit.target_text = `${m.data.chain_headquarters_visit.target}${m.data.chain_headquarters_visit.unit}`;
            // }

            // if (m.data.chain_headquarters_visit_nr) {
            //   m.data.chain_headquarters_visit_nr.standard = m.data.chain_headquarters_visit_nr.category;
            //   m.data.chain_headquarters_visit_nr.children =
            //     m.data.chain_headquarters_visit_nr.type;
            //   m.data.chain_headquarters_visit_nr.target_text = `${m.data.chain_headquarters_visit_nr.target}${m.data.chain_headquarters_visit_nr.unit}`;
            // }

            // if (m.data.chain_stores_visit_medicalins) {
            //   m.data.chain_stores_visit_medicalins.standard = m.data.chain_stores_visit_medicalins.category;
            //   m.data.chain_stores_visit_medicalins.children = m.data.chain_stores_visit_medicalins.type;
            //   m.data.chain_stores_visit_medicalins.target_text = `${m.data.chain_stores_visit_medicalins.target}${m.data.chain_stores_visit_medicalins.unit}`;
            // }
            // if (m.data.chain_stores_visit) {
            //   m.data.chain_stores_visit.standard = m.data.chain_stores_visit.category;
            //   m.data.chain_stores_visit.children = m.data.chain_stores_visit.type;
            //   m.data.chain_stores_visit.target_text = `${m.data.chain_stores_visit.target}${m.data.chain_stores_visit.unit}`;
            // }
            // if (m.data.chain_stores_visit_nr) {
            //   m.data.chain_stores_visit_nr.standard = m.data.chain_stores_visit_nr.category;
            //   m.data.chain_stores_visit_nr.children = m.data.chain_stores_visit_nr.type;
            //   m.data.chain_stores_visit_nr.target_text = `${m.data.chain_stores_visit_nr.target}${m.data.chain_stores_visit_nr.unit}`;
            // }

            // m.data.delivery_company_visit.standard = m.data.delivery_company_visit.category;
            // m.data.delivery_company_visit.children = m.data.delivery_company_visit.type;
            // m.data.delivery_company_visit.target_text = `${m.data.delivery_company_visit.target}${m.data.delivery_company_visit.unit}`;

            // if (m.data.delivery_company_visit_nr) {
            //   m.data.delivery_company_visit_nr.standard = m.data.delivery_company_visit_nr.category;
            //   m.data.delivery_company_visit_nr.children = m.data.delivery_company_visit_nr.type;
            //   m.data.delivery_company_visit_nr.target_text = `${m.data.delivery_company_visit_nr.target}${m.data.delivery_company_visit_nr.unit}`;
            // }
            // if (m.data.delivery_company_visit_promotion_meeting) {
            //   m.data.delivery_company_visit_promotion_meeting.standard = m.data.delivery_company_visit_promotion_meeting.category;
            //   m.data.delivery_company_visit_promotion_meeting.children = m.data.delivery_company_visit_promotion_meeting.type;
            //   m.data.delivery_company_visit_promotion_meeting.target_text = `${m.data.delivery_company_visit_promotion_meeting.target}${m.data.delivery_company_visit_promotion_meeting.unit}`;
            // }
            // if (m.data.delivery_company_visit_promotion_train) {
            //   m.data.delivery_company_visit_promotion_train.standard = m.data.delivery_company_visit_promotion_train.category;
            //   m.data.delivery_company_visit_promotion_train.children = m.data.delivery_company_visit_promotion_train.type;
            //   m.data.delivery_company_visit_promotion_train.target_text = `${m.data.delivery_company_visit_promotion_train.target}${m.data.delivery_company_visit_promotion_train.unit}`;
            // }
            // if (m.data.evection_visit) {
            //   m.data.evection_visit.standard = m.data.evection_visit.category;
            //   m.data.evection_visit.children = m.data.evection_visit.type;
            //   m.data.evection_visit.target_text = `${m.data.evection_visit.target}${m.data.evection_visit.unit}`;
            // }
            m.data.keys.forEach(key => {
              m.data[key].info.forEach((item, idx) => {
                m.data[key][`month_${idx}_target`] = item.target;
                m.data[key][`month_${idx}_total`] = item.total;
                m.data[key][`month_${idx}_complent`] = Boolean(item.is_complent);
              });
            });
            return m;
          }
        }),
      );
  }

  /** ========================================  三终端指标管理 ======================================= */
  /**
   * 获取三终端事业部
   * @param {any} params
   * @returns {ResponseListData}
   */
  getSZDList(params?: any): Observable<ResponseListData> {
    return this._http.get('/user/getSZDList', params);
  }

  /** ========================================  商控指标管理 ======================================= */
  /**
   * 根据部门id获取组织架构
   * @param {any} params
   * @returns {ResponseListData}
   */
  getTreeOptions(params?: any): Observable<ResponseListData> {
    return this._http.get('/dept/tree_options', params);
  }

}
