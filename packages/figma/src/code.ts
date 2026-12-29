interface PickedIcon {
  body: string;
  color: string;
  name: string;
  size: number;
  stroke: number;
}

const clamp = (value: number, min: number, max: number, fallback: number) =>
  Number.isFinite(value) && value > 0
    ? Math.min(Math.max(value, min), max)
    : fallback;

figma.showUI(__html__, { height: 480, themeColors: true, width: 360 });

// Figma has no addEventListener here.
// oxlint-disable-next-line unicorn/prefer-add-event-listener
figma.ui.onmessage = ({ body, color, name, size, stroke }: PickedIcon) => {
  const node = figma.createNodeFromSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${clamp(stroke, 0.25, 4, 1.5)}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  );
  node.name = `heroicons/${name}`;
  // Scales the lines with the drawing, as an SVG does.
  node.rescale(clamp(size, 1, 1024, 24) / 24);

  const { center } = figma.viewport;
  node.x = Math.round(center.x - node.width / 2);
  node.y = Math.round(center.y - node.height / 2);
  figma.currentPage.selection = [node];
  figma.notify(`Added ${name}`);
};
