<template>
  <component :is="currentView" :config="config" :modelId="modelId" :isPreview="isPreview" v-if="showPage" />
</template>

<script lang="ts" setup>
import { reactive, onMounted, toRefs, markRaw } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getConfigData } from '/@/api/onlineDev/visualDev';
import { useMessage } from '/@/hooks/web/useMessage';
import { useTabs } from '/@/hooks/web/useTabs';
import { useBaseStore } from '/@/store/modules/base';


import List from '/@/views/water/payment/index2.vue';
import List2 from '/@/views/common/dynamicModel/list/index.vue';

interface State {
  currentView: any;
  showPage: boolean;
  isPreview: boolean;
  modelId: string;
  config: any;
}

defineOptions({ name: 'dynamicModel' });
const { createMessage } = useMessage();
const baseStore = useBaseStore();
const { close } = useTabs();
const state = reactive<State>({
  currentView: '',
  showPage: false,
  isPreview: false,
  modelId: '',
  config: {},
});
const { currentView, showPage, isPreview, modelId, config } = toRefs(state);
const router = useRouter();

async function init() {
  const route = useRoute();
  await baseStore.getDictionaryAll();
  state.isPreview = (route.query.isPreview as unknown as boolean) || false;
  state.modelId = '534729453964623813'; //柜台收费 v1
  console.log("modelId:"+state.modelId);
  const type =  '';
  if (!state.modelId) return;
  getConfig(type);
}
function getConfig(type) {
  console.log('getConfig');
  console.log(state.modelId);
  console.log(type);

  getConfigData(state.modelId, { type }).then(res => {
    console.log('columnData', JSON.parse(res.data.columnData))
    console.log('formData', JSON.parse(res.data.formData))

    if (res.code !== 200 || !res.data) {
      close();
      router.replace('/404');
      createMessage.error(res.msg || '请求出错，请重试');
      return;
    }
    

    state.config = res.data;


    state.currentView = markRaw(List);
    state.showPage = true;
  });
}

onMounted(() => {
  init();
});
</script>
