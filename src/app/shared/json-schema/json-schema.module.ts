import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { DelonFormModule, WidgetRegistry } from '@delon/form';

import { TinymceWidget } from '../widgets/tinymce/tinymce.widget';
// import { UEditorWidget } from './widgets/ueditor/ueditor.widget';
import { SelectModalWidget } from '../widgets/select-modal/select-modal.widget';
import { PasswordShowWidget } from '../widgets/password-show/password-show.widget';
import { TreeSelectWidget } from '../widgets/tree-select/tree-select.widget';
import { SelectIconWidget } from '../widgets/select-icon/select-icon.widget';
import { IncreaseInputWidget } from '../widgets/increase-input/increase-input.widget';
import { InputWidget } from '../widgets/input/input.widget';
import { InputNumberWidget } from '../widgets/input-number/input-number.widget';
import { MarkdownWidget } from '../widgets/markdown/markdown.widget';

export const SCHEMA_THIRDS_COMPONENTS = [
  TinymceWidget,
  // UEditorWidget,
  SelectModalWidget,
  PasswordShowWidget,
  TreeSelectWidget,
  SelectIconWidget,
  IncreaseInputWidget,
  InputWidget,
  InputNumberWidget,
  MarkdownWidget,
];

@NgModule({
  declarations: SCHEMA_THIRDS_COMPONENTS,
  entryComponents: SCHEMA_THIRDS_COMPONENTS,
  imports: [SharedModule, DelonFormModule.forRoot()],
  exports: [...SCHEMA_THIRDS_COMPONENTS],
})
export class JsonSchemaModule {
  constructor(widgetRegistry: WidgetRegistry) {
    widgetRegistry.register(MarkdownWidget.KEY, MarkdownWidget);
    widgetRegistry.register(TinymceWidget.KEY, TinymceWidget);
    // widgetRegistry.register(UEditorWidget.KEY, UEditorWidget);
    widgetRegistry.register(SelectModalWidget.KEY, SelectModalWidget);
    widgetRegistry.register(PasswordShowWidget.KEY, PasswordShowWidget);
    widgetRegistry.register(TreeSelectWidget.KEY, TreeSelectWidget);
    widgetRegistry.register(SelectIconWidget.KEY, SelectIconWidget);
    widgetRegistry.register(IncreaseInputWidget.KEY, IncreaseInputWidget);
    widgetRegistry.register(InputWidget.KEY, InputWidget);
    widgetRegistry.register(InputNumberWidget.KEY, InputNumberWidget);
  }
}
