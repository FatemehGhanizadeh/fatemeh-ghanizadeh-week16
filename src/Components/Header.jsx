import React from 'react'
import styles from './Header.module.css'

function Header() {
  return (
    <div>
        <div className={styles.container}>
            <h1>Contact App</h1>
            <p><a href="#">Botostart</a> | React.js Full Course</p>
        </div>
    </div>
  )
}

export default Header