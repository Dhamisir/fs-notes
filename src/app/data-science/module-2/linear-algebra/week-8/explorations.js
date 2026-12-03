import { flow, grid, step, table } from "../answer-diagrams.js";
import { featureMap, hillKey, imageAtRank, inverseHillKey, linkMatrix, poolingWindows } from "./examples";

const poolValues = featureMap.flat();

export const explorations = {
  cryptography: {
    prompt: "Follow the same word through a Caesar shift and a Hill cipher.",
    options: [
      step("Shift letters", "HELP → KHOS",
        flow(["HELP", "(7, 4, 11, 15)"], ["Add 3", "(10, 7, 14, 18)"], ["Read letters", "KHOS"]),
        "The Caesar shift changes each letter independently."),
      step("Encrypt HE", "(33, 34) mod 26 → (7, 8) → HI",
        grid(table("Key K", hillKey), table("Plaintext HE", [[7], [4]]), table("Before reduction", [[33], [34]])),
        "The first row mixes the letters as 21 + 12. The second mixes them as 14 + 20."),
      step("Encrypt LP", "(78, 97) mod 26 → (0, 19) → AT",
        grid(table("Key K", hillKey), table("Plaintext LP", [[11], [15]]), table("Before reduction", [[78], [97]])),
        "The two encrypted pairs make HIAT."),
      step("Apply the inverse", "(241, 212) mod 26 → (7, 4) → HE",
        grid(table("Inverse key", inverseHillKey), table("Ciphertext HI", [[7], [8]]), table("Before reduction", [[241], [212]])),
        "The modular inverse undoes the forward mixing. The same operation recovers LP from AT."),
    ],
  },
  "svd-image-compression": {
    prompt: "Toggle the retained layers in the 8 × 8 example. Preview brightness is scaled so pixel value 8 displays as white.",
    options: [
      step("Original image", "Two blocks carry 1024 + 256 = 1280 energy",
        { pixels: imageAtRank("Original image with brightness 8 at the top left and brightness 4 at the bottom right", 2) },
        "Each block contributes one singular value. The rest of the pixels are zero."),
      step("Keep one layer", "80% energy retained · 44.7% relative error",
        { pixels: imageAtRank("Rank 1 keeps the top-left block and removes the bottom-right block", 1) },
        "The first singular value is 32. Dropping the second costs 16² = 256 energy."),
      step("Keep both layers", "100% energy retained · 0% relative error",
        { pixels: imageAtRank("Rank 2 restores both blocks exactly", 2) },
        "The two retained layers require 2 × 17 = 34 stored values for this example."),
      step("Compare large-image storage", "Rank 50 stores 100,050 of 1,000,000 values",
        flow(["First factor", "1000 × 50"], ["Singular values", "50"], ["Last factor", "1000 × 50"]),
        "The value count is 10.005% of the original pixel count."),
    ],
  },
  pooling: {
    prompt: "Choose a window to highlight its four input values. Compare the maximum with the mean.",
    options: [
      ...poolingWindows.map(({ label, indices }) => {
        const values = indices.map((index) => poolValues[index]);
        const sum = values.reduce((total, value) => total + value, 0);
        return step(
          label,
          `Max = ${Math.max(...values)} · Mean = ${sum}/4 = ${sum / 4}`,
          grid(table("4 × 4 feature map", featureMap, indices)),
          `The highlighted window contributes one output value. Its inputs are ${values.join(", ")}.`,
        );
      }),
      step("Global pooling", "Global max = 9 · Global mean = 58/16 = 3.625",
        grid(table("Use all 16 inputs", featureMap)),
        "The entire channel becomes one number. A feature map with 512 channels gives 512 global summaries."),
    ],
  },
  pagerank: {
    prompt: "Follow the links, take one step, then compare steady-state rankings with and without teleportation.",
    options: [
      step("Build the link matrix", "Column A sends half to B and half to C",
        grid(table("Destination rows × starting-page columns (A, B, C, D)", linkMatrix, [4, 8])),
        "Each starting page gives away a total of 1. The empty last row means nobody links into D."),
      step("Take one link-only step", "(0.25, 0.25, 0.25, 0.25) → (0.25, 0.125, 0.625, 0)",
        flow(["To A", "0.25 from C"], ["To B", "0.125 from A"], ["To C", "0.125 + 0.25 + 0.25"], ["To D", "0"])),
      step("Find the undamped steady state", "A and C tie for first",
        grid(table("Probability by page", [["A", 0.4], ["B", 0.2], ["C", 0.4], ["D", 0]], [1, 5])),
        "Applying M to this vector leaves it unchanged. D has no incoming links and receives no probability."),
      step("Turn on damping", "C > A > B > D",
        grid(table("Damped probability by page", [["A", 0.37253], ["B", 0.19582], ["C", 0.39415], ["D", 0.0375]], [5, 7])),
        "At d = 0.85, the surfer teleports 15% of the time. Each page receives 0.15/4 = 0.0375 directly from that part of the update."),
    ],
  },
};
