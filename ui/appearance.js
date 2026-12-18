window.updateTracks = function () {
  for (const input of document.querySelectorAll('input[type=range]')) {
    const percent = 100 * (input.value - input.min) / (input.max - input.min);
    input.style.setProperty('--fill', percent + '%');
  }
};
document.querySelector('.banks').classList.add('nds-seg');
for (const id of ['help', 'closeGuide', 'toggleWindowMode', 'play', 'demo', 'read', 'apply', 'save']) {
  const variants = {apply: 'blue', save: 'red'};
  document.getElementById(id).classList.add('nds-btn', 'nds-btn--sm', 'nds-btn--' + (variants[id] || 'secondary'));
}
for (const id of ['brightness', 'speed']) document.getElementById(id).classList.add('nds-slider');
window.updateTracks();

const windowModeButton = document.getElementById('toggleWindowMode');
const windowModeHost = window.chrome?.webview;
if (windowModeHost) {
  const toggleWindowMode = () => windowModeHost.postMessage('window:toggle');
  windowModeButton.disabled = false;
  windowModeButton.addEventListener('click', toggleWindowMode);
  window.addEventListener('keydown', event => {
    if (event.key !== 'F13') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!event.repeat) toggleWindowMode();
  }, { capture: true });
}
