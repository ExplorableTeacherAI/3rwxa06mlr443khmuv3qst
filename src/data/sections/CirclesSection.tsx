import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { CircleTestPointExplorer } from "./visuals/CircleTestPointExplorer";
import { NumericPracticeQuestion } from "./practice/NumericPracticeQuestion";
import { CoordinatePracticeQuestion } from "./practice/CoordinatePracticeQuestion";

export const circlesSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-circles-part-heading" maxWidth="xl">
        <Block id="circles-part-heading" padding="md">
            <EditableH2 id="h2-circles-part-heading" blockId="circles-part-heading">
                Part 3 · Circles
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-title" maxWidth="xl">
        <Block id="circles-title" padding="sm">
            <EditableH3 id="h3-circles-title" blockId="circles-title">
                Circles on the Grid
            </EditableH3>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-question" maxWidth="xl">
        <Block id="circles-question" padding="sm">
            <EditableParagraph id="para-circles-question" blockId="circles-question">
                A radar tower reaches every point within a fixed range of itself, and
                the edge of that range is a circle. So a circle is the distance idea
                again, with the distance locked to one value. Drag the orange test
                point below and watch the equation decide whether it is inside, on, or
                outside the zone.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-visual" maxWidth="xl">
        <Block id="circles-visual" padding="sm" hasVisualization>
            <CircleTestPointExplorer />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-formula" maxWidth="xl">
        <Block id="circles-formula" padding="lg">
            <FormulaBlock latex="(x - a)^2 + (y - b)^2 = r^2" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-explanation" maxWidth="xl">
        <Block id="circles-explanation" padding="sm">
            <EditableParagraph id="para-circles-explanation" blockId="circles-explanation">
                Here <InlineFormula latex="(a, b)" /> is the centre and{" "}
                <InlineFormula latex="r" /> is the radius. A point sits on the circle
                only when the two sides match exactly. Two things to watch above: the
                centre's signs flip inside the brackets, and the highlighted number is{" "}
                <InlineFormula latex="r^2" />, never <InlineFormula latex="r" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-practice-radius" maxWidth="xl">
        <Block id="circles-practice-radius" padding="sm">
            <NumericPracticeQuestion
                label="Practice 1"
                prompt="A radar zone is described by (x − 3)² + (y + 2)² = 49. How far does the radar reach?"
                answer={7}
                correctMessage="Correct. The 49 is r², and √49 = 7, so the radar reaches 7 units."
                hints={[
                    "The number on the right of the equals sign is the radius multiplied by itself.",
                    "Which number times itself gives 49?",
                    "√49 = 7, so the radius is 7 units.",
                ]}
                traps={[
                    {
                        value: 49,
                        message:
                            "49 is r², not r — the square root step is still missing. Set the pink handle above to a radius of 5 and check that the equation shows 25, not 5.",
                    },
                    {
                        value: 24.5,
                        message:
                            "Halving does not undo squaring. Drag the radius handle above and compare the value of r with the highlighted number.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-practice-centre" maxWidth="xl">
        <Block id="circles-practice-centre" padding="sm">
            <CoordinatePracticeQuestion
                label="Practice 2"
                prompt="Where is the centre of the circle (x + 4)² + (y − 1)² = 20?"
                answerX={-4}
                answerY={1}
                correctMessage="Correct. (x + 4)² means x − (−4), so the centre is (−4, 1)."
                hints={[
                    "The equation always subtracts the centre coordinates, so a plus sign hides a negative.",
                    "(x + 4)² is really (x − (−4))². Do the same reading for the y bracket.",
                    "The centre is (−4, 1).",
                ]}
                traps={[
                    {
                        x: 4,
                        y: -1,
                        message:
                            "Both signs are the wrong way round. Drag the purple centre above to (−4, 1) and read the brackets the equation produces.",
                    },
                    {
                        x: 4,
                        y: 1,
                        message:
                            "The y is right, but a plus inside the bracket means a negative coordinate. Move the purple centre above to a negative x and watch the bracket flip.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-practice-write-equation" maxWidth="xl">
        <Block id="circles-practice-write-equation" padding="sm">
            <NumericPracticeQuestion
                label="Practice 3"
                prompt="A second tower stands at (−1, 4) and reaches 6 units. In its equation (x + 1)² + (y − 4)² = ?, what number belongs on the right?"
                answer={36}
                correctMessage="Correct. The right-hand side is r² = 6 × 6 = 36."
                hints={[
                    "The right-hand side is never the radius itself.",
                    "Square the reach: 6 × 6.",
                    "The equation ends in 36.",
                ]}
                traps={[
                    {
                        value: 6,
                        message:
                            "That is r, but the equation stores r². Pull the pink handle above out to 6 and read the highlighted number.",
                    },
                    {
                        value: 12,
                        message:
                            "You have doubled instead of squared. Compare a few radius settings above with the highlighted number they produce.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,
];
