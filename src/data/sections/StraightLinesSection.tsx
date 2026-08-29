import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { GradientLineExplorer } from "./visuals/GradientLineExplorer";
import { NumericPracticeQuestion } from "./practice/NumericPracticeQuestion";

export const straightLinesSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-straight-lines-part-heading" maxWidth="xl">
        <Block id="straight-lines-part-heading" padding="md">
            <EditableH2 id="h2-straight-lines-part-heading" blockId="straight-lines-part-heading">
                Part 2 · Straight Lines
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-title" maxWidth="xl">
        <Block id="straight-lines-title" padding="sm">
            <EditableH3 id="h3-straight-lines-title" blockId="straight-lines-title">
                Slope and the Line Equation
            </EditableH3>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-question" maxWidth="xl">
        <Block id="straight-lines-question" padding="sm">
            <EditableParagraph id="para-straight-lines-question" blockId="straight-lines-question">
                A ramp in a skatepark is described by one number: its gradient, or how
                far it climbs for each step to the right. Negative coordinates are
                where marks get lost, so drag A and B below into the negative quarters
                and keep an eye on the signs in the working.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-visual" maxWidth="xl">
        <Block id="straight-lines-visual" padding="sm" hasVisualization>
            <GradientLineExplorer />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-gradient-formula" maxWidth="xl">
        <Block id="straight-lines-gradient-formula" padding="lg">
            <FormulaBlock latex="m = \frac{y_2 - y_1}{x_2 - x_1}" />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-explanation" maxWidth="xl">
        <Block id="straight-lines-explanation" padding="sm">
            <EditableParagraph id="para-straight-lines-explanation" blockId="straight-lines-explanation">
                Gradient is the change in y divided by the change in x, with both
                subtractions taken in the same order. Watch the brackets above: taking
                away a negative number always adds. Once you have the gradient{" "}
                <InlineFormula latex="m" /> and the crossing point on the y-axis, the
                line is written as <InlineFormula latex="y = mx + c" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,
    <StackLayout key="layout-straight-lines-practice-downhill" maxWidth="xl">
        <Block id="straight-lines-practice-downhill" padding="sm">
            <NumericPracticeQuestion
                label="Practice 1"
                prompt="A ramp runs through (−3, 5) and (1, −3). What is its gradient?"
                answer={-2}
                correctMessage="Correct. The rise is −3 − 5 = −8 and the run is 1 − (−3) = 4, so the gradient is −8 ÷ 4 = −2."
                hints={[
                    "Take the rise first: −3 − 5. Then the run: 1 − (−3).",
                    "The ramp drops as it goes right, so the gradient must come out negative.",
                    "Rise −8 divided by run 4 gives a gradient of −2.",
                ]}
                traps={[
                    {
                        value: 2,
                        message:
                            "The size is right but the sign is not — a ramp falling to the right has a negative gradient. Drag A to (−3, 5) and B to (1, −3) above and read the orange rise value.",
                    },
                    {
                        value: -0.5,
                        message:
                            "You have divided the run by the rise. Gradient is rise over run — check the order in the working panel above.",
                    },
                    {
                        value: -4,
                        message:
                            "Check the run: 1 − (−3) is not 2. Set the points above and look at the bracketed subtraction.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-practice-negative-run" maxWidth="xl">
        <Block id="straight-lines-practice-negative-run" padding="sm">
            <NumericPracticeQuestion
                label="Practice 2"
                prompt="A second ramp passes through (−5, −2) and (−1, 6). What is its gradient?"
                answer={2}
                correctMessage="Correct. The rise is 6 − (−2) = 8 and the run is −1 − (−5) = 4, so the gradient is 2."
                hints={[
                    "Both subtractions involve a negative second value — write them with brackets first.",
                    "6 − (−2) becomes 6 + 2, and −1 − (−5) becomes −1 + 5.",
                    "Rise 8 divided by run 4 gives a gradient of 2.",
                ]}
                traps={[
                    {
                        value: -1.33,
                        message:
                            "You have read −1 − (−5) as −6. Taking away a negative adds: put A on (−5, −2) and B on (−1, 6) above and check the blue run value.",
                    },
                    {
                        value: 1,
                        message:
                            "Check the rise: 6 − (−2) is not 4. The working panel above shows the brackets for exactly this case.",
                    },
                    {
                        value: 0.5,
                        message:
                            "That is run over rise. Gradient is rise over run — compare with the order shown in the working above.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-practice-intercept" maxWidth="xl">
        <Block id="straight-lines-practice-intercept" padding="sm">
            <NumericPracticeQuestion
                label="Practice 3"
                prompt="That second ramp has gradient 2 and passes through (−5, −2). At what value of y does its line cross the y-axis?"
                answer={8}
                correctMessage="Correct. Substituting gives −2 = 2 × (−5) + c, so c = −2 + 10 = 8."
                hints={[
                    "Put the point and the gradient into y = mx + c and solve for c.",
                    "−2 = 2 × (−5) + c, so c = −2 − (−10).",
                    "c = −2 + 10 = 8, so the line crosses the y-axis at 8.",
                ]}
                traps={[
                    {
                        value: -12,
                        message:
                            "A sign has slipped: 2 × (−5) = −10, and moving it across the equals sign makes it +10. Set the points above and read the equation panel.",
                    },
                    {
                        value: -2,
                        message:
                            "That is the y-coordinate of the given point, not where the line meets the y-axis. Drag the ramp above and watch the equation panel update.",
                    },
                ]}
            />
        </Block>
    </StackLayout>,
];
