import NodeCache from 'node-cache';
import config from './env';

const cache = new NodeCache({
  stdTTL: config.cacheTtl,
  maxKeys: 500,
  useClones: false,
});

export default cache;
