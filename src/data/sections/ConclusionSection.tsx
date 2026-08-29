import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph } from "@/components/atoms";

export const conclusionSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-conclusion-title" maxWidth="xl">
        <Block id="conclusion-title" padding="md">
            <EditableH2 id="h2-conclusion-title" blockId="conclusion-title">
                Wrapping Up
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-conclusion-summary" maxWidth="xl">
        <Block id="conclusion-summary" padding="sm">
            <EditableParagraph id="para-conclusion-summary" blockId="conclusion-summary">
                Every tool here came from one idea: a point is a pair of numbers, so
                geometry turns into arithmetic. Distance is a right-angled triangle in
                disguise, the midpoint is an average, gradient is one subtraction over
                another, and a circle is simply "stay the same distance from the
                centre" written as an equation.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-conclusion-next" maxWidth="xl">
        <Block id="conclusion-next" padding="sm">
            <EditableParagraph id="para-conclusion-next" blockId="conclusion-next">
                Keep two habits and most marks look after themselves: subtract in the
                same order every time, and never stop before the square root. Next you
                will meet lines that cross each other, lines that slice through
                circles, and tangents that touch them at a single point — all answered
                with the four formulas you now have.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
