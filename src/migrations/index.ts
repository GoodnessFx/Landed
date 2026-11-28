import * as migration_20261127_190552_initial_schema from './20261127_190552_initial_schema';
import * as migration_20261128_033832_add_hong_kong_ireland from './20261128_033832_add_hong_kong_ireland';

export const migrations = [
  {
    up: migration_20261127_190552_initial_schema.up,
    down: migration_20261127_190552_initial_schema.down,
    name: '20261127_190552_initial_schema',
  },
  {
    up: migration_20261128_033832_add_hong_kong_ireland.up,
    down: migration_20261128_033832_add_hong_kong_ireland.down,
    name: '20261128_033832_add_hong_kong_ireland'
  },
];
