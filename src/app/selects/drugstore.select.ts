import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 药店选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function drugstoreConfig(config, type?: 'checkbox' | 'radio'): selectModal {
    return assign(<selectModal>{
        url: '/drugstore/select',
        modalSize: 'lg',
        rowClassName: (item, i) => {
            const isdisabled = item.status == 0 ? 'red' : '';
            return i % 2 ? `${isdisabled} even` : isdisabled;
        },
        columns: [
        {
            type: type ? type : 'radio',
            title: 'ID',
            index: 'id',
        },
        {
            title: '药店名称',
            index: 'name',
        },
        {
            title: '省',
            index: 'province_name',
        },
        {
            title: '市',
            index: 'city_name',
        },
        {
            title: '区(县)',
            index: 'district_name',
            format: (item) => {
                return `${item.district_name} ${item.status == 0 ? '禁用' : ''}`;
            }
        }
        ],
        showTable: [
        {
            title: 'ID',
            index: 'id',
        },
        {
            title: '医院名称',
            index: 'name',
        },
        {
            title: '省',
            index: 'province_name',
        },
        {
            title: '市',
            index: 'city_name',
        },
        {
            title: '区(县)',
            index: 'district_name',
        }
        ],
    }, config);
}
