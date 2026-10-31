// Small 2D gradient-noise implementations for the accompanying article.
// Algorithms: Ken Perlin, https://cs.nyu.edu/~perlin/noise/ and
// https://www.csee.umbc.edu/~olano/s2002c36/ch02.pdf.
const gradients = Array.from({ length: 8 }, (_, i) => [
    Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4),
]);
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const lerp = (a, b, t) => a + (b - a) * t;
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);

function hash(x, y, seed) {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) >>> 0;
}

function dot(ix, iy, x, y, seed) {
    const g = gradients[hash(ix, iy, seed) & 7];
    return g[0] * x + g[1] * y;
}

export function white(x, y, seed) {
    return hash(Math.floor(x), Math.floor(y), seed) / 4294967295 * 2 - 1;
}

export function perlin(x, y, seed) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const dx = x - ix, dy = y - iy;
    const bottom = lerp(dot(ix, iy, dx, dy, seed), dot(ix + 1, iy, dx - 1, dy, seed), fade(dx));
    const top = lerp(dot(ix, iy + 1, dx, dy - 1, seed), dot(ix + 1, iy + 1, dx - 1, dy - 1, seed), fade(dx));
    // Unit gradients in 2D have a theoretical maximum magnitude of sqrt(1/2).
    return Math.SQRT2 * lerp(bottom, top, fade(dy));
}

const F2 = (Math.sqrt(3) - 1) / 2;
const G2 = (3 - Math.sqrt(3)) / 6;

export function simplex(x, y, seed) {
    const skew = (x + y) * F2;
    const i = Math.floor(x + skew), j = Math.floor(y + skew);
    const unskew = (i + j) * G2;
    const x0 = x - (i - unskew), y0 = y - (j - unskew);
    const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
    function corner(ix, iy, dx, dy) {
        const radius = 0.5 - dx * dx - dy * dy;
        return radius <= 0 ? 0 : radius ** 4 * dot(ix, iy, dx, dy, seed);
    }
    // Unit-length gradients use a different scale from the common unnormalized set.
    return 99.2 * (
        corner(i, j, x0, y0) +
        corner(i + i1, j + j1, x0 - i1 + G2, y0 - j1 + G2) +
        corner(i + 1, j + 1, x0 - 1 + 2 * G2, y0 - 1 + 2 * G2)
    );
}

export function elevation(noise, x, y, seed, layers) {
    let sum = 0, weight = 1, total = 0;
    for (let layer = 0; layer < layers; layer++) {
        sum += noise(x, y, seed + layer * 1013) * weight;
        total += weight;
        x *= 2;
        y *= 2;
        weight *= 0.5;
    }
    return clamp(0.5 + 0.5 * sum / total);
}

function color(height, sea) {
    if (height < sea) {
        const depth = height / sea;
        return [lerp(18, 55, depth), lerp(46, 126, depth), lerp(78, 160, depth)];
    }
    const land = (height - sea) / Math.max(0.001, 1 - sea);
    if (land < 0.06) return [211, 194, 141];
    if (land < 0.45) return [74, 116, 65];
    if (land < 0.72) return [119, 111, 96];
    return [239, 240, 230];
}

const algorithms = { white, perlin, simplex };
for (const toy of document.querySelectorAll('.noise-toy')) {
    const canvas = toy.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const fields = toy.querySelector('fieldset');
    const input = (name) => fields.querySelector(`[name="${name}"]`);
    let frame = 0;

    function render() {
        frame = 0;
        const seed = Math.trunc(clamp(Number(input('seed').value) || 0, 0, 999999));
        const size = Number(input('size').value);
        const layers = Number(input('layers').value);
        const terrain = input('terrain').checked;
        const sea = Number(input('sea').value) / 100;
        input('sea').disabled = !terrain;
        for (const name of ['size', 'layers', 'sea']) {
            toy.querySelector(`[data-value="${name}"]`).value = input(name).value + (name === 'sea' ? '%' : '');
        }
        const image = ctx.createImageData(canvas.width, canvas.height);
        let min = 1, max = 0;
        for (let y = 0; y < canvas.height; y++) {
            for (let x = 0; x < canvas.width; x++) {
                // Offset avoids sampling only lattice vertices at particular sizes.
                const h = elevation(algorithms[toy.dataset.noise], (x + 0.5) / size + 0.37, (y + 0.5) / size + 0.61, seed, layers);
                min = Math.min(min, h);
                max = Math.max(max, h);
                const rgb = terrain ? color(h, sea) : [h * 255, h * 255, h * 255];
                const offset = (y * canvas.width + x) * 4;
                image.data[offset] = rgb[0];
                image.data[offset + 1] = rgb[1];
                image.data[offset + 2] = rgb[2];
                image.data[offset + 3] = 255;
            }
        }
        ctx.putImageData(image, 0, 0);
        const description = `Seed ${seed}. ${layers} ${layers === 1 ? 'layer' : 'layers'}. Heights ${Math.round(min * 100)}–${Math.round(max * 100)}%. ${terrain ? `Terrain colors; sea level ${Math.round(sea * 100)}%.` : 'Black is low; white is high.'}`;
        canvas.setAttribute('aria-label', `${fields.querySelector('legend').textContent.replace(' controls', '')} heightmap. ${description}`);
    }

    fields.disabled = false;
    fields.addEventListener('input', () => {
        if (!frame) frame = requestAnimationFrame(render);
    });
    input('seed').addEventListener('change', () => {
        input('seed').value = Math.trunc(clamp(Number(input('seed').value) || 0, 0, 999999));
    });
    toy.querySelector('[data-new-seed]').addEventListener('click', () => {
        input('seed').value = (Number(input('seed').value) + 1) % 1000000;
        render();
    });
    render();
}
