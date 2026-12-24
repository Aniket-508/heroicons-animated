import { createIcon } from '../create-icon';
import { states } from '../states/paper-airplane';

const PaperAirplaneIcon = createIcon({
  name: 'paper-airplane',
  animation: 'scale',
  node: [
  ['path', { d: 'M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5' }],
  ],
  states,
});

export default PaperAirplaneIcon;
