// Shared slider scales. SVG geometry follows the input's real values; CSS
// handles presentation and keeps the scale inset by half the thumb width.
const svgNS = 'http://www.w3.org/2000/svg';

for (const input of document.querySelectorAll('.toy-panel input[type="range"]')) {
    if (input.closest('.toy-range')) continue;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const step = Number(input.step || 1);
    if (!Number.isFinite(step) || step <= 0 || max <= min) continue;
    const intervals = Math.floor((max - min) / step + 1e-9);
    // Leave continuous or exceptionally dense ranges unmarked.
    if (!Number.isFinite(intervals) || intervals > 1000) continue;

    const scale = document.createElementNS(svgNS, 'svg');
    scale.classList.add('toy-range-ticks');
    scale.setAttribute('viewBox', '0 0 100 6');
    scale.setAttribute('preserveAspectRatio', 'none');
    scale.setAttribute('aria-hidden', 'true');
    scale.setAttribute('focusable', 'false');

    for (let index = 0; index <= intervals; index++) {
        const tick = document.createElementNS(svgNS, 'line');
        const position = index * step / (max - min) * 100;
        tick.setAttribute('x1', position);
        tick.setAttribute('x2', position);
        tick.setAttribute('y1', '0');
        tick.setAttribute('y2', '6');
        tick.setAttribute('vector-effect', 'non-scaling-stroke');
        scale.append(tick);
    }

    const wrapper = document.createElement('span');
    wrapper.className = 'toy-range';
    input.before(wrapper);
    wrapper.append(scale, input);
}
