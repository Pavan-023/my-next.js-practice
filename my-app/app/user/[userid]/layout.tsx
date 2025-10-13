export default function UserLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <h1 style={{ color: "red" }}>This is Layout</h1>
            {children}
        </div>
    );
}
