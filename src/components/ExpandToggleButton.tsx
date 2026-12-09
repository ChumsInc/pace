import Button, {type ButtonProps} from "react-bootstrap/esm/Button";

export interface ToggleDivisionButtonProps extends ButtonProps {
    toggled?: boolean;
}

export default function ToggleDivisionButton({toggled, onClick, ...rest}: ToggleDivisionButtonProps) {
    if (!onClick) {
        return null;
    }
    const label = toggled ? 'collapse row' : 'expand row';
    return (
        <Button aria-label={label} type="button" size="sm" onClick={onClick}
                {...rest}
                variant="link">
            {toggled ? <span className="bi-chevron-down"/> : <span className="bi-chevron-right"/>}
        </Button>
    )
}
