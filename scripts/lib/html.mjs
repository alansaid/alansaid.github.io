// Templates are written over several lines for readability, starting with html` instead of a plain backtick.
// This tag removes the line breaks and indentation between tags again, so the published HTML stays compact.
// Only whitespace that sits between two tags and contains a line break is removed; text and inserted values are untouched.
export const html = (strings, ...values) => strings.reduce((out, s, i) => out + s.replace(/>\n\s*</g, '><') + (i < values.length ? values[i] : ''), '');
