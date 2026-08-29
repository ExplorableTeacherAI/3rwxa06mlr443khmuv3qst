import { type ReactElement } from "react";

// Initialize variables and their colors from this file's variable definitions
import { useVariableStore, initializeVariableColors } from "@/stores";
import { getDefaultValues, variableDefinitions } from "./variables";

import { introductionSectionBlocks } from "./sections/IntroductionSection";
import { distanceSectionBlocks } from "./sections/DistanceSection";
import { midpointSectionBlocks } from "./sections/MidpointSection";
import { straightLinesSectionBlocks } from "./sections/StraightLinesSection";
import { circlesSectionBlocks } from "./sections/CirclesSection";
import { conclusionSectionBlocks } from "./sections/ConclusionSection";

useVariableStore.getState().initialize(getDefaultValues());
initializeVariableColors(variableDefinitions);

export const blocks: ReactElement[] = [
    ...introductionSectionBlocks,
    ...distanceSectionBlocks,
    ...midpointSectionBlocks,
    ...straightLinesSectionBlocks,
    ...circlesSectionBlocks,
    ...conclusionSectionBlocks,
];
