import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 医院选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/hospital/select',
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

/**
 * 医院选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/hospital_list',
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
          title: '医院名称',
          index: 'name',
        },
        {
          title: '医院等级',
          index: 'level_name',
        },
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
          title: '医院等级',
          index: 'level_name',
        },
      ],
    },
    config,
  );
}

/**
 * 科室选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalDeptListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/hospital_dept_list',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      filterName: 'dept_name',
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '科室名称',
          index: 'dept_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '科室名称',
          index: 'dept_name',
        },
      ],
    },
    config,
  );
}

/**
 * 医生选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function doctorListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/doctor_list',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      filterName: 'doctor_name',
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生姓名',
          index: 'doctor_name',
        },
        {
          title: '科室',
          index: 'dept_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生姓名',
          index: 'doctor_name',
        },
        {
          title: '科室',
          index: 'dept_name',
        },
      ],
    },
    config,
  );
}

/**
 * 医院开发===>医院选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalDevListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_dev_pc/hospital_list',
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
          title: '医院名称',
          index: 'name',
        },
        {
          title: '医院等级',
          index: 'level_name',
        },
        {
          title: '省份',
          index: 'province.name',
        },
        {
          title: '市区',
          index: 'city.name',
        },
        {
          title: '区县',
          index: 'district.name',
        },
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
          title: '医院等级',
          index: 'level_name',
        },
        {
          title: '省份',
          index: 'province.name',
        },
        {
          title: '市区',
          index: 'city.name',
        },
        {
          title: '区县',
          index: 'district.name',
        },
      ],
    },
    config,
  );
}
/**
 * 医院开发===>otc选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalDevOtcListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_dev_pc/hospital_list',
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
          title: 'OTC名称',
          index: 'name',
        },
        {
          title: '省份',
          index: 'province.name',
        },
        {
          title: '市区',
          index: 'city.name',
        },
        {
          title: '区县',
          index: 'district.name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: 'OTC名称',
          index: 'name',
        },
        {
          title: '省份',
          index: 'province.name',
        },
        {
          title: '市区',
          index: 'city.name',
        },
        {
          title: '区县',
          index: 'district.name',
        },
      ],
    },
    config,
  );
}
/**
 * 医院开发===>医生选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalDoctorListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_dev_pc/doctor_list',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'checkbox',
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生名称',
          index: 'name',
        },
        {
          title: '科室名称',
          index: 'dept_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生名称',
          index: 'name',
        },
        {
          title: '科室名称',
          index: 'dept_name',
        },
      ],
    },
    config,
  );
}

/**
 * 医院拜访医院选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalVisitConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/sales_behavior/hospital_visit/pc/get_hospital_list',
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
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '医院名称',
        index: 'name',
      }
    ],
  }, config);
}

/**
 * 医院拜访===>医生选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalVisitDoctorListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_visit/pc/get_hospital_doctor_list',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      filterName: 'doctor_name',
      columns: [
        {
          type: type ? type : 'checkbox',
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生名称',
          index: 'doctor_name',
        },
        {
          title: '科室名称',
          index: 'depart_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '医生名称',
          index: 'doctor_name',
        },
        {
          title: '科室名称',
          index: 'depart_name',
        },
      ],
    },
    config,
  );
}
