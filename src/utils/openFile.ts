/**
 * Opens a blob URL in a new browser tab for viewing.
 * Re-creates the blob URL to ensure the browser renders it inline.
 */
export const openFileInBrowser = (url: string, _name: string) => {
  // Fetch the blob from the object URL and re-open with correct MIME type
  fetch(url)
    .then((res) => res.blob())
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
    });
};
