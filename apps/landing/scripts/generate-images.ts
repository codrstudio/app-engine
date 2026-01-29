import { writeFileSync, mkdirSync } from "fs"
import { join } from "path"
import { generateImage } from "../src/lib/openrouter"

const OUTPUT_DIR = join(__dirname, "../public/images/backgrounds")

const prompts = [
  {
    name: "hero-bg.png",
    prompt:
      "Abstract geometric background with soft purple (#836BAE) and gold (#F2CE45) gradients, subtle mesh pattern, modern minimalist, 1920x1080, high quality",
  },
  {
    name: "cta-bg.png",
    prompt:
      "Abstract flowing shapes background with deep purple (#836BAE) and warm gold (#F2CE45) accents, dark theme, elegant and modern, 1920x600, high quality",
  },
]

async function main() {
  mkdirSync(OUTPUT_DIR, { recursive: true })

  for (const { name, prompt } of prompts) {
    console.log(`Generating ${name}...`)
    const buffer = await generateImage(prompt)
    if (buffer) {
      writeFileSync(join(OUTPUT_DIR, name), buffer)
      console.log(`  Saved ${name}`)
    } else {
      console.log(`  Skipped ${name} (no API key or generation failed)`)
    }
  }

  console.log("Done!")
}

main().catch(console.error)
