import {ProgressBar} from "react-bootstrap";
import {useAppSelector} from "@/app/configureStore.ts";
import {selectPaceLoading} from "@/ducks/common-selectors.ts";

const LoadingBar = () => {
    const loading = useAppSelector(selectPaceLoading)
    return (
        <div>
            {loading && <ProgressBar striped={true} animated={true} now={100} style={{height: '5px'}}/>}
        </div>
    )
}

export default LoadingBar;
