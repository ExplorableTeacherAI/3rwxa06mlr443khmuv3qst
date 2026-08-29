import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH3, EditableParagraph } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { VisualOptionCards } from "@/components/organisms";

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
                the coordinates is tempting, but subtracting measures a gap, and a gap
                is not a place on the map.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-midpoint-visual" maxWidth="xl">
        <Block id="midpoint-visual" padding="sm">
            <VisualOptionCards
                blockId="midpoint-visual"
                intro="Pick how your students will work out the halfway point."
                cards={[
                    {
                        id: "average-versus-subtract",
                        title: "The averaging answer and the subtracting answer marked on the same map",
                        looks: "Two points on a grid with the line joining them. One marker shows the point you get by averaging the coordinates; a second marker shows the point you get by subtracting them.",
                        manipulate: "Students move either point and watch both markers move.",
                        reveals: "The averaged marker always sits on the joining line, halfway along, while the subtracted one wanders off somewhere unrelated.",
                        targetsMisconception: "Students subtract the coordinates for the midpoint instead of averaging them",
                        recommended: true,
                    },
                    {
                        id: "guess-then-check",
                        title: "A marker students slide until they think it is halfway, then check",
                        looks: "Two points on a grid with a third marker that students can slide along the line between them, showing its coordinates as it moves.",
                        manipulate: "Students slide the marker to where they think the middle is, then press check.",
                        reveals: "The true halfway coordinates are exactly the average of the two x-values and the two y-values.",
                    },
                    {
                        id: "two-number-lines",
                        title: "The x-values and y-values shown on their own number lines",
                        looks: "Two number lines stacked up: one holding the two x-values, one holding the two y-values, each with the halfway tick marked.",
                        manipulate: "Students drag the end values along each number line.",
                        reveals: "The middle of a pair of numbers is their average, and the midpoint just does that once for x and once for y.",
                    },
                ]}
            />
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
                To land in the middle, average each coordinate: add the two x-values and
                halve, then do the same for y. Here is a check that costs nothing — the
                midpoint must always sit between the two points, never outside them.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
