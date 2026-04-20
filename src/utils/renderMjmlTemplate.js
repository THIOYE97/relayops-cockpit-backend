import fs from "fs/promises";
import path from "path";
import mjml2html from "mjml";

function interpolate(template, variables = {}) {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
    const value = variables[key];
    return value === undefined || value === null ? "" : String(value);
  });
}

export async function renderMjmlTemplate(relativePath, variables = {}) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const raw = await fs.readFile(fullPath, "utf-8");
  const compiledSource = interpolate(raw, variables);

  const { html, errors } = mjml2html(compiledSource, {
    validationLevel: "soft",
  });

  if (errors?.length) {
    console.warn("MJML warnings:", errors);
  }

  return html;
}
