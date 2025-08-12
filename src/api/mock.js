/**
 * Created by offline.bible.ai.church.catholic.kjv.niv.audio.verse
 */

'use strict';

const Mock = {
  'some/request': () => ({
    items: [
      {
        uid: '1',
        type: 'type',
      },
    ],
  }),
  'user/device/stats': () => ({
    items: [
      {
        uid: '1',
        type: 'type',
      },
    ],
  }),
};

export default Mock;
