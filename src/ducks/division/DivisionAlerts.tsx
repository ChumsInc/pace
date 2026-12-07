import {useAppDispatch, useAppSelector} from "@/app/configureStore.ts";
import {dismissError, selectDivisionError} from "@/ducks/division/index.ts";
import Alert from "react-bootstrap/Alert";

export default function DivisionAlerts() {
    const dispatch = useAppDispatch();
    const error = useAppSelector(selectDivisionError);

    const onDismiss = () => {
        dispatch(dismissError());
    }

    return (
        <div>
            {!!error && (
                <Alert variant="danger" dismissible onClose={onDismiss}>
                    <Alert.Heading className="me-3">Pace by Division</Alert.Heading>{error}
                </Alert>
            )}
        </div>
    )
}
