import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH1, EditableParagraph } from "@/components/atoms";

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
                drawings. Here you will pick up four tools that answer almost every
                question about points on a grid, covering distance and midpoint,
                straight lines, and circles. If you can read a point as (x, y) and plot
                it, you already have everything you need to begin.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
