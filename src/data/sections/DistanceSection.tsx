import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableH3, EditableParagraph } from "@/components/atoms";
import { FormulaBlock } from "@/components/molecules";
import { VisualOptionCards } from "@/components/organisms";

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
                distance between them. So how do we get the true distance?
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-distance-visual" maxWidth="xl">
        <Block id="distance-visual" padding="sm">
            <VisualOptionCards
                blockId="distance-visual"
                intro="Pick how your students will discover the distance between two points."
                cards={[
                    {
                        id: "step-by-step-working",
                        title: "Two points on a game map beside working that builds the answer one line at a time",
                        looks: "A grid with two points on it, and next to it a working panel that fills in one line at a time: the horizontal gap, the vertical gap, each one squared, the total, and finally the square root.",
                        manipulate: "Students move either point, then press a button to reveal the next line of working.",
                        reveals: "The total of the squares is not the answer yet — the distance only appears after the square root is taken.",
                        targetsMisconception: "Students add the squared differences but forget to take the final square root",
                        recommended: true,
                    },
                    {
                        id: "right-triangle-drag",
                        title: "Two draggable points with the hidden right-angled triangle drawn between them",
                        looks: "A grid with two points joined by a straight line, plus dashed horizontal and vertical sides that complete a right-angled triangle. Each side shows its length.",
                        manipulate: "Students drag either point anywhere on the grid and watch all three lengths update.",
                        reveals: "The gap across and the gap up are the two short sides, and the distance is always the longest side of that triangle.",
                    },
                    {
                        id: "squares-on-sides",
                        title: "Real squares drawn on each side of the triangle, with their areas counted",
                        looks: "The triangle between the two points, with a shaded square sitting on each of the three sides and the area written inside each one.",
                        manipulate: "Students change the position of a point and watch the three areas change together.",
                        reveals: "The two smaller areas always add up to the largest one, so the distance is the side of that biggest square.",
                    },
                ]}
            />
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
                gap, add them, then take the square root. Stopping before that square
                root is the most common slip of all.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
