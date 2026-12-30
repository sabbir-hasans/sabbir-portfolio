// Makes a large picture smaller before upload, so photos straight from a phone fit under the limit.
// Redrawing also drops hidden details such as the place where a photo was taken.
export async function shrinkImage(file, maxSide, always = false) {
  if (!file?.size || !file.type.startsWith('image/')) return file;
  if (!always && file.size < 1024 * 1024) return file;
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('This picture could not be opened. Use a JPG, PNG or WebP file.');
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => { canvas.toBlob(resolve, 'image/jpeg', 0.88); });
  if (!blob) throw new Error('This picture could not be prepared. Try a smaller one.');
  return new File([blob], 'image.jpg', { type: 'image/jpeg' });
}
