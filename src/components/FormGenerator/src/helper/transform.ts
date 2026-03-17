import { cloneDeep, upperFirst, lowerFirst } from 'lodash-es';
import { useInputList, useDateList, useSelectList } from '/@/components/FormGenerator/src/helper/config';

export const getRealProps = (data, jnpfKey) => {
  if (Reflect.has(data, 'clearable')) {
    data.allowClear = data.clearable;
    delete data.clearable;
  }
  if (Reflect.has(data, 'filterable')) {
    data.showSearch = data.filterable;
    delete data.filterable;
  }
  if (Reflect.has(data, 'props')) {
    data.fieldNames = data.props;
    delete data.props;
  }
  if (jnpfKey === 'switch') {
    data.checkedValue = data.activeValue;
    data.unCheckedValue = data.inactiveValue;
    delete data.activeValue;
    delete data.inactiveValue;
  }
  if (jnpfKey === 'card') {
    data.title = data.header;
    delete data.title;
    data.hoverable = data.shadow === 'hover';
    delete data.shadow;
  }
  return data;
};
export const getFormSchemaItem = data => {
  const item = getRealProps(data, data.__config__.jnpfKey);
  const componentProps = cloneDeep(item);
  // delete componentProps.__config__;
  delete componentProps.on;
  delete componentProps.__vModel__;
  // if (Reflect.has(item.__config__, 'children')) {
  //   componentProps.children = item.__config__.children;
  // }

  let rules: any[] = [];
  const regList = item.__config__.regList;
  if (regList) {
    for (let i = 0; i < regList.length; i++) {
      rules.push({
        pattern: eval(regList[i].pattern),
        message: regList[i].message,
        trigger: item.__config__.trigger,
      });
    }
  }
  // update by he 必填属性的修改
  const schema = {
    field: item.prop,
    label: item.label,
    defaultValue: item.__config__.defaultValue,
    component: upperFirst(item.__config__.jnpfKey),
    componentProps,
    labelWidth: item.__config__.labelWidth || null,
    required: item.__config__.required || false,
    colProps: { span: item.__config__.span || 24 },
    className: item.__config__.className,
    value: item.value,
    rules,
    __config__: item.__config__,
    isRequire: item.isRequire || false
  };
  // end
  return schema;
};
export const getFormSchemas = (list: any[]) => {
  const schemas: any[] = [];
  const list1: any[] = [];
  const loop = list => {
    for (let i = 0; i < list.length; i++) {
      const schema = getFormSchemaItem(list[i]);
      list1.push({ ...list[i], schema });
      schemas.push(schema);
    }
  };
  loop(list);
  return schemas;
};
export const getFormConfig = formConf => {
  return {
    labelWidth: formConf.labelWidth,
    schemas: getFormSchemas(formConf.fields),
    layout: formConf.labelPosition === 'top' ? 'vertical' : 'horizontal',
    labelAlign: formConf.labelPosition === 'right' ? 'right' : 'left',
    disabled: formConf.disabled,
  };
};
export const getSearchFormSchemas = (list: any[]) => {
  const schemas: any[] = getFormSchemas(list);
  for (let i = 0; i < schemas.length; i++) {
    const e = schemas[i];
    let delList = ['className', 'colProps', 'labelWidth', 'required', 'rules', 'defaultValue'];
    for (let i = 0; i < delList.length; i++) {
      delete e[delList[i]];
    }
    if (useInputList.includes(lowerFirst(e.component))) {
      e.component = 'Input';
      e.componentProps = { placeholder: '请输入' + e.label, allowClear: true };
    }
    if (useDateList.includes(lowerFirst(e.component))) {
      e.component = 'DateRange';
      e.componentProps = { format: 'YYYY-MM-DD HH:mm:ss' };
    }
    if (e.component === 'Switch') {
      e.componentProps = {
        checkedValue: e.componentProps.checkedValue,
        unCheckedValue: e.componentProps.unCheckedValue,
      };
    }
    if (useSelectList.includes(lowerFirst(e.component))) {
      e.component = 'Select';
      e.componentProps = {
        options: e.componentProps.options,
        showSearch: true,
        multiple: e.componentProps.searchMultiple || false,
        fieldNames: e.componentProps.fieldNames,
        placeholder: '请选择' + e.label,
      };
    }
    if (['InputNumber', 'Calculate'].includes(e.component)) {
      e.component = 'NumberRange';
      e.componentProps = { precision: !e.componentProps.precision && e.component === 'Calculate' ? 0 : e.componentProps.precision };
    }
    if (e.component === 'Cascader') {
      e.componentProps = {
        options: e.componentProps.options,
        showSearch: true,
        multiple: e.componentProps.searchMultiple || false,
        fieldNames: e.componentProps.fieldNames,
        showAllLevels: e.componentProps.showAllLevels,
        placeholder: '请选择' + e.label,
      };
    }
    if (e.component === 'TimePicker') {
      e.component = 'TimeRange';
      e.componentProps = { format: e.componentProps.format };
    }
    if (e.component === 'DatePicker') {
      e.component = 'DateRange';
      e.componentProps = { format: e.componentProps.format, dateType: e.componentProps.dateType || "2"};
    }
    if (e.component === 'AreaSelect') {
      e.componentProps = { placeholder: '请选择' + e.label, level: e.componentProps.level };
    }
    if (e.component === 'TreeSelect') {
      e.componentProps = {
        options: e.componentProps.options,
        showSearch: true,
        multiple: e.componentProps.searchMultiple || false,
        fieldNames: e.componentProps.fieldNames,
        placeholder: '请选择' + e.label,
      };
    }
    if (['CreateUser', 'ModifyUser'].includes(e.component)) {
      e.component = 'UserSelect';
      e.componentProps = { placeholder: '请选择' + e.label };
    }
    if (e.component === 'CurrOrganize') {
      e.component = 'OrganizeSelect';
      e.componentProps = { multiple: e.componentProps.searchMultiple || false, placeholder: '请选择' + e.label };
    }
    if (e.component === 'CurrPosition') {
      e.component = 'PosSelect';
      e.componentProps = { multiple: e.componentProps.searchMultiple || false, placeholder: '请选择' + e.label };
    }
    if (['OrganizeSelect', 'DepSelect', 'PosSelect', 'RoleSelect', 'GroupSelect', 'UsersSelect'].includes(e.component)) {
      e.componentProps = {
        selectType: e.componentProps.selectType,
        ableIds: e.componentProps.ableIds,
        multiple: e.componentProps.searchMultiple || false,
        placeholder: '请选择' + e.label,
      };
    }
    if (e.component === 'UserSelect') {
      e.componentProps = {
        selectType: e.componentProps.selectType != 'all' && e.componentProps.selectType != 'custom' ? 'all' : e.componentProps.selectType,
        ableIds: e.componentProps.ableIds,
        multiple: e.componentProps.searchMultiple || false,
        placeholder: '请选择' + e.label,
      };
    }
    if (e.component === 'AutoComplete') {
      e.componentProps = {
        total: e.componentProps.total,
        interfaceId: e.componentProps.interfaceId,
        relationField: e.componentProps.relationField,
        templateJson: e.componentProps.templateJson,
        placeholder: '请输入' + e.label,
      };
    }
  }
  return schemas;
};
