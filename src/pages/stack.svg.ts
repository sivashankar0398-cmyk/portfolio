import { experimental_AstroContainer as AstroContainer } from "astro/container";
import StackArt from "../components/StackArt.astro";

// Render the drawing separately so its geometry never enters the page layout tree.
export async function GET() {
  const renderer = await AstroContainer.create();
  return new Response(await renderer.renderToString(StackArt), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
