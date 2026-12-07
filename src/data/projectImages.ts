const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

/** Covers that show a real screenshot (see scripts/screens). The query marks them for CSS. */
const SCREEN_COVERS = new Set([
  "ahmed-darhous-portfolio",
  "ai-mentor",
  "claude-code-prompt-generator",
  "darhous-ai-cloud-academy",
  "darhous-assessment",
  "digital-transformation-exams-platform",
  "elfady-car-trading",
  "english-language-assessment-platform",
  "nano-banana-prompt-lab",
  "nexalearn-ai-academy",
  "nexalearn-automation-academy",
  "nexalearn-career-hub",
  "nexalearn-iot-lab",
  "prompt-studio",
  "shahy-store",
]);

export function getProjectImage(slug: string): string {
  return assetPath(`projects/${slug}.webp`) + (SCREEN_COVERS.has(slug) ? "?v=screen" : "");
}
