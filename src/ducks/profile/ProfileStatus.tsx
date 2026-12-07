import Alert from "react-bootstrap/Alert";
import ProgressBar from "react-bootstrap/ProgressBar";
import {useProfile} from "@/components/profile/useProfile.ts";

const ProfileStatus = () => {
    const {valid, error, loading} = useProfile()

    return (
        <div className="mt-1">
            {!valid && !loading && <Alert variant="warning">Login is required</Alert>}
            {loading && <ProgressBar striped animated now={100} style={{height: '0.5rem'}} variant="info"/>}
            {!!error && <Alert variant="error">
                <Alert.Heading>User Validation Error</Alert.Heading>
                {error}
            </Alert>}
        </div>
    )
}
export default ProfileStatus;
