import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups, { OPEN_AD_ORDER } from './globalGroups';
import { RawApp, RawAppGroup } from '@gkd-kit/api';

const apps = await batchImportApps(`${import.meta.dirname}/apps`);
const rawApps: RawApp[] = [];
apps.forEach((appConfig) => {
  appConfig.groups?.forEach((g: RawAppGroup) => {
    if (g.name.startsWith('开屏广告')) {
      g.order = OPEN_AD_ORDER;
    }
  });
  rawApps.push(appConfig);
});

export default defineGkdSubscription({
  id: 8410705,
  name: '言笑晏晏',
  version: 1,
  author: 'yxyy',
  updateUrl:
    'https://raw.githubusercontent.com/guo31187839600/GKD_yxyy_subscription/main/dist/GKD_yxyy_subscription.json5',
  checkUpdateUrl: './GKD_yxyy_subscription.version.json5',
  supportUri: 'https://github.com/guo31187839600/GKD_yxyy_subscription/issues',
  categories,
  globalGroups,
  apps: rawApps,
});
