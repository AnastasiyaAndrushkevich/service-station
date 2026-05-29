import * as s from "./mainScreen.module.scss";
import Button from "../../../elements/button";

function MainScreen () {
    return (
        <div className={s.mainScreen}>
            <div className={s.glowCircle}></div>
            <p className={s.openingHours}>
                <span className={s.openingHoursDot}></span>
                 Открыто сегодня до 21:00</p>
             <span className={s.bigText}>Автосервис без компромиссов.</span>
             <span className={s.bigTextTwo}>Под любую марку.</span>
            <p className={s.mutedText}>Название - независимый премиум-сервис в Минске.
                Немецкое оборудование, сертифицированные мастера, гарантия на все работы до 2 лет.
            </p>
            <div className={s.buttonBlock}>
                <Button>Записаться онлайн</Button>
                <button className={s.buttonBorder}>Позвонить мастеру</button>
            </div>
            <hr className={s.hr}/>
            <div className={s.numberBlock}>
                <span className={s.numberStatistics}>12<span className={s.accent}>+</span></span>
                <span className={s.numberStatistics}>24<span className={s.accent}>k</span></span>
                <span className={s.numberStatistics}>4,9<span className={s.accent}>/5</span></span>
                <p className={s.mutedTextmini}>лет на рынке</p>
                <p className={s.mutedTextmini}>авто обслужено</p>
                <p className={s.mutedTextmini}>рейтинг клиентов</p>
                </div>
        </div>
    )
}
export default MainScreen