import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * UF商业公司选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function companyConfig(config, type?: 'checkbox' | 'radio',): selectModal {
  return assign(
    <selectModal>{
      url: '/uf/sync/company/select',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        let isdisabled = '';
        if (item.expire_days <= 0) {
          return (isdisabled = 'red');
        } else if (item.expire_days <= 30) {
          return (isdisabled = 'orange');
        }
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '配送公司名称',
          index: 'name',
        },
        {
          title: '起始日期',
          index: 'sync_at',
        },
        {
          title: '停用日期',
          index: 'end_date',
          format: item => {
            if (item.expire_days <= 0) {
              return `${item.end_date ? item.end_date + ' 过期' : ''
                }`;
            } else if (item.expire_days <= 30) {
              return `${item.end_date
                ? item.end_date +
                `还剩${item.expire_days}天过期`
                : ''
                } `;
            }
            return item.end_date ? item.end_date : '';
          },
        },
        {
          title: 'NCC编码',
          index: 'ncc.code',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '名称',
          index: 'name',
        },
        {
          title: '简称',
          index: 'short_name',
        },
      ],
    },
    config,
  );
}

/**
 * CRM商业公司选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function aliasCompanyConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/alias/delivery_company/select',
      modalSize: 'lg',
      resProcess: data => {
        if (Array.isArray(data)) {
          return data.map(item => {
            if (item.company) {
              item.factory = item.company;
              delete item.company;
            }
            return item;
          });
        }
        return data;
      },
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '商业公司名称',
          index: 'name',
        },
        {
          title: '所属公司',
          index: 'factory.name',
        },
        {
          title: '物流标签公司简称',
          index: 'short_name_of_express',
        },
      ],
    },
    config,
  );
}

/**
 * 省份
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function provinceConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/province/list',
      modalSize: 600,
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '省份',
          index: 'name',
        },
      ],
    },
    config,
  );
}


/**
 * 出入库登记商业公司选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function compManageCompanyConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/comp_manage/list',
      modalSize: 'lg',
      filterId: 'delivery_company_id',
      filterName: 'delivery_company_name',
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'delivery_company_id',
        },
        {
          title: '商业公司名称',
          index: 'delivery_company_name',
        },
        {
          title: '商务负责人',
          index: 'person_name',
        },
        {
          title: '采集供应商',
          index: 'source_name',
        },
      ],
    },
    config,
  );
}
