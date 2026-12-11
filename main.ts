import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = `Baccarat Rouge 540, inspired-by home blend (original, from public notes)
Makes 30 ml eau de parfum. Need: perfumer's alcohol 95%, ambroxan (ambergris note), woody amber (amberwood note), saffron tincture, jasmine absolute, fir balsam, cedarwood oil, oakmoss absolute, ethyl maltol 10% (sugar-cotton sweetness), amber bottle, pipettes. Aroma chemicals: perfumery supplier; oils: reputable aromatherapy shop.
Concentrate (3 ml): ambroxan 0.9 ml, woody amber 0.7, ethyl maltol 0.4, jasmine 0.3, saffron 0.25, cedarwood 0.2, fir balsam 0.15, oakmoss 0.1.
Method: bases first (ambroxan, woody amber, oakmoss, cedar), then fir + ethyl maltol, jasmine + saffron last so the bright top survives. Rest 24h. Dilute 3 ml concentrate into 27 ml alcohol (10%). Macerate sealed and dark 3-4 weeks; shake daily in week one.
Wear: 2 sprays on pulse points — the saffron-jasmine lift fades within an hour, leaving the warm amber-sugar trail that lasts all day. Store away from light; patch-test first.`;

if (text.length < 1 || text.length > 1000) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-1000)`);
}
if (!text.trim()) {
  throw new Error("Entry must not be only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
