import { defHttp } from '/@/utils/http/axios';

enum Api {
  Prefix = '/api/ZX_Water/Customer',
}

// 获取列表
export function getList(data) {
  return defHttp.post({ url: Api.Prefix + `/List`, data });
}
// 获取
export function getInfo(id) {
  return defHttp.get({ url: Api.Prefix + `/` + id });
}

// 获取报表类型
export function getType() {
  return defHttp.post({ url: "/api/system/DataInterface/534319777259192261/Actions/Preview?tenantId=default" });  
}

// 获取报表数据
export function getListApi(id, data) {
  // return defHttp.post({ url: `/api/system/DataInterface/522200743952777157/Actions/Preview?tenantId=default`, data });  
  return defHttp.post({ url: `/api/system/DataInterface/${id}/Actions/Preview?tenantId=default`, data });  
}
