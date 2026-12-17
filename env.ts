import type { EnvOptions } from 'tnp/src';

const env = {
  website: {
    domain: 'docs.example.domain.com',
    title: 'Docs',
    useDomain: true,
  },
  loading: {
    preAngularBootstrap: {
      background: '#fdebed',
      loader: { name: 'lds-default' },
    },
  },
  build: {}
} satisfies Partial<EnvOptions>;
export default env;
