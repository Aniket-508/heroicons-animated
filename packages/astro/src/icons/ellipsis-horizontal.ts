import { createIcon } from '../create-icon';

const EllipsisHorizontalIcon = createIcon({
  name: 'ellipsis-horizontal',
  animation: 'scale',
  node: [
  ['path', { custom: 'dot.index', d: 'dot.d' }],
  ],
});

export default EllipsisHorizontalIcon;
