import * as s from "./howWeWork.module.scss";

function HowWeWork() {
  return (
    <div className={s.howWeWork}>

      <p className={s.namePart}>- КАК МЫ РАБОТАЕМ</p>
      <h1>Четыре шага от звонка до ключа в руки.</h1>
      <hr />

      <div className={s.steps}>
        <div className={s.step}>
          <hr className={s.stepHr} />
          <p className={s.stepNumber}>ШАГ 01</p>
          <h2 className={s.nameList}>Запись и первичная консультация</h2>
          <p className={s.mutedText}>Звонок или форма на сайте. Мастер-приёмщик задаёт уточняющие вопросы и предварительно оценивает работы.</p>
          <p className={s.timeText}>5-10 МИНУТ</p>
        </div>

        <div className={s.step}>
          <hr className={s.stepHr} />
          <p className={s.stepNumber}>ШАГ 02</p>
          <h2 className={s.nameList}>Приёмка и диагностика</h2>
          <p className={s.mutedText}>Осмотр при вас, фиксация всех повреждений. Компьютерная диагностика, составление подробной сметы.</p>
          <p className={s.timeText}>30-60 МИНУТ</p>
        </div>

        <div className={s.step}>
          <hr className={s.stepHr} />
          <p className={s.stepNumber}>ШАГ 03</p>
          <h2 className={s.nameList}>Ремонт и согласование</h2>
          <p className={s.mutedText}>Работаем по согласованной смете. Если находим скрытые дефекты — звоним, обсуждаем, только потом трогаем.</p>
          <p className={s.timeText}>ПО РЕГЛАМЕНТУ</p>
        </div>

        <div className={s.step}>
          <hr className={s.stepHr} />
          <p className={s.stepNumber}>ШАГ 04</p>
          <h2 className={s.nameList}>Сдача и гарантия</h2>
          <p className={s.mutedText}>Тест-драйв, заключительный отчёт, передача ключей и гарантийного талона. Бесплатный контроль через 500 км.</p>
          <p className={s.timeText}>ГАРАНТИЯ ДО 2 ЛЕТ</p>
        </div>`


      </div>


    </div>
  );
}
export default HowWeWork;    