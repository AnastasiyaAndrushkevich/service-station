import * as s from "./casesWorks.module.scss";
import audi from "../../../assets/audi.png"
import bmw from "../../../assets/bmw.png"
import vw from "../../../assets/vw.png"
import mercedes from "../../../assets/mercedes.png"

function CasesWorks() {
  return (
    <div className={s.casesWorks}>

      <p className={s.namePart}>- КЕЙСЫ И РАБОТЫ</p>
      <h1>До и после. Реальные проекты клиентов.</h1>
      <p className={s.mutedText}>Показываем, а не рассказываем. Примеры сложных кузовных и технических работ за последние 12 месяцев.</p>

      <div className={s.caseTable}>

        <div className={s.caseTableItem}>
          <img className={s.caseImage} src={audi} alt="audi" />
          <div className={s.caseTableItemText}>
            <p className={s.caseTableItemNameCar}>AUDI A6 C7 · 2016 | КУЗОВ</p>
            <h2 className={s.caseTableItemName}>Восстановление передней части после ДТП</h2>
            <p className={s.caseTableItemDescription}>Замена крыла, капота, бампера, геометрия рамы на стенде Car Bench. Покраска в заводской LY7G.</p>
            <hr />
            <div className={s.caseTableFooter}>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>9 дней</span>
                <p className={s.caseTableFooterItemDescription}>срок работ</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>4 860 BYN</span>
                <p className={s.caseTableFooterItemDescription}>итого по смете</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>2 года</span>
                <p className={s.caseTableFooterItemDescription}>гарантия</p>
              </div>
            </div>
          </div>
        </div>

         <div className={s.caseTableItem}>
          <img className={s.caseImage} src={bmw} alt="bmw" />
          <div className={s.caseTableItemText}>
            <p className={s.caseTableItemNameCar}>AUDI A6 C7 · 2016 | КУЗОВ</p>
            <h2 className={s.caseTableItemName}>Восстановление передней части после ДТП</h2>
            <p className={s.caseTableItemDescription}>Замена крыла, капота, бампера, геометрия рамы на стенде Car Bench. Покраска в заводской LY7G.</p>
            <hr />
            <div className={s.caseTableFooter}>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>9 дней</span>
                <p className={s.caseTableFooterItemDescription}>срок работ</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>4 860 BYN</span>
                <p className={s.caseTableFooterItemDescription}>итого по смете</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>2 года</span>
                <p className={s.caseTableFooterItemDescription}>гарантия</p>
              </div>
            </div>
          </div>
        </div>

         <div className={s.caseTableItem}>
          <img className={s.caseImage} src={vw} alt="vw" />
          <div className={s.caseTableItemText}>
            <p className={s.caseTableItemNameCar}>AUDI A6 C7 · 2016 | КУЗОВ</p>
            <h2 className={s.caseTableItemName}>Восстановление передней части после ДТП</h2>
            <p className={s.caseTableItemDescription}>Замена крыла, капота, бампера, геометрия рамы на стенде Car Bench. Покраска в заводской LY7G.</p>
            <hr />
            <div className={s.caseTableFooter}>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>9 дней</span>
                <p className={s.caseTableFooterItemDescription}>срок работ</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>4 860 BYN</span>
                <p className={s.caseTableFooterItemDescription}>итого по смете</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>2 года</span>
                <p className={s.caseTableFooterItemDescription}>гарантия</p>
              </div>
            </div>
          </div>
        </div>

         <div className={s.caseTableItem}>
          <img className={s.caseImage} src={mercedes} alt="mercedes" />
          <div className={s.caseTableItemText}>
            <p className={s.caseTableItemNameCar}>AUDI A6 C7 · 2016 | КУЗОВ</p>
            <h2 className={s.caseTableItemName}>Восстановление передней части после ДТП</h2>
            <p className={s.caseTableItemDescription}>Замена крыла, капота, бампера, геометрия рамы на стенде Car Bench. Покраска в заводской LY7G.</p>
            <hr />
            <div className={s.caseTableFooter}>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>9 дней</span>
                <p className={s.caseTableFooterItemDescription}>срок работ</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>4 860 BYN</span>
                <p className={s.caseTableFooterItemDescription}>итого по смете</p>
              </div>
              <div className={s.caseTableFooterItem}>
                <span className={s.caseTableFooterItemName}>2 года</span>
                <p className={s.caseTableFooterItemDescription}>гарантия</p>
              </div>
            </div>
          </div>
        </div>






      </div>
    </div>



  );
}
export default CasesWorks;    