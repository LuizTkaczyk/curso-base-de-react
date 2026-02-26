import { PageLayout } from "../shared/layout/page-layout/PageLayout"
import { useParams, useSearchParams } from "react-router"

export const Detail = () => {
    const { id } = useParams();
    const [ searchParams ] = useSearchParams();

    return (
        <PageLayout title='Detalhes'>
            Detalhes {id} {searchParams.get('filter')}
        </PageLayout>
    )
} 