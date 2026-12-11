import { useEffect, useId, useRef } from "react";

const SVG_NS = "http://www.w3.org/2000/svg";
const REFRACTION_SCALE = 36;

function createDisplacementMap(width: number, height: number, radius: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width / 3));
  canvas.height = Math.max(1, Math.ceil(height / 3));
  const context = canvas.getContext("2d");
  if (!context) return;

  const map = context.createImageData(canvas.width, canvas.height);
  const halfWidth = width / 2;
  const halfHeight = height / 2;
  const bevel = Math.min(28, halfWidth, halfHeight);
  const corner = Math.min(radius, halfWidth, halfHeight);

  for (let row = 0; row < canvas.height; row++) {
    const y = ((row + 0.5) / canvas.height) * height - halfHeight;
    for (let column = 0; column < canvas.width; column++) {
      const x = ((column + 0.5) / canvas.width) * width - halfWidth;
      const edgeX = Math.abs(x) - halfWidth + corner;
      const edgeY = Math.abs(y) - halfHeight + corner;
      const roundX = Math.max(0, edgeX);
      const roundY = Math.max(0, edgeY);
      const length = Math.hypot(roundX, roundY);
      const distance = corner - length - Math.min(0, Math.max(edgeX, edgeY));
      const strength = Math.max(0, 1 - Math.abs(distance) / bevel) ** 1.5;
      const normalX = length ? roundX / length : Number(edgeX > edgeY);
      const normalY = length ? roundY / length : Number(edgeY >= edgeX);
      const index = (row * canvas.width + column) * 4;
      map.data[index] = 128 - 118 * Math.sign(x) * normalX * strength;
      map.data[index + 1] = 128 - 118 * Math.sign(y) * normalY * strength;
      map.data[index + 3] = 255;
    }
  }

  context.putImageData(map, 0, 0);
  return canvas.toDataURL();
}

export function HeroGlassRefraction() {
  const definitions = useRef<SVGDefsElement>(null);
  const id = useId();

  useEffect(() => {
    const defs = definitions.current;
    const hero = defs?.ownerSVGElement?.parentElement;
    if (!defs || !hero || !CSS.supports("backdrop-filter", 'url("#glass")')) return;

    const cards = hero.querySelectorAll<HTMLElement>(".hero-glass");
    const filters = new Map<Element, SVGFilterElement>();
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        const filter = filters.get(card);
        const { offsetWidth: width, offsetHeight: height } = card;
        if (!filter || !width || !height) continue;

        const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius);
        const map = createDisplacementMap(width, height, radius);
        if (!map) continue;

        const image = filter.firstElementChild;
        image?.setAttribute("href", map);
        for (const element of [filter, image]) {
          element?.setAttribute("width", String(width));
          element?.setAttribute("height", String(height));
        }
        card.style.setProperty("--hero-refraction", `url("#${filter.id}")`);
      }
    });

    cards.forEach((card, index) => {
      const filter = document.createElementNS(SVG_NS, "filter");
      filter.id = `${id}-hero-glass-${index}`;
      filter.setAttribute("filterUnits", "userSpaceOnUse");
      filter.setAttribute("x", "0");
      filter.setAttribute("y", "0");
      filter.setAttribute("color-interpolation-filters", "sRGB");

      const image = document.createElementNS(SVG_NS, "feImage");
      image.setAttribute("preserveAspectRatio", "none");
      image.setAttribute("result", "bevel");

      const displacement = document.createElementNS(SVG_NS, "feDisplacementMap");
      displacement.setAttribute("in", "SourceGraphic");
      displacement.setAttribute("in2", "bevel");
      displacement.setAttribute("scale", String(REFRACTION_SCALE));
      displacement.setAttribute("xChannelSelector", "R");
      displacement.setAttribute("yChannelSelector", "G");

      filter.append(image, displacement);
      defs.append(filter);
      filters.set(card, filter);
      observer.observe(card);
    });

    return () => {
      observer.disconnect();
      cards.forEach((card) => card.style.removeProperty("--hero-refraction"));
      defs.replaceChildren();
    };
  }, [id]);

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs ref={definitions} />
    </svg>
  );
}
