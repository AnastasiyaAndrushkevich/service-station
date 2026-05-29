import * as s from "./casesWorks.module.scss";
import car from "../../../assets/car.png"

function CasesWorks() {
  return (
    <div className={s.casesWorks}>

      <p className={s.namePart}>- КЕЙСЫ РАБОТЫ</p>
      <h1>До и после. Реальные проекты клиентов.</h1>
      <p className={s.mutedText}>Показываем, а не рассказываем. Примеры сложных кузовных и технических работ за последние 12 месяцев.</p>

<div>
  <img src={car} alt="car" />
    <div>
      <p>AUDI A6 C7 · 2016 | КУЗОВ</p>
      <p>Восстановление передней части после ДТП</p>
      <p>Замена крыла, капота, бампера, геометрия рамы на стенде Car Bench. Покраска в заводской LY7G.</p>
      <hr />
      <div>
        <p>9 дней</p>
        <p>СРОК РАБОТ</p>
      </div>

    </div>
</div>


    </div>



  );
}
export default CasesWorks;    