import * as migration_20260407_130512 from './20260407_130512';

export const migrations = [
  {
    up: migration_20260407_130512.up,
    down: migration_20260407_130512.down,
    name: '20260407_130512'
  },
];
