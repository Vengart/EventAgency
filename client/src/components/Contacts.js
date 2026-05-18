import React from 'react';

const Contacts = () => (
    <div className='container mt-3 text-white'>
        <h1 className='text-white mb-4'>Контакти та зворотний зв'язок</h1>
        <p className='fs-5'>
            Зацікавилися та хочете замовити організацію події?
            <br></br> 
            Ми пропонуємо повний спектр послуг для організації будь-яких заходів: від корпоративних вечірок та весіль до дитячих свят та великих фестивалів. 
            Наша команда професіоналів забезпечить незабутні враження та унікальні моменти для вас і ваших гостей.
        </p>
        <p className='fs-5'>
            Маєте пропозицію щодо покращення нашого сервісу? Знайшли помилку? Бажаєте співпрацювати? Щось інше?
        </p>
        <p className='fs-5'>
            У цьому розділі ви знайдете контакти, за якими можна зв'язатися з нами.
        </p>
        <p className='fs-5'>
            Телефон для замовлення: 
            <br></br>
            <a href="tel:+380663912344" className='text-info' style={{ textDecoration: 'underline' }}>
                +380 66 391 2344
            </a>
            <br></br>
            <a href="tel:+380687341169" className='text-info' style={{ textDecoration: 'underline' }}>
                +380 68 734 1169
            </a>
            <br></br>
            <a href="tel:+380930949205" className='text-info' style={{ textDecoration: 'underline' }}>
                +380 93 094 9205
            </a>
            <br></br>
            Зателефонуйте нам, щоб отримати консультацію або дізнатися більше про наші послуги.
        </p>
        <p className='fs-5'>
            Надішліть нам листа:
            <br></br>
            <a href="mailto:info@eventagencyfeeLLife.com" className='text-info' style={{ textDecoration: 'underline' }}>
                info@eventagencyfeeLLife.com
            </a>
        </p>
        <p className='fs-5'>
            <strong>Години роботи:</strong> Пн-Нд 8:00 - 20:00
        </p>
    </div>
);

export default Contacts;
