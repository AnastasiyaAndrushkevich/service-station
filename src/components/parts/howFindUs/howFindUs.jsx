import * as s from "./howFindUs.module.scss";
import { IoLocationOutline } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";
import { TbClockHour4 } from "react-icons/tb";
import { HiOutlineMail } from "react-icons/hi";
import map from "../../../assets/map.png"



function HowFindUs() {
  return (
    <div className={s.howFindUs}>

      <p className={s.namePart}>- КАК НАС НАЙТИ</p>
      <h1>Приезжайте или позвоните.</h1>
      <div className={s.tableFindUs}>

        <div className={s.oneColomn}>
          <p className={s.nameSTO}>Название</p>
          <p className={s.mutedText}>Независимый автосервис в Минске. Работаем с 2013 года.</p>
          <div className={s.list}>
            <ul>
              <li className={s.listItem}>
                <IoLocationOutline className={s.iconStyle}/>
                <div>
                  <p className={s.nameList}>АДРЕС</p>
                  <p className={s.adresList}>ул. Алеси Пашкевич, 14</p>
                  <p className={s.adresList}>220089, Минск, Беларусь</p>
                </div>
              </li>

              <li className={s.listItem}>
                <FiPhone className={s.iconStyle} />
                <div>
                  <p className={s.nameList}>ТЕЛЕФОНЫ</p>
                  <p className={s.adresList}>+375 29 123-45-67 — приёмка</p>
                  <p className={s.adresList}>+375 29 123-45-68 — эвакуатор 24/7</p>
                </div>
              </li>

              <li className={s.listItem}>
                <TbClockHour4 className={s.iconStyle} />
                <div>
                  <p className={s.nameList}>РЕЖИМ РАБОТЫ</p>
                  <p className={s.adresList}>Пн–Пт · 08:00 – 21:00</p>
                  <p className={s.adresList}>Сб · 09:00 – 19:00</p>
                  <p className={s.adresList}>Вс · 10:00 – 17:00</p>
                </div>
              </li>

              <li className={s.listItem}>
                <HiOutlineMail className={s.iconStyle} />
                <div>
                  <p className={s.nameList}>ПОЧТА</p>
                  <p className={s.adresList}>hello@nazvanie.by</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className={s.twoColomn}>
          <img className={s.mapImage} src={map} alt="Service Image" />
        </div>

      </div>







    </div>


  );
}
export default HowFindUs;    