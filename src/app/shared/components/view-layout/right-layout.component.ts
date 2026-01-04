import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
    selector: 'fs-right-layout',
    template: `<ng-content></ng-content>`,
    styles: [],
    host: {
        '[class.right-layout]': 'true',
    },
})

export class RightLayoutComponent implements OnInit, OnDestroy {
    constructor() {}

    ngOnInit(): void {}

    ngOnDestroy(): void {}
}