import styles from "./ErrorMessage.module.css";

interface Props {
    message: string;
}

export const ErrorMessage = ({message}: Props) => {
    return (
    <div className={styles.container}>
        <span className={styles.icon}>⚠️</span>
        <p className={styles.text}>{message}</p>
     </div>
    );
};
    
