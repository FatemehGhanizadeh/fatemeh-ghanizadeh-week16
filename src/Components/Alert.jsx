import React, { useContext } from "react";
import { ContactContext } from "../Context/ContactProvider";
import styles from "./Alert.module.css"

function Alert() {
  const {
    state: { alert },
  } = useContext(ContactContext);

  if (!alert) return null;

  return (
    <div className={styles.toast}>
      {alert}
      <div className={styles.progress}></div>
    </div>
  );
}

export default Alert;
