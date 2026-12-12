import Link from "next/link";

export default function Navbar() {
    return (
        <nav>
            <Link href="/">Home</Link>
            <Link href="/videos">Videos</Link>
            <Link href="/texts">Texts</Link>
            <Link href="/vocab">Vocab</Link>
            <Link href="/presentations">Student Presentations</Link>
        </nav>
    );
}