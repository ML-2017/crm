import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataSendService {
  public subject = new Subject<any>();
  public subjectNotity = new Subject<any>();
  public userData: any;
  public roleData: any;

  getData$ = this.subject.asObservable();

  constructor() {}

  sendUserData(data: any) {
    this.userData = data;
    this.subject.next({ data: data });
  }

  /**
   * 切换角色时
   * @param {any} data
   */
  changeRoleSend(data) {
    this.roleData = data;
    this.subject.next({ data: data });
  }

  get user(): any {
    return this.userData;
  }

  get rloe(): any {
    return this.roleData;
  }

  /**
   * 数据变更通知
   * @param {string} type 类型
   * @param {any} data 数据
   */
  dataChangeSend(type: string, data: any) {
    this.subject.next({ type, data });
  }

  /**
   * 通知
   * @param {string} event
   * @param {any} data
   */
  notify(event: string, data?: any) {
    this.subjectNotity.next({ event: event, data: data });
  }

  get listen(): Observable<{ event: string; data: any }> {
    return this.subjectNotity.asObservable();
  }
}
