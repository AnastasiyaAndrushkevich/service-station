import * as s from "./reviews.module.scss";


function Reviews() {
  return (
    <div className={s.reviews}>

      <p className={s.namePart}>- ОТЗЫВЫ КЛИЕНТОВ</p>

      <div className={s.reviewsRating}>
        <h1>Что говорят те, кто нам доверяет.</h1>
        <span className={s.ItemValue}>4,9</span>
        <p className={s.reviewsSrars}> <span className={s.stars}>★★★★★</span>на основе 1 847 отзывов в Google, Яндекс и onliner.by</p>
      </div>

      <div className={s.reviewsColumn}>

        <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Загонял Q5 на замену цепи ГРМ. За 2 дня сделали, смета соответствовала финальному счёту. Видеоотчёт — отдельный кайф. Рекомендую однозначно.»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerOne}>AK</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Александр Клименко</p>
              <p className={s.nameCustomerCar}>Audi Q5 · клиент с 2022</p>
            </div>
            <p className={s.rewiewService}>ЯНДЕКС</p>
          </div>
        </div>
        <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Приехала после ДТП — думала, тотал. СТОАлеси восстановили кузов так, что даже оценщик страховой удивился. Спасибо Дмитрию и команде, машина как новая.»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerTwo}>EM</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Елена Михайлова</p>
              <p className={s.nameCustomerCar}>BMW 3 · клиент с 2024</p>
            </div>
            <p className={s.rewiewService}>GOOGLE</p>
          </div>
        </div>
        <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Третий год обслуживаю два автомобиля — Tiguan и Sprinter. Цены честные, дефекты не выдумывают, всё показывают до и после. Редкая штука в Минске.»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerThree}>CП</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Сергей Прокопович</p>
              <p className={s.nameCustomerCar}>VW Tiguan, Sprinter · клиент с 2021</p>
            </div>
            <p className={s.rewiewService}>ONLINER.BY</p>
          </div>
        </div>
         <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Сломался в дороге вечером, позвонил — эвакуатор приехал через 40 минут. Диагностика, ремонт стартера — на следующий день уже ехал. Всё чётко, без развода.»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerFour}>ИB</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Игорь Василевич</p>
              <p className={s.nameCustomerCar}>Mercedes GLC · клиент с 2023</p>
            </div>
            <p className={s.rewiewService}>GOOGLE</p>
          </div>
        </div>
          <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Муж загнал мою Тигуану на ТО. Встретили чаем, показали на подъёмнике, что износилось, что ещё походит. Никакого снисходительного отношения, спасибо!»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerFive}>HД</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Наталья Дубровская</p>
              <p className={s.nameCustomerCar}>VW Touran · клиент с 2023</p>
            </div>
            <p className={s.rewiewService}>ЯНДЕКС</p>
          </div>
        </div>
           <div className={s.reviewCard}>
          <p className={s.reviewCustomer}>«Обслуживаю корпоративный парк из 12 автомобилей. СТОАлеси закрывает всё от замены масла до кузовщины. Документы в 1С, отчётность без косяков.»</p>
          <hr />
          <div className={s.nameCustomer}>
            <p className={s.photoCustomerSix}>ПT</p>
            <div className={s.nameCustomerInfo}>
              <p className={s.nameCustomerName}>Павел Толстик</p>
              <p className={s.nameCustomerCar}>ООО «ТрансЛайн» · с 2020</p>
            </div>
            <p className={s.rewiewService}>B2B</p>
          </div>
        </div>






      </div>

    </div>
  );
}
export default Reviews;    