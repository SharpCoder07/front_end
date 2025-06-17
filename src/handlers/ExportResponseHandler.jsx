// utils/downloadBlobFile.ts

export const downloadBlobFile = (
  blobData,
  filename,
  mimeType = 'application/octet-stream'
) => {
  const blob = new Blob([blobData], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();

  link.remove();
  URL.revokeObjectURL(url);
};
