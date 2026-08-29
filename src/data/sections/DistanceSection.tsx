import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { DistanceStepExplorer } from "./visuals/DistanceStepExplorer";
import { NumericPracticeQuestion } from "./practice/NumericPracticeQuestion";

export const distanceSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-distance-midpoint-part-heading" maxWidth="xl">
        <Block id="distance-midpoint-part-heading" padding="md">
            <EditableH2 id="h2-distance-midpoint-part-heading" blockId="distance-midpoint-part-heading">
                Part 1 · Distance and Midpoint
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-title" maxWidth="xl">
        <Block id="distance-title" padding="sm">
            <EditableH3 id="h3-distance-title" blockId="distance-title">
                How Far Apart?
            </EditableH3>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-question" maxWidth="xl">
        <Block id="distance-question" padding="sm">
            <EditableParagraph id="para-distance-question" blockId="distance-question">
                Two players stand on a game map at (1, 2) and (5, 5). Counting along
                the grid lines gives you the walking distance, not the straight-line
                distance between them. Drag the players below, then press through the
                working one line at a time.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-visual" maxWidth="xl">
        <Block id="distance-visual" padding="sm" hasVisualization>
            <DistanceStepExplorer />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-formula" maxWidth="xl">
        <Block id="distance-formula" padding="lg">
            <FormulaBlock latex="d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-explanation" maxWidth="xl">
        <Block id="distance-explanation" padding="sm">
            <EditableParagraph id="para-distance-explanation" blockId="distance-explanation">
                The gap across and the gap up are the two short sides of a right-angled
                triangle, and the distance you want is the longest side. Square each
                gap, add them, then take the square root. Look again at the fourth line
                of the working: that total is not the distance until the root is taken.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-practice-basic" maxWidth="xl">
        <Block id="distance-practice-basic" padding="sm">
            <NumericPracticeQuestion
                label="Practice 1"
                prompt="A player at (1, 1) spots a chest at (4, 5). How far apart are they in a straight line?"
                answer={5}
                correctMessage="Correct. The gaps are 3 across and 4 up, so 9 + 16 = 25, and the square root of 25 is 5."
                hints={[
                    "Start with the two gaps: from x = 1 to x = 4, and from y = 1 to y = 5.",
                    "Square both gaps and add them — then there is one final step left.",
                    "3² + 4² = 25, so the distance is √25 = 5.",
                ]}
                traps={[
                    {
                        value: 25,
                        message:
                            "That is the total of the squares, not the distance — the square root step is still missing. Set A to (1, 1) and B to (4, 5) on the map above and press through to the last line.",
                    },
                    {
                        value: 7,
                        message:
                            "You have added the two gaps instead of squaring them. Drag the players to (1, 1) and (4, 5) above and watch how the working handles each gap.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-practice-zipline" maxWidth="xl">
        <Block id="distance-practice-zipline" padding="sm">
            <NumericPracticeQuestion
                label="Practice 2"
                prompt="A zipline is strung between two platforms at (0, 6) and (8, 0). How many units of cable does it need?"
                answer={10}
                correctMessage="Correct. The gaps are 8 and −6, giving 64 + 36 = 100, and √100 = 10 units of cable."
                hints={[
                    "Find the gap across and the gap up, then square each one.",
                    "64 + 36 = 100 — but 100 is not yet the length of the cable.",
                    "The cable length is √100 = 10 units.",
                ]}
                traps={[
                    {
                        value: 100,
                        message:
                            "100 is the sum of the squares, so you stopped one step early. Put the players at (0, 6) and (8, 0) above and read the final line of the working.",
                    },
                    {
                        value: 14,
                        message:
                            "Adding 8 and 6 gives the walking route around the corner, not the straight cable. Set the players to (0, 6) and (8, 0) above and compare the dashed sides with the green line.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,
];
