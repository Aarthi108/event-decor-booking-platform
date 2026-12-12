// Shrinks a photo in the browser before it is sent, so uploads are small and fast.
// The longest side becomes at most 1600 px, saved as a JPEG.

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(
        new Error(
          `Could not read ${file.name}. Try saving it as a JPG or PNG.`,
        ),
      );
    };
    img.src = url;
  });
}

// Returns { name, data } where data is the base64 text (no "data:" prefix).
export async function prepareImage(file) {
  const img = await loadImage(file);
  const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  return {
    name: file.name.replace(/\.[^.]+$/, "") + ".jpg",
    data: dataUrl.split(",")[1],
  };
}
