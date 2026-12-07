import {useEffect} from 'react';
import PaceByDivision from "../ducks/division/PaceByDivision";
import {Route, Routes} from "react-router";
import {useAppDispatch} from "./configureStore";
import {loadSegments} from "@/ducks/segment-list";
import PaceByCustomer from "../ducks/customer/PaceByCustomer";
import {ErrorBoundary} from "react-error-boundary";
import AppContent from "./AppContent";
import {Container} from "react-bootstrap";
import ErrorBoundaryFallbackAlert from "./ErrorBoundaryFallbackAlert";
import DateProvider from "@/components/pace-date/DateProvider.tsx";
import ProfileProvider from "@/components/profile/ProfileProvider.tsx";
import RefreshProvider from "@/components/refresh/RefreshProvider.tsx";

const App = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(loadSegments());
    }, [dispatch])

    return (
        <DateProvider>
            <ProfileProvider>
                <RefreshProvider>
                    <Container fluid="xl">
                        <ErrorBoundary fallback={undefined} FallbackComponent={ErrorBoundaryFallbackAlert}>
                            <Routes>
                                <Route path="/" element={<AppContent/>}>
                                    <Route index element={<PaceByDivision/>}/>
                                    <Route path="/:arDivisionNo/:segment?" element={<PaceByCustomer/>}/>
                                </Route>
                            </Routes>
                        </ErrorBoundary>
                    </Container>
                </RefreshProvider>
            </ProfileProvider>
        </DateProvider>
    )
}

export default App;
