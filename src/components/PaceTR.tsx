import React, {type CSSProperties, type HTMLAttributes} from 'react';
import type {PaceRow} from "../types";
import Decimal from "decimal.js";
import NumericTD from "./NumericTD";
import numeral from "numeral";
import styled from "styled-components";
import ToggleDivisionButton from "@/components/ExpandToggleButton.tsx";

const ProgressTableRow = styled.tr({
    '--bs-table-bg': 'transparent',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'left bottom',
    backgroundImage: `linear-gradient(90deg, transparent, var(--bs-border-color))`,
    backgroundSize: '0',
    transition: 'background-size ease-in-out',
})

export interface PaceRowProps {
    link: React.ReactNode;
    description: React.ReactNode;
    pace: PaceRow;
    goal?: number | string;
    showPercent?: boolean;
    toggled?: boolean;
    onToggle?: () => void;
    trProps?: HTMLAttributes<HTMLTableRowElement>,
    progress?: number;
}

const PaceTR = ({
                    link,
                    description,
                    pace,
                    goal,
                    showPercent,
                    toggled,
                    onToggle,
                    trProps,
                    progress
                }: PaceRowProps) => {
    const {style, ...otherProps} = trProps ?? {};
    const progressStyle: CSSProperties = {
        backgroundSize: `${Math.min(Math.max(progress ?? 0, 0), 1) * 100}% 5px`,
        ...style,
    }

    return (
        <ProgressTableRow style={progressStyle} {...otherProps}>
            <td>
                <ToggleDivisionButton toggled={toggled} onClick={onToggle}/>
            </td>
            <td>{link}</td>
            <td>{description}</td>
            <NumericTD value={pace.InvoiceTotal}/>
            <NumericTD value={pace.OpenOrderTotal}/>
            <NumericTD value={pace.PrevOpenOrderTotal}/>
            <NumericTD value={pace.HeldOrderTotal}/>
            <NumericTD value={pace.Pace}/>
            {goal !== undefined && Number(goal) !== 0 && (<NumericTD value={goal}/>)}
            {goal !== undefined && Number(goal) === 0 && (
                <td className="text-end text-secondary">&mdash;</td>
            )}
            {showPercent && (
                <td className="text-end">
                    {!goal && <span className="text-secondary">&mdash;</span>}
                    {goal !== undefined && Number(goal) !== 0 && (
                        <span>
                            {numeral(new Decimal(pace.Pace).div(goal).toString()).format('0,0.0%')}
                        </span>
                    )}
                </td>
            )}
            {!showPercent && (
                <td className="text-end text-secondary">&mdash;</td>
            )}
        </ProgressTableRow>
    )
}

export default PaceTR;
