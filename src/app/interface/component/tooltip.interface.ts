/** 栏目配置 */
export interface TipColumns {
    /** 标题 */
    title: string;
    /** 列数据在数据项中对应的 key */
    index: string;
}

/** 客户 */
export interface CustomerTooltipInterface {
    /** ID */
    id?: number;
    /** 名称 */
    name: string;
    /** 省份 */
    province_name?: string;
    /** 城市 */
    city_name?: string;
    /** 县区 */
    district_name?: string;
}

/** 用户 */
export interface UserTooltips {
    /** ID */
    id?: number;
    /** 名称 */
    name?: string;
    /** 部门 */
    dept_name?: string;
    /** 职位 */
    position?: string;
}

/** 货品 */
export interface GoodsTooltipsInterface {
    /** ID */
    id?: number;
    /** 货品名称 */
    name?: string;
    /** 货品规格 */
    type?: string;
    /** 生产厂家 */
    factory_name?: string;
}

/** 医院网络 */
export interface HospitalTooltipInterface extends CustomerTooltipInterface {}
