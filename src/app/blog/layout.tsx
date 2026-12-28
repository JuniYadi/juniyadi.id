import { landingMono, landingSans } from "@/lib/fonts";
import styles from "./blog.module.css";

// Blog pages share the dark look of the home page. The "dark" class keeps the
// existing dark: utilities on, whatever theme the visitor picked elsewhere.
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`dark ${landingSans.variable} ${landingMono.variable} ${styles.blog}`}
    >
      {children}
    </div>
  );
}
