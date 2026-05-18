import React, { useContext } from 'react';
import { observer } from 'mobx-react-lite';
import { Context } from '../index';
import { Pagination, Row, Col } from 'react-bootstrap';

const Pages = observer(() => {
    const { event } = useContext(Context);
    const pageCount = Math.ceil(event.totalCount / event.limit);

    const setPage = (page) => {
        event.setPage(page);
    };

    return (
        <Row className="justify-content-center">
            <Col xs="auto">
                <Pagination className="mt-3">
                    {[...Array(pageCount)].map((_, index) => {
                        const page = index + 1;
                        const isActive = event.page === page;
                        return (
                            <Pagination.Item
                                key={page}
                                className={isActive ? 'active' : ''}
                                onClick={() => setPage(page)}
                            >
                                {page}
                            </Pagination.Item>
                        );
                    })}
                </Pagination>
            </Col>
        </Row>
    );
});

export default Pages;





// const Pages = observer(() => {
//     const {event} = useContext(Context)
//     const pageCount = Math.ceil(event.totalCount / event.limit)
//     const pages = []

//     for (let i = 0; i < pageCount; i++) {
//         pages.push(i + 1)
//     }

//     return (
//         <Pagination className="mt-3">
//             {pages.map(page =>
//                 <Pagination.Item
//                     key={page}
//                     active={event.page === page}
//                     onClick={() => event.setPage(page)}
//                 >
//                     {page}
//                 </Pagination.Item>
//             )}
//         </Pagination>
//     );
// });

// export default Pages;   
