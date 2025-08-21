export const formatInput = (value, type) => {
  switch (type) {
    case 'email':
      return value.includes('@') ? `mailto:${value}` : value;
    case 'sms':
      return value.match(/^\+?\d/) ? `sms:${value}` : value;
    case 'wifi':
      if (value.includes(':')) {
        const [ssid, password, security = 'WPA'] = value.split(':');
        return `WIFI:T:${security};S:${ssid};P:${password};;`;
      }
      return value;
    case 'url':
      return value.match(/^https?:\/\//) ? value : (value ? `https://${value}` : '');
    default:
      return value;
  }
};

export const downloadFile = (url, filename) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};