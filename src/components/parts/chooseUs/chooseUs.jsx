import * as s from "./chooseUs.module.scss";

function ChooseUs() {
  return (
    <div className={s.servicesPrices}>

      <p className={s.namePart}>- ПОЧЕМУ НАС ВЫБИРАЮТ</p>
      <h1>Сервис, которому можно оставить ключи и уехать спокойно.</h1>

      <div className={s.columns}>

        <ul>
          <li className={s.listItem}>
            <h2 className={s.numberList}>01</h2>
            <div>
              <h2 className={s.nameList}>Фиксированная смета до начала работ</h2>
              <p className={s.mutedList}>Согласовываем объём и стоимость по телефону или в приложении. Дополнительные работы — только с вашего письменного согласия.</p>
            </div>
          </li>

          <li className={s.listItem}>
            <h2 className={s.numberList}>02</h2>
            <div>
              <h2 className={s.nameList}>Оригинальные запчасти или сертифицированные аналоги</h2>
              <p className={s.mutedList}>Прямые поставки BMW, VAG, Mercedes. Работаем с Febi, Lemförder, Sachs, Bilstein. Всегда показываем упаковку перед установкой.</p>
            </div>
          </li>

          <li className={s.listItem}>
            <h2 className={s.numberList}>03</h2>
            <div>
              <h2 className={s.nameList}>Видео-отчёт каждого этапа</h2>
              <p className={s.mutedList}>Снимаем ключевые операции на GoPro и отправляем в Telegram. Вы видите, что происходит с вашим автомобилем, даже если в другом городе.</p>
            </div>
          </li>

          <li className={s.listItem}>
            <h2 className={s.numberList}>04</h2>
            <div>
              <h2 className={s.nameList}>Гарантия до 2 лет или 50 000 км</h2>
              <p className={s.mutedList}>На все кузовные, двигательные и ходовые работы. Гарантийные случаи закрываем без проволочек и лишних вопросов.</p>
            </div>
          </li>

          <li className={s.listItem}>
            <h2 className={s.numberList}>05</h2>
            <div>
              <h2 className={s.nameList}>Подменный автомобиль при сложном ремонте</h2>
              <p className={s.mutedList}>Если работы занимают больше 3 дней, выдаём подменный автомобиль бесплатно. Чтобы жизнь не останавливалась.</p>
            </div>
          </li>
        </ul>
        <div className={s.statistics}>
          <p className={s.namePartResult}>ИТОГИ 2025</p>
          <div className={s.bigTextContainer}>
            <span className={s.bigText}>98</span>
            <h1 className={s.parcent}>%</h1>
          </div>
          <p className={s.smallText}>клиентов возвращаются к нам повторно и рекомендуют сервис друзьям.</p>
          <hr />
          <div className={s.numberBlock}>
            <div>
              <span className={s.numberStatistics}>24/7</span>
              <p className={s.mutedList}>эвакуация по Минску</p>
            </div>
            <div>
              <span className={s.numberStatistics}>18 мин</span>
              <p className={s.mutedList}>среднее время приёмки</p>
            </div>
            <div>
              <span className={s.numberStatistics}>6 постов</span>
              <p className={s.mutedList}>одновременный ремонт</p>
            </div>
            <div>
              <span className={s.numberStatistics}>ISO 9001</span>
              <p className={s.mutedList}>сертифицированы с 2018</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
export default ChooseUs;    