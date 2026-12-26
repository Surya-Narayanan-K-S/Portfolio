import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/montserrat";
import "./globals.css";
import "./about.css";
import "./skills.css";
import "./projects.css";
import "./showcase.css";
import "./contact.css";
export const metadata = {
    title: "Surya Narayanan K S | Beyond the Code",
    description: "Electrical and Electronics Engineering student at SREC and Software Developer at ETA HELIX. Building technology across Embedded Systems, IoT, AI/ML, and Full-Stack Web.",
};
export const viewport = { themeColor: "#030206" };
export default function RootLayout({ children }) {
    return (<html lang="en">
      <body>{children}</body>
    </html>);
}
