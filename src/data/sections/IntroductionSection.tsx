import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH1, EditableParagraph, InlineFormula } from "@/components/atoms";

export const introductionSectionBlocks: ReactElement[] = [
    <StackLayout key="layout-introduction-title" maxWidth="xl">
        <Block id="introduction-title" padding="md">
            <EditableH1 id="h1-introduction-title" blockId="introduction-title">
                Coordinate Geometry
            </EditableH1>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-hook" maxWidth="xl">
        <Block id="introduction-hook" padding="sm">
            <EditableParagraph id="para-introduction-hook" blockId="introduction-hook">
                Every map screen in a game like Minecraft runs on pairs of numbers.
                Your character stands at one pair, the chest you are hunting sits at
                another, and the game works out how far apart they are without ever
                picking up a ruler. It does the whole job with algebra.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-promise" maxWidth="xl">
        <Block id="introduction-promise" padding="sm">
            <EditableParagraph id="para-introduction-promise" blockId="introduction-promise">
                That is coordinate geometry: geometry done with numbers instead of
                drawings. By the end of this lesson you will be able to:
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-goal-distance" maxWidth="xl">
        <Block id="introduction-goal-distance" padding="sm">
            <EditableParagraph id="para-introduction-goal-distance" blockId="introduction-goal-distance">
                • Find the distance between two points, and the point exactly halfway
                between them.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-goal-lines" maxWidth="xl">
        <Block id="introduction-goal-lines" padding="sm">
            <EditableParagraph id="para-introduction-goal-lines" blockId="introduction-goal-lines">
                • Work out the gradient of a straight line and write it as{" "}
                <InlineFormula latex="y = mx + c" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-goal-circles" maxWidth="xl">
        <Block id="introduction-goal-circles" padding="sm">
            <EditableParagraph id="para-introduction-goal-circles" blockId="introduction-goal-circles">
                • Read the centre and the radius straight out of a circle's equation.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-introduction-prerequisite" maxWidth="xl">
        <Block id="introduction-prerequisite" padding="sm">
            <EditableParagraph id="para-introduction-prerequisite" blockId="introduction-prerequisite">
                If you can read a point as (x, y) and plot it on a grid, you already
                have everything you need to begin.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
