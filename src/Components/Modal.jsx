import React, { useContext } from 'react'
import { ContactContext } from '../Context/ContactProvider';
import styles from './Modal.module.css'

function Modal() {

  const{state,dispatch}=useContext(ContactContext)
  const{modal:{message,onConfirm}}=state
  return (
    <div className={styles.overlay}>
          <div className={styles.modalBox}>
            <p>{message}</p>
            <div className={styles.buttonGroup}>
              <button
                className={styles.confirmButton}
                onClick={() => {
                  onConfirm();
                  dispatch({type:"CLOSE_MODAL"})
                }}
              >
                Yes
              </button>
              <button
                className={styles.cancelButton}
                onClick={() => dispatch({type:"CLOSE_MODAL"})}
              >
                No
              </button>
            </div>
          </div>
        </div>
  )
}

export default Modal