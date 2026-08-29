import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH3, EditableParagraph } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { MidpointCompareExplorer } from "./visuals/MidpointCompareExplorer";
import { CoordinatePracticeQuestion } from "./practice/CoordinatePracticeQuestion";

export const midpointSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-midpoint-title" maxWidth="xl">
        <Block id="midpoint-title" padding="sm">
            <EditableH3 id="h3-midpoint-title" blockId="midpoint-title">
                The Point in the Middle
            </EditableH3>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-question" maxWidth="xl">
        <Block id="midpoint-question" padding="sm">
            <EditableParagraph id="para-midpoint-question" blockId="midpoint-question">
                The midpoint is the spot exactly halfway between two points — where the
                two players would meet if both walked towards each other. Subtracting
                the coordinates is tempting, so the map below marks both answers at
                once: the averaging one in green and the subtracting one in orange.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-visual" maxWidth="xl">
        <Block id="midpoint-visual" padding="sm" hasVisualization>
            <MidpointCompareExplorer />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-formula" maxWidth="xl">
        <Block id="midpoint-formula" padding="lg">
            <FormulaBlock latex="M = \left( \frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2} \right)" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-explanation" maxWidth="xl">
        <Block id="midpoint-explanation" padding="sm">
            <EditableParagraph id="para-midpoint-explanation" blockId="midpoint-explanation">
                Averaging keeps the green marker glued to the line between A and B,
                while the orange one drifts away wherever you drag the ends. That is
                the difference between a place and a gap. Add the two x-values and
                halve, then do the same for y.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-practice-meeting-point" maxWidth="xl">
        <Block id="midpoint-practice-meeting-point" padding="sm">
            <CoordinatePracticeQuestion
                label="Practice 1"
                prompt="Two friends spawn at (1, 2) and (7, 10). Where should they agree to meet so that each walks the same distance?"
                answerX={4}
                answerY={6}
                correctMessage="Correct. (1 + 7) ÷ 2 = 4 and (2 + 10) ÷ 2 = 6, so they meet at (4, 6)."
                hints={[
                    "The meeting point is the midpoint. Deal with the x-values first, then the y-values.",
                    "Add the two x-values and halve the total, then repeat that with the two y-values.",
                    "(1 + 7) ÷ 2 = 4 and (2 + 10) ÷ 2 = 6, so the answer is (4, 6).",
                ]}
                traps={[
                    {
                        x: 6,
                        y: 8,
                        message:
                            "You have subtracted the coordinates, which gives the gap between them, not a meeting place. Drag A to (1, 2) and B to (7, 10) above and compare the green and orange markers.",
                    },
                    {
                        x: 8,
                        y: 12,
                        message:
                            "That is the total of the coordinates — the halving step is still missing. Check the green working panel above to see both steps.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-practice-missing-end" maxWidth="xl">
        <Block id="midpoint-practice-missing-end" padding="sm">
            <CoordinatePracticeQuestion
                label="Practice 2"
                prompt="A bridge has its centre at (5, 4). One end is anchored at (2, 1). Where is the other end?"
                answerX={8}
                answerY={7}
                correctMessage="Correct. Going from (2, 1) to the centre is 3 across and 3 up, so the same step again lands at (8, 7)."
                hints={[
                    "Work out the step that takes you from the anchored end to the centre.",
                    "The centre is halfway, so repeat that same step once more from the centre.",
                    "From (2, 1) to (5, 4) is 3 across and 3 up, so the far end is at (8, 7).",
                ]}
                traps={[
                    {
                        x: 3,
                        y: 3,
                        message:
                            "That is the step from the end to the centre, not the far end itself. Drag A to (2, 1) above and move B until the green marker sits on (5, 4).",
                    },
                    {
                        x: 3.5,
                        y: 2.5,
                        message:
                            "You have averaged the two points you were given, but here one of them is already the midpoint. Try the drag test above instead: fix A at (2, 1) and hunt for the B that puts green on (5, 4).",
                    },
                ]}
            />
        </Block>
    </StackLayout>,
];
