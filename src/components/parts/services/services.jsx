import * as s from "./services.module.scss";
import { LuDroplets } from "react-icons/lu";
function Services() {
  return (
    <div className={s.servicesPrices}>

      <p className={s.namePart}>- УСЛУГИ И ЦЕНЫ</p>
      <h1>От замены масла до капитального ремонта.</h1>
      <p className={s.mutedText}>Фиксированные цены на базовые работы, прозрачная калькуляция по сложным. Итоговая смета согласовывается до начала работ.</p>

      <div className={s.buttonPart}>
        <button className={s.button}>Все работы</button>
        <button className={s.button}>Двигатель</button>
        <button className={s.button}>Ходовая</button>
        <button className={s.button}>Электрика</button>
        <button className={s.button}>Кузов</button>
        <button className={s.button}>Шиномонтаж</button>
      </div>
      <div className={s.table}>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Замена масла и фильтров</h2>
          <p className={s.mutedTextmini}>Слив, промывка, заливка оригинального масла. Замена масляного, воздушного и салонного фильтров.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>95</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.hitString}>
            <LuDroplets className={s.iconDifColor} />
            <p className={s.hit}>xит</p>
          </div>
          <h2 className={s.miniArticleFont}>Полная компьютерная диагностика</h2>
          <p className={s.mutedTextmini}>Считывание ошибок по всем блокам ЭБУ, Bosch KTS + TEXA. Письменный отчёт и рекомендации на руки.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>120</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Шиномонтаж и балансировка</h2>
          <p className={s.mutedTextmini}>Станок Hunter Revolution. Сезонное хранение колёс на крытом складе с климат-контролем.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>70</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

       <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Ремонт подвески</h2>
          <p className={s.mutedTextmini}>Замена стоек, рычагов, сайлентблоков. Развал-схождение на 3D-стенде Hunter HawkEye Elite.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>180</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

       <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Ремонт двигателя</h2>
          <p className={s.mutedTextmini}>Капитальный и текущий ремонт ДВС. Замена ГРМ, цепи, прокладок, сальников. Гарантия 2 года.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>450</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

       <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Автоэлектрика</h2>
          <p className={s.mutedTextmini}>Диагностика проводки, ремонт генераторов, стартеров, CAN-шины. Установка сигнализаций, вебасто, камер.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>80</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

       <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Кузовной ремонт и покраска</h2>
          <p className={s.mutedTextmini}>Рихтовка, сварка, покраска в камере Spanesi 100 Plus. Полный цикл после ДТП со страховой.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>300</h2>
              <p className={s.mutedText}>BYN / деталь</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Ремонт тормозной системы</h2>
          <p className={s.mutedTextmini}>Замена колодок, дисков, прокачка, ремонт суппортов. Тестирование на стенде. Проверка ABS/ESP.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>130</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Обслуживание АКПП и DSG</h2>
          <p className={s.mutedTextmini}>Аппаратная замена масла, адаптация мехатроника, ремонт гидроблоков Aisin, ZF, VAG DSG.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>240</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Кондиционер и климат</h2>
          <p className={s.mutedTextmini}>Заправка R134a и R1234yf, диагностика на утечки, замена компрессора, ремонт испарителя.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>110</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

        <div className={s.card}>
          <LuDroplets className={s.icon} />
          <h2 className={s.miniArticleFont}>Подготовка к техосмотру</h2>
          <p className={s.mutedTextmini}>Полная проверка по регламенту ГАИ + бесплатная повторная диагностика, если не пройдёте с первого раза.</p>
          <hr className={s.hr} />
          <div className={s.pricePart}>
            <p className={s.mutedText}>от</p>
            <div className={s.price}>
              <h2>60</h2>
              <p className={s.mutedText}>BYN</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
export default Services;    