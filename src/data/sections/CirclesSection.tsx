import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph, InlineFormula } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { VisualOptionCards } from "@/components/organisms";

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
                the edge of that range is a circle. So a circle is just the distance
                idea again, with one difference: this time the distance is locked to a
                single value, the radius.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-circles-visual" maxWidth="xl">
        <Block id="circles-visual" padding="sm">
            <VisualOptionCards
                blockId="circles-visual"
                intro="Pick how your students will connect a circle to its equation."
                cards={[
                    {
                        id: "drag-centre-and-radius",
                        title: "A circle whose centre and radius students drag, with its equation updating alongside",
                        looks: "A circle drawn on a grid with a marked centre and a radius arrow, and the equation written next to it with the centre coordinates and the radius squared highlighted.",
                        manipulate: "Students drag the centre to a new spot and pull the radius arrow longer or shorter.",
                        reveals: "The two numbers inside the brackets are the centre, and the number on the right is the radius multiplied by itself.",
                        recommended: true,
                    },
                    {
                        id: "inside-on-or-outside",
                        title: "A test point students move to see whether it is inside, on, or outside the circle",
                        looks: "A fixed circle on a grid with a movable test point, plus a readout comparing the value worked out from the point with the radius squared.",
                        manipulate: "Students drag the test point around the grid and watch the two values compared.",
                        reveals: "A point lies on the circle exactly when the two values match, which is what the equation is really saying.",
                    },
                    {
                        id: "radius-triangle-sweep",
                        title: "The right-angled triangle from the centre, swept all the way round the circle",
                        looks: "A circle with a point on its edge joined to the centre, and the horizontal and vertical gaps drawn as a right-angled triangle.",
                        manipulate: "Students drag the edge point around the circle and watch the two gaps change while the long side stays put.",
                        reveals: "The distance from the centre never changes, so the circle equation is the distance formula with the answer fixed.",
                    },
                ]}
            />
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
                <InlineFormula latex="r" /> is the radius. Watch the right-hand side: it
                holds <InlineFormula latex="r^2" />, not <InlineFormula latex="r" />, so
                an equation ending in 25 describes a circle of radius 5.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
