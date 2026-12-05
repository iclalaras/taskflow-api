export function handleError(error, req, res, next) {
  if (res.headersSent) return next(error);
  const { status, type } = error;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    const message = type === 'entity.parse.failed'
      ? 'İstek gövdesi geçerli JSON olmalı.'
      : 'İstek işlenemedi.';
    return res.status(status).json({ error: message });
  }
  console.error(error);
  const serverStatus = Number.isInteger(status) && status >= 500 && status <= 599 ? status : 500;
  res.status(serverStatus).json({ error: 'Sunucu isteği tamamlayamadı.' });
}
