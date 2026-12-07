import {useAppDispatch} from "@/app/configureStore.ts";
import {useSelector} from "react-redux";
import {dismissError, selectCustomerPaceError} from "@/ducks/customer/index.ts";
import Alert from "react-bootstrap/Alert";

export default function CustomerAlerts() {
    const dispatch = useAppDispatch();
    const error = useSelector(selectCustomerPaceError);

    const onDismiss = () => {
        dispatch(dismissError());
    }

    return (
        <div>
            {!!error && (
                <Alert variant="danger" dismissible onClose={onDismiss}>
                    {error}
                </Alert>
            )}
        </div>
    )
}
