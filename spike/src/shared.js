// Things both tests use, so the comparison is fair.
export const WIDTH = 1080; // Instagram post size
export const HEIGHT = 1350;
export const SCALE = 0.4; // show it smaller on screen

export function readFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result); // image as a text "data URL"
    reader.readAsDataURL(file);
  });
}

export function download(url) {
  const link = document.createElement('a');
  link.href = url;
  link.download = 'design.png';
  link.click();
}
