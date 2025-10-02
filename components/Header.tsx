// components/Header.tsx
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <nav>
                <ul className={styles.navList}>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>    
                    </li>
                    <li>
                        <Link href="/counter">Counter</Link>
                    </li>  
                   
                </ul>
            </nav>
        </header>
    );
}