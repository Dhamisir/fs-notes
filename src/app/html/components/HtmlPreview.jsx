function buildPreviewDocument(code) {
  const previewStyles = `
    <style>
      :root { color-scheme: light; font-family: Arial, sans-serif; }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 20px; color: #25313c; background: #fff; line-height: 1.5; }
      h1, h2, h3 { margin: 0 0 12px; color: #1f2937; }
      p { margin: 8px 0; }
      a { color: #2563eb; pointer-events: none; }
      img, video, iframe { max-width: 100%; }
      img { min-height: 70px; border-radius: 8px; background: #eef2f7; }
      ul, ol { padding-left: 24px; }
      table { width: 100%; border-collapse: collapse; }
      caption { margin-bottom: 8px; font-weight: 700; text-align: left; }
      th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
      th { background: #f1f5f9; }
      form { display: grid; gap: 10px; max-width: 440px; }
      input, textarea, select, button { width: 100%; border: 1px solid #94a3b8; border-radius: 6px; padding: 9px 10px; font: inherit; }
      input[type='radio'], input[type='checkbox'] { width: auto; }
      button { width: fit-content; border-color: #2563eb; color: #fff; background: #2563eb; cursor: pointer; }
      fieldset { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; }
      fieldset label { display: block; margin-top: 8px; }
      details { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; }
      summary { cursor: pointer; font-weight: 700; }
      progress { display: block; width: 100%; max-width: 360px; margin-top: 8px; }
    </style>`;
  const safety = `<base target="_self" />${previewStyles}`;

  if (/<!doctype|<html[\s>]/i.test(code)) {
    if (/<head[\s>]/i.test(code)) {
      return code.replace(/<head([^>]*)>/i, `<head$1>${safety}`);
    }
    return code.replace(/<html([^>]*)>/i, `<html$1><head>${safety}</head>`);
  }

  return `<!doctype html><html lang="en"><head>${safety}</head><body>${code}</body></html>`;
}

export function HtmlPreview({ code, title }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-600">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span className="ml-2">Browser preview</span>
      </div>
      <iframe
        className="block h-72 w-full bg-white"
        srcDoc={buildPreviewDocument(code)}
        sandbox=""
        title={`${title} rendered preview`}
      />
    </div>
  );
}
