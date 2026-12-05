export const requiredFields = ['project', 'title', 'description', 'assignee'];
const editableFields = [...requiredFields, 'status', 'priority'];
const options = {
  status: ['pending', 'in_progress', 'completed'],
  priority: ['low', 'medium', 'high'],
};

export function validateFields(body, required = []) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length) {
    return 'En az bir görev alanı içeren bir JSON nesnesi gönderin.';
  }
  for (const field of required) {
    if (!Object.hasOwn(body, field)) return `${field} alanı zorunludur.`;
  }
  for (const [field, value] of Object.entries(body)) {
    if (!editableFields.includes(field)) return `${field} alanı yazılamaz.`;
    if (typeof value !== 'string' || !value.trim()) return `${field} dolu bir metin olmalıdır.`;
    if (options[field] && !options[field].includes(value)) {
      return `${field} için geçerli değerler: ${options[field].join(', ')}.`;
    }
  }
  return null;
}
