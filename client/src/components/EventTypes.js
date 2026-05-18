import React, { useContext } from 'react';
import { observer } from 'mobx-react-lite';
import { Context } from '../index';
import { Card, Col } from 'react-bootstrap';

const EventTypes = observer(() => {
    const { event } = useContext(Context);


    const resetFilters = () => {
        event.setSelectedType({});
    };
    return (
        <Col className="d-flex flex-column" style={{ maxHeight: '400px', overflowY: 'auto', overflowX: 'auto' }}>
         <Card
                key="reset"
                style={{ cursor: 'pointer', minWidth: '200px', maxWidth: '400px', whiteSpace: 'nowrap' }}
                className="p-2 mb-1"
                onClick={resetFilters}
                border={!event.selectedType.type_id ? 'danger' : 'light'} // Highlight when no filter is applied
            >
                Скасувати фільтри
            </Card>
            <div style={{ borderBottom: '1px solid #ccc', marginBottom: '10px', marginTop: '8px' }} /> {/* Разделительная линия */}
        {event.types.map((type) => (
            <Card
                key={type.type_id}
                style={{ cursor: 'pointer', minWidth: '200px', maxWidth: '400px', whiteSpace: 'nowrap' }}
                className="p-2 mb-1"
                onClick={() => event.setSelectedType(type)}
                border={type.type_id === event.selectedType.type_id ? 'danger' : 'light'}
            >
                {type.naming}
            </Card>
        ))}
        </Col>
    );
});

export default EventTypes;




 {/* <p style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //             Типи заходів:
        //     </p>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Концерти
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Театри
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Форуми
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Семінари
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Ярмарки
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Фестивалі
        //     </button>
        //     <button style={{
        //         cursor:'pointer', 
        //         height: '34px',
        //         borderRadius: '10px',
        //         borderColor: 'red',
        //         backgroundColor: 'white'
        //     }}
        //             // key={brand.id}
        //             className=" ml-2  mt-3"
        //             // onClick={() => device.setSelectedBrand(brand)}
        //             border={'light'}>
        //                 Форуми
        //     </button> */}