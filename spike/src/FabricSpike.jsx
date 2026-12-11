import { useEffect, useRef } from 'react';
import { Canvas, Textbox, FabricImage } from 'fabric';
import { WIDTH, HEIGHT, SCALE, readFile, download } from './shared.js';

export default function FabricSpike() {
  const element = useRef(null); // the <canvas> tag
  const canvas = useRef(null); // the Fabric object that draws on it
  const saved = useRef(null);

  useEffect(() => {
    const c = new Canvas(element.current, { backgroundColor: '#ffffff' });
    c.setDimensions({ width: WIDTH * SCALE, height: HEIGHT * SCALE });
    c.setZoom(SCALE);
    canvas.current = c;
    return () => c.dispose(); // clean up when we switch tabs
  }, []);

  const base = { left: 100, top: 100, originX: 'left', originY: 'top' };

  // TEXT: double-click to type. Fabric does this by itself.
  const addText = () =>
    canvas.current.add(new Textbox('Double-click me', { ...base, width: 700, fontSize: 80 }));

  // IMAGE: move, resize and rotate handles come free.
  async function addImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const image = await FabricImage.fromURL(await readFile(file));
    image.set({ ...base, top: 300 });
    image.scaleToWidth(WIDTH / 2);
    canvas.current.add(image);
    e.target.value = '';
  }

  // EXPORT: multiplier brings the small screen view back to full size.
  const exportPng = () =>
    download(canvas.current.toDataURL({ format: 'png', multiplier: 1 / SCALE }));

  // SAVE / LOAD: one line each.
  const save = () => (saved.current = JSON.stringify(canvas.current.toJSON()));
  async function load() {
    if (!saved.current) return;
    await canvas.current.loadFromJSON(saved.current);
    canvas.current.requestRenderAll();
  }

  return (
    <div>
      <button onClick={addText}>Add text</button>
      <input type="file" accept="image/png,image/jpeg" onChange={addImage} />
      <button onClick={exportPng}>Export PNG</button>
      <button onClick={save}>Save</button>
      <button onClick={() => canvas.current.clear()}>Clear</button>
      <button onClick={load}>Load</button>
      <br />
      <div className="stage">
        <canvas ref={element} />
      </div>
    </div>
  );
}
