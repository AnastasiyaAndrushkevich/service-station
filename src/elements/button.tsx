import * as s from "./button.module.scss";

function Button({ children }) {
    return (
        <button className={s.button}>
            {children}
        </button>
    );
}

export default Button;