import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { VisualOptionCards } from "@/components/organisms";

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
                far it climbs for each step to the right. Points with negative
                coordinates are where marks get lost, because subtracting a negative
                flips the sign of your answer.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-straight-lines-visual" maxWidth="xl">
        <Block id="straight-lines-visual" padding="sm">
            <VisualOptionCards
                blockId="straight-lines-visual"
                intro="Pick how your students will meet gradient and the line equation."
                cards={[
                    {
                        id: "signed-rise-and-run",
                        title: "A line through two draggable points with the rise and run shown as signed steps",
                        looks: "A grid covering all four quadrants with a line through two points. The step across and the step up or down are drawn as arrows, each labelled with its signed value, and the gradient is worked out beside them.",
                        manipulate: "Students drag either point, including into the negative parts of the grid, and watch every sign change.",
                        reveals: "A downhill line gives a negative gradient, and subtracting a negative coordinate adds instead of takes away.",
                        targetsMisconception: "Students get signs wrong when coordinates are negative",
                        recommended: true,
                    },
                    {
                        id: "both-subtraction-orders",
                        title: "The same gradient worked out in both subtraction orders, side by side",
                        looks: "One line on a grid with two working panels underneath — one starting from the first point, one starting from the second — each showing the top and bottom of the fraction.",
                        manipulate: "Students swap which point is treated as the first one and move the points around.",
                        reveals: "Either order gives the same gradient, as long as the top and bottom are subtracted the same way round.",
                    },
                    {
                        id: "gradient-intercept-sliders",
                        title: "Sliders for the gradient and the y-intercept that redraw the line live",
                        looks: "A line on a grid with two sliders beside it and the equation written out underneath, updating as the sliders move.",
                        manipulate: "Students change the gradient and then the intercept, one at a time.",
                        reveals: "The gradient tilts the line while the intercept slides it up and down, which is exactly what the two numbers in the equation do.",
                    },
                ]}
            />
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
                subtractions taken in the same order. Once you know the gradient{" "}
                <InlineFormula latex="m" /> and where the line crosses the y-axis, the
                whole line is written as <InlineFormula latex="y = mx + c" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
