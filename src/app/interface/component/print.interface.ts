export interface PrintTplClass {
    /** 打印模板类 */
    class: any;
    /** 条件: 当条件执行为真时调用此模板类 */
    term: (item: any) => boolean;
}

/** 物流标签 */
export interface LogisticsTags {
    /** 主单ID */
    main_id: number;
    /** 打印份数 */
    number_of_prints: number;
    /** 打印单号 */
    print_order_no: string;
    /** 标签日期 */
    label_date: string;
    /** 公司简称 */
    deliveryCompany: string;
    /** 物流简称 */
    expressCompany: string;
    /** 收货地区 */
    sendto_area: string;
    /** 件数 */
    amount: string;
}
