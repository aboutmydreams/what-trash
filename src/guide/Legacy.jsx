import React from 'react';
import { Provider } from 'react-redux';
import store from '../home/store';
import Home from '../home';

export default function Legacy() {
  const url = new URL(location.href);
  url.searchParams.delete('area');
  return (
    <Provider store={store}>
      <Home legacyNotice={(
        <div style={{ background: '#ffefbf', color: '#382b0a', padding: '8px 12px' }}>
          中国大陆旧词库，混合历史来源，仅供参考。<a href={url.href}>返回地区指南</a>
        </div>
      )} />
    </Provider>
  );
}
