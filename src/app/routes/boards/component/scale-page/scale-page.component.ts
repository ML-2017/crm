import { Component, EventEmitter, HostListener, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { _HttpClient } from '@delon/theme';

@Component({
  selector: 'app-boards-component-scale-page',
  templateUrl: './scale-page.component.html',
  styleUrls: ['./scale-page.component.less'],
})
export class ScalePageComponent implements OnInit {
  //适配比例
  scale: number = 1;
  //设计稿宽度
  fixedWidth: number = 1920;
  //设计稿高度
  fixedHeight: number = 1080;
  //网页宽度
  width: number = 1920;
  //网页高度
  height: number = 1080;
  //是否缩放
  isScale: boolean = false;
  //延时器
  timer: any = null;
  //页面大小重新刷新
  @Output() resizePage = new EventEmitter<string>();

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    //页面回退刷新页面
    this.activatedRoute.url.subscribe(params => {
      ////页面刷新完成hack 应该有更好的回调方法，应等页面刷新完执行resize
      // setTimeout(() => {
        this.resize();
      // }, 0);
    });
  }

  @HostListener('window:resize')
  _resize() {
    this.throttle(() => {
      this.resize();
    }, 500);
  }

  resize(): void {
    let ww = window.innerWidth / this.fixedWidth;
    let wh = window.innerHeight / this.fixedHeight;
    this.scale = ww < wh ? ww : wh;
    this.isScale = this.scale < 0.8;

    //判断屏幕比列不规则 进行同比缩放
    if (this.isScale) {
      document
        .getElementById('scale-box')
        .style.setProperty('--scale', this.scale.toString());
      
      this.width = this.fixedWidth;
      this.height = this.fixedHeight;
    } else {
      this.width = 0;
      this.height = 0;
    }
    setTimeout(() => {
      this.resizePage.emit();
    }, 100);
  }

  //节流函数
  throttle(callback: Function, wait: number): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      if (typeof callback === 'function') {
        callback();
      }
    }, wait);
  }
}
