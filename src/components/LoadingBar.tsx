import {ProgressBar} from "react-bootstrap";
import {useAppSelector} from "@/app/configureStore.ts";
import {selectPaceErrors, selectPaceLoading} from "@/ducks/common-selectors.ts";
import Alert from "react-bootstrap/Alert";

const LoadingBar = () => {
    const loading = useAppSelector(selectPaceLoading);
    const error = useAppSelector(selectPaceErrors);
    return (
        <div>
            {loading && <ProgressBar striped={true} animated={true} now={100} style={{height: '5px'}} className="mb-1"/>}
            {error && <Alert variant="danger" className="mb-1">{error}</Alert>}
        </div>
    )
}

export default LoadingBar;
