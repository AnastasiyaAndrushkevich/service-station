import * as s from "./equipment.module.scss";
import lift from "../../../assets/lift.png"
import standHunter from "../../../assets/standHunter.png"
import tireService from "../../../assets/tireService.png"
import diagnostics from "../../../assets/diagnostics.png"
import paintBooth from "../../../assets/paintBooth.png"


function Equipment() {
  return (
    <div className={s.equipment}>

      <p className={s.namePart}>- ОБОРУДОВАНИЕ И СЕРВИС</p>
      <h1>Профессиональный парк техники.</h1>
      <p className={s.mutedText}>Оборудование, которое обычно стоит в официальных дилерских центрах. Именно оно даёт нам право называться премиум-сервисом.</p>
      <div className={s.tableEquipment}>

        <div className={s.cardOneColomn}>
          <img className={s.equipmentImage} src={lift} alt="Lift" />
          <h2 className={s.equipmentNameOne}>Ножничные подъёмники Ravaglioli</h2>
          <p className={s.equipmentDescription}>6 постов · грузоподъёмность 3,5 т</p>
        </div>

        <div className={s.cardTwoColomn}>

          <div className={s.miniCard}>
            <img className={s.equipmentImage} src={standHunter} alt="3D-стенд Hunter" />
            <h2 className={s.equipmentNameOne}>3D-стенд Hunter</h2>
            <p className={s.equipmentDescription}>развал-схождение</p>
          </div>
          <div className={s.miniCard}>
            <img className={s.equipmentImage} src={tireService} alt="Шиномонтажная станция" />
            <h2 className={s.equipmentNameOne}>Hunter Revolution</h2>
            <p className={s.equipmentDescription}>шиномонтаж до R24</p>
          </div>
          <div className={s.miniCard}>
            <img className={s.equipmentImage} src={paintBooth} alt="Шиномонтажная станция" />
            <h2 className={s.equipmentNameOne}>Покрасочная камера Spanesi</h2>
            <p className={s.equipmentDescription}>100 Plus · ИК-сушка</p>
          </div>
          <div className={s.miniCard}>
            <img className={s.equipmentImageFour} src={diagnostics} alt="Шиномонтажная станция" />
            <h2 className={s.equipmentNameOne}>Bosch KTS 560 + TEXA</h2>
            <p className={s.equipmentDescription}>диагностика по всем брендам</p>
          </div>

        </div>

      </div>
    </div>


  );
}
export default Equipment;    