import logo from '../../assets/logo.png'
import * as s from "./header.module.scss";

function Header () {
    return(
  
        <header className={s.header}>
            <div className={s.logoName} >
                <img className={s.logo} src={logo} alt="logo"/> 
                <p className={s.logoText}>Название</p>
            </div>
          
           <div className={s.menu}>
           <p>Услуги</p>
           <p>О нас</p>
           <p>Прецесс</p>
           <p>Работы</p>
           <p>Отзывы</p>
           <p>Контакты</p>
       </div>
       <div className={s.callblock}> 
        <a>+375 29 123-45-67</a>
        <button className={s.button}>Заказать звонок</button>
       </div>
        </header>
    
    )
} 

export default Header