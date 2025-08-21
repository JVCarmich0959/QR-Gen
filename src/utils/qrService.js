export const generateQRCode = async (text) => {
  const baseUrl = 'https://api.qrserver.com/v1/create-qr-code/';
  const params = new URLSearchParams({
    size: '300x300',
    data: text,
    bgcolor: '0a0a0a',
    color: 'ffffff',
    format: 'png',
    margin: '20'
  });

  return `${baseUrl}?${params.toString()}`;
};