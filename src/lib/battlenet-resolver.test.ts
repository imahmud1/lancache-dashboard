import { describe, it, expect } from "vitest";
import { extractBattleNetProduct, resolveBattleNetGame } from "./battlenet-resolver";

describe("resolveBattleNetGame", () => {
  it("names games from the CDN folder in a regional-host request", () => {
    const name = (folder: string) =>
      resolveBattleNetGame(extractBattleNetProduct(`/tpr/${folder}/data/xx`, "us.cdn.blizzard.com")!);
    expect(name("hs")).toBe("Hearthstone");
    expect(name("ovw")).toBe("Overwatch");
    expect(name("Hero-Live-a")).toBe("Heroes of the Storm");
    expect(name("diablo3")).toBe("Diablo 3");
    expect(name("sc1live")).toBe("Starcraft Remastered");
  });
});
