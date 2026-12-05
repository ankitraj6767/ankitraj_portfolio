'use client';

import styles from './resume.module.css';

export default function PrintButton() {
  return <button className={`button secondary ${styles.printButton}`} type="button" onClick={() => window.print()}>Print / Save PDF</button>;
}
